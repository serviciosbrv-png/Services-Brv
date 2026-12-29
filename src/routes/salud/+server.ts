import { hayAlmacen, listaPlacas } from '$lib/server/placas';
import type { RequestHandler } from './$types';

/** Railway la consulta antes de dar por bueno un despliegue. */
export const GET: RequestHandler = async () => {
	try {
		if (hayAlmacen()) await listaPlacas();
	} catch {
		return new Response('sin datos', { status: 503 });
	}
	return new Response('ok');
};
