import { fail, redirect } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { enlaceResenas } from '$lib/enlace-resenas';
import {
	accesoLibre,
	claveCorrecta,
	COOKIE,
	creaSesion,
	DURACION,
	hayClave,
	puedeIntentar,
	sesionValida
} from '$lib/server/placas-acceso';
import { creaPlaca, esCodigo, guardaPlaca, hayAlmacen, listaPlacas } from '$lib/server/placas';
import type { Actions, PageServerLoad } from './$types';

const NO_ENLACE = 'Pega un enlace de reseñas de Google o un Place ID que empiece con ChIJ.';
const NO_GUARDO = 'No se pudo guardar. Intenta de nuevo en un momento.';

export const load: PageServerLoad = async ({ cookies, setHeaders, url }) => {
	setHeaders({ 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });
	const prueba = dev && !env.VERCEL;
	const origen = prueba ? url.origin : env.BRV_PLACAS_ORIGEN || 'https://services-brv.vercel.app';
	const base = { prueba, origen, libre: accesoLibre() };
	if (!hayAlmacen() || !(hayClave() || accesoLibre())) {
		return { ...base, vista: 'cerrada' as const, placas: [] };
	}
	if (!sesionValida(cookies.get(COOKIE))) return { ...base, vista: 'clave' as const, placas: [] };
	try {
		return { ...base, vista: 'lista' as const, placas: await listaPlacas() };
	} catch {
		return { ...base, vista: 'falla' as const, placas: [] };
	}
};

const texto = (datos: FormData, campo: string) => String(datos.get(campo) ?? '').trim();

export const actions: Actions = {
	entrar: async ({ request, cookies, getClientAddress }) => {
		const clave = String((await request.formData()).get('clave') ?? '');
		let puede: boolean;
		try {
			puede = await puedeIntentar(getClientAddress());
		} catch {
			return fail(503, {
				accion: 'entrar',
				error: 'No se pudo revisar la clave. Intenta de nuevo.'
			});
		}
		if (!puede) {
			return fail(429, { accion: 'entrar', error: 'Demasiados intentos. Espera 15 minutos.' });
		}
		if (!claveCorrecta(clave)) {
			return fail(400, { accion: 'entrar', error: 'La clave no es correcta.' });
		}
		cookies.set(COOKIE, creaSesion(), {
			path: '/placas',
			httpOnly: true,
			sameSite: 'strict',
			secure: !dev,
			maxAge: DURACION
		});
		redirect(303, '/placas');
	},
	salir: async ({ cookies }) => {
		cookies.delete(COOKIE, { path: '/placas' });
		redirect(303, '/placas');
	},
	crear: async ({ request, cookies }) => {
		if (!sesionValida(cookies.get(COOKIE))) redirect(303, '/placas');
		const datos = await request.formData();
		const nombre = texto(datos, 'nombre').slice(0, 80);
		const url = texto(datos, 'url');
		const destino = url ? enlaceResenas(url) : '';
		if (destino === null) return fail(400, { accion: 'crear', error: NO_ENLACE, nombre, url });
		try {
			return { accion: 'crear', codigo: await creaPlaca(nombre, destino) };
		} catch {
			return fail(503, { accion: 'crear', error: NO_GUARDO, nombre, url });
		}
	},
	guardar: async ({ request, cookies }) => {
		if (!sesionValida(cookies.get(COOKIE))) redirect(303, '/placas');
		const datos = await request.formData();
		const codigo = texto(datos, 'codigo');
		const url = texto(datos, 'url');
		const destino = url ? enlaceResenas(url) : '';
		if (!esCodigo(codigo)) return fail(400, { accion: 'guardar', codigo, error: NO_GUARDO });
		if (destino === null) return fail(400, { accion: 'guardar', codigo, error: NO_ENLACE });
		try {
			if (!(await guardaPlaca(codigo, texto(datos, 'nombre').slice(0, 80), destino))) {
				return fail(404, { accion: 'guardar', codigo, error: 'Esa placa ya no existe.' });
			}
			return { accion: 'guardar', codigo };
		} catch {
			return fail(503, { accion: 'guardar', codigo, error: NO_GUARDO });
		}
	}
};
