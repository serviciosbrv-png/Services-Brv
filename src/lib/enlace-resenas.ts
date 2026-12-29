const HOSTS = new Set([
	'g.page',
	'maps.app.goo.gl',
	'share.google',
	'search.google.com',
	'maps.google.com',
	'www.google.com',
	'google.com',
	'www.google.cl',
	'google.cl'
]);

/** Dice si el enlace abre directo la ventana para escribir la reseña, y no solo la ficha. */
export const abreResena = (url: string) =>
	/^https:\/\/(g\.page\/r\/[^/]+\/review|search\.google\.com\/local\/writereview\?)/.test(url);

/** Devuelve el enlace de reseñas listo para guardar, o null si no es de Google. */
export function enlaceResenas(texto: string): string | null {
	const valor = texto.trim();
	if (/^ChIJ[\w-]{10,}$/.test(valor)) {
		return `https://search.google.com/local/writereview?placeid=${valor}`;
	}
	if (valor.length > 1500) return null;
	let url: URL;
	try {
		url = new URL(valor);
	} catch {
		return null;
	}
	if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
	if (!HOSTS.has(url.hostname)) return null;
	// google.com/url redirige a cualquier sitio, así que no sirve como destino.
	if (/^\/(url|amp)(\/|$)/.test(url.pathname)) return null;
	return url.href;
}
