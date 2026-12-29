import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { hasRedis, redisCommand } from '$lib/server/redis';

export const COOKIE = 'brv_placas';
export const DURACION = 60 * 60 * 24 * 14;
const INTENTOS = 8;
const VENTANA = 15 * 60;

const clave = () => env.BRV_PLACAS_CLAVE ?? '';
/** En el PC, con `pnpm dev` y sin clave definida, la página se abre directo. */
export const accesoLibre = () => dev && !env.VERCEL && !clave();
export const hayClave = () => clave().length >= 12;

const resumen = (texto: string) => createHash('sha256').update(texto).digest();
const firma = (vence: string) =>
	createHmac('sha256', clave()).update(`brv-placas:${vence}`).digest('base64url');

export const claveCorrecta = (texto: string) =>
	hayClave() && timingSafeEqual(resumen(texto), resumen(clave()));

export function creaSesion() {
	const vence = String(Math.floor(Date.now() / 1000) + DURACION);
	return `${vence}.${firma(vence)}`;
}

export function sesionValida(cookie: string | undefined) {
	if (accesoLibre()) return true;
	if (!hayClave() || !cookie) return false;
	const [vence, sello, ...resto] = cookie.split('.');
	if (!sello || resto.length || !/^\d+$/.test(vence)) return false;
	return (
		timingSafeEqual(resumen(sello), resumen(firma(vence))) && Number(vence) > Date.now() / 1000
	);
}

const locales = new Map<string, { n: number; vence: number }>();

/** Cuenta el intento y dice si todavía puede probar la clave. */
export async function puedeIntentar(ip: string) {
	if (hasRedis()) {
		const llave = `brv:placas:intentos:${resumen(ip).toString('hex').slice(0, 24)}`;
		// SET NX EX antes de INCR: el contador siempre nace con vencimiento.
		await redisCommand(['SET', llave, '0', 'EX', String(VENTANA), 'NX']);
		return (await redisCommand<number>(['INCR', llave])) <= INTENTOS;
	}
	const ahora = Date.now() / 1000;
	const previo = locales.get(ip);
	const actual = previo && previo.vence > ahora ? previo : { n: 0, vence: ahora + VENTANA };
	actual.n++;
	locales.set(ip, actual);
	return actual.n <= INTENTOS;
}
