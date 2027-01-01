import { randomInt } from 'node:crypto';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { hasRedis, redisCommand } from '$lib/server/redis';

export type Placa = {
	nombre: string;
	url: string;
	creada: string;
	cambiada: string;
	/** Reseñas que tenía el local en Google al instalar la placa, y las que tiene ahora. */
	antes?: number;
	ahora?: number;
};
type Usos = { qr: number; nfc: number };
export type PlacaConUsos = Placa & Usos & { codigo: string; mes: Usos; mesPasado: Usos };

const PLACAS = 'brv:placas';
const USOS = 'brv:placas:usos';
// En Railway apunta al volumen: /data/placas.json
const ARCHIVO = env.BRV_PLACAS_ARCHIVO || '.brv-placas.json';
// Sin 0, 1, i, l, o: se confunden al leer el código en una placa.
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789';

type Datos = { placas: Record<string, Placa>; usos: Record<string, number> };

export const esCodigo = (texto: string) => /^[a-z2-9]{5}$/.test(texto);
export const hayAlmacen = () => hasRedis() || Boolean(env.BRV_PLACAS_ARCHIVO) || dev;

/** Mes en hora de Chile, como 2026-12. */
export function mesChile(fecha = new Date()) {
	const partes = new Intl.DateTimeFormat('en', {
		timeZone: 'America/Santiago',
		year: 'numeric',
		month: '2-digit'
	}).formatToParts(fecha);
	const valor = (tipo: string) => partes.find((p) => p.type === tipo)!.value;
	return `${valor('year')}-${valor('month')}`;
}
export function mesAnterior(mes: string) {
	const [a, m] = mes.split('-').map(Number);
	return m === 1 ? `${a - 1}-12` : `${a}-${String(m - 1).padStart(2, '0')}`;
}

async function leeLocal(): Promise<Datos> {
	try {
		return JSON.parse(await readFile(ARCHIVO, 'utf8'));
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { placas: {}, usos: {} };
		throw error;
	}
}

let turno: Promise<unknown> = Promise.resolve();
function cambiaLocal(cambio: (datos: Datos) => void) {
	const tarea = turno.then(async () => {
		const datos = await leeLocal();
		cambio(datos);
		await writeFile(ARCHIVO + '.tmp', JSON.stringify(datos, null, '\t'), 'utf8');
		await rename(ARCHIVO + '.tmp', ARCHIVO);
	});
	turno = tarea.catch(() => {});
	return tarea;
}

export async function leePlaca(codigo: string): Promise<Placa | null> {
	if (!hasRedis()) return (await leeLocal()).placas[codigo] ?? null;
	const texto = await redisCommand<string | null>(['HGET', PLACAS, codigo]);
	return texto ? JSON.parse(texto) : null;
}

export async function listaPlacas(): Promise<PlacaConUsos[]> {
	const datos: Datos = { placas: {}, usos: {} };
	if (hasRedis()) {
		const [placas, usos] = await Promise.all([
			redisCommand<string[]>(['HGETALL', PLACAS]),
			redisCommand<string[]>(['HGETALL', USOS])
		]);
		for (let i = 0; i < placas.length; i += 2) datos.placas[placas[i]] = JSON.parse(placas[i + 1]);
		for (let i = 0; i < usos.length; i += 2) datos.usos[usos[i]] = Number(usos[i + 1]);
	} else {
		Object.assign(datos, await leeLocal());
	}
	const mes = mesChile();
	const usos = (codigo: string, sufijo = '') => ({
		qr: datos.usos[`${codigo}:qr${sufijo}`] ?? 0,
		nfc: datos.usos[`${codigo}:nfc${sufijo}`] ?? 0
	});
	return Object.entries(datos.placas)
		.map(([codigo, placa]) => ({
			codigo,
			...placa,
			...usos(codigo),
			mes: usos(codigo, ':' + mes),
			mesPasado: usos(codigo, ':' + mesAnterior(mes))
		}))
		.sort((a, b) => b.creada.localeCompare(a.creada) || a.codigo.localeCompare(b.codigo));
}

export async function creaPlaca(nombre: string, url: string) {
	const ahora = new Date().toISOString();
	const placa: Placa = { nombre, url, creada: ahora, cambiada: ahora };
	for (let intento = 0; intento < 5; intento++) {
		const codigo = Array.from({ length: 5 }, () => LETRAS[randomInt(LETRAS.length)]).join('');
		if (hasRedis()) {
			// HSETNX: nunca pisa una placa que ya está impresa.
			if (await redisCommand<number>(['HSETNX', PLACAS, codigo, JSON.stringify(placa)])) {
				return codigo;
			}
			continue;
		}
		let creada = false;
		await cambiaLocal((datos) => {
			if (datos.placas[codigo]) return;
			datos.placas[codigo] = placa;
			creada = true;
		});
		if (creada) return codigo;
	}
	throw new Error('No se pudo crear un código libre.');
}

export async function guardaPlaca(
	codigo: string,
	cambio: Pick<Placa, 'nombre' | 'url' | 'antes' | 'ahora'>
) {
	const actual = await leePlaca(codigo);
	if (!actual) return false;
	const placa: Placa = { ...actual, ...cambio, cambiada: new Date().toISOString() };
	if (hasRedis()) await redisCommand(['HSET', PLACAS, codigo, JSON.stringify(placa)]);
	else await cambiaLocal((datos) => void (datos.placas[codigo] = placa));
	return true;
}

export async function cuentaUso(codigo: string, medio: 'qr' | 'nfc') {
	const campos = [`${codigo}:${medio}`, `${codigo}:${medio}:${mesChile()}`];
	if (hasRedis()) {
		await Promise.all(campos.map((campo) => redisCommand(['HINCRBY', USOS, campo, '1'])));
		return;
	}
	await cambiaLocal((datos) => {
		for (const campo of campos) datos.usos[campo] = (datos.usos[campo] ?? 0) + 1;
	});
}
