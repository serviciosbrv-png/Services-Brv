import { hasRedis, redisCommand } from '$lib/server/redis';
import type { RequestHandler } from './$types';

// Upstash borra las bases gratuitas sin uso durante unos 30 días. Una consulta diaria
// (vercel.json) evita perder el destino de las placas ya impresas.
export const GET: RequestHandler = async () => {
	const headers = { 'cache-control': 'no-store' };
	if (!hasRedis()) return new Response(null, { status: 204, headers });
	try {
		await redisCommand(['HLEN', 'brv:placas']);
		return new Response(null, { status: 204, headers });
	} catch {
		return new Response(null, { status: 503, headers });
	}
};
