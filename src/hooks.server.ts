import { redirect, type Handle } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

const SITIO = 'https://services-brv.vercel.app';
const PLACAS = 'https://placas-brv-production.up.railway.app';

// Cabeceras de seguridad para todas las respuestas del sitio.
export const handle: Handle = async ({ event, resolve }) => {
	// El servicio de Railway solo atiende las placas; lo demás vive en el sitio.
	if (env.BRV_SOLO_PLACAS && !/^\/(r|placas|salud)(\/|$)/.test(event.url.pathname)) {
		redirect(302, SITIO);
	}
	// Las placas impresas apuntan al sitio. Si el servicio de placas cambia de dirección,
	// se cambia PLACAS y no hay que reimprimir.
	if (env.VERCEL && /^\/(r|placas)(\/|$)/.test(event.url.pathname)) {
		return new Response(null, {
			status: 302,
			headers: {
				location: PLACAS + event.url.pathname + event.url.search,
				'cache-control': 'no-store'
			}
		});
	}
	const response = await resolve(event);
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
	response.headers.set(
		'Content-Security-Policy',
		"frame-ancestors 'none'; base-uri 'self'; object-src 'none'"
	);
	return response;
};
