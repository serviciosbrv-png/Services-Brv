import { env } from '$env/dynamic/private';

// KV_REST_API_* son las variables que agrega Vercel al conectar Upstash desde Storage.
const baseUrl = () => env.BRV_REDIS_REST_URL || env.KV_REST_API_URL;
const token = () => env.BRV_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN;

export const hasRedis = () => Boolean(baseUrl() && token());

export async function redisCommand<T>(command: string[]): Promise<T> {
	const response = await fetch(baseUrl()!, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token()}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(command),
		signal: AbortSignal.timeout(2500)
	});
	if (!response.ok) throw new Error('El almacenamiento no respondió.');
	const data = await response.json();
	if (data.error) throw new Error('No se pudo guardar o consultar el dato.');
	return data.result as T;
}
