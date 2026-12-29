import { redirect } from '@sveltejs/kit';
import { enlaceResenas } from '$lib/enlace-resenas';
import { cuentaUso, esCodigo, hayAlmacen, leePlaca, type Placa } from '$lib/server/placas';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, url, setHeaders }) => {
	// Sin caché: un cambio de enlace debe verse en el siguiente toque.
	setHeaders({ 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });
	const codigo = params.codigo.toLowerCase();
	let placa: Placa | null = null;
	let falla = !hayAlmacen();
	if (!falla && esCodigo(codigo)) {
		try {
			placa = await leePlaca(codigo);
		} catch {
			falla = true;
		}
	}
	const destino = placa?.url ? enlaceResenas(placa.url) : null;
	if (destino) {
		await cuentaUso(codigo, url.searchParams.has('n') ? 'nfc' : 'qr').catch(() => {});
		redirect(302, destino);
	}
	return {
		codigo,
		estado: falla ? 'falla' : placa ? 'sin-enlace' : 'desconocida'
	} as const;
};
