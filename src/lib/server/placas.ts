import { randomInt } from 'node:crypto';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { hasRedis, redisCommand } from '$lib/server/redis';

export type Placa = { nombre: string; url: string; creada: string; cambiada: string };
export type PlacaConUsos = Placa & { codigo: string; qr: number; nfc: number };

const PLACAS = 'brv:placas';
const USOS = 'brv:placas:usos';
// En Railway apunta al volumen: /data/placas.json
const ARCHIVO = env.BRV_PLACAS_ARCHIVO || '.brv-placas.json';
// Sin 0, 1, i, l, o: se confunden al leer el código en una placa.
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789';

type Datos = { placas: Record<string, Placa>; usos: Record<string, number> };

export const esCodigo = (texto: string) => /^[a-z2-9]{5}$/.test(texto);
export const hayAlmacen = () => hasRedis() || Boolean(env.BRV_PLACAS_ARCHIVO) || dev;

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
	return Object.entries(datos.placas)
		.map(([codigo, placa]) => ({
			codigo,
			...placa,
			qr: datos.usos[`${codigo}:qr`] ?? 0,
			nfc: datos.usos[`${codigo}:nfc`] ?? 0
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

export async function guardaPlaca(codigo: string, nombre: string, url: string) {
	const actual = await leePlaca(codigo);
	if (!actual) return false;
	const placa: Placa = { ...actual, nombre, url, cambiada: new Date().toISOString() };
	if (hasRedis()) await redisCommand(['HSET', PLACAS, codigo, JSON.stringify(placa)]);
	else await cambiaLocal((datos) => void (datos.placas[codigo] = placa));
	return true;
}

export async function cuentaUso(codigo: string, medio: 'qr' | 'nfc') {
	const campo = `${codigo}:${medio}`;
	if (hasRedis()) await redisCommand(['HINCRBY', USOS, campo, '1']);
	else await cambiaLocal((datos) => void (datos.usos[campo] = (datos.usos[campo] ?? 0) + 1));
}
