import { appendFile, readFile } from 'node:fs/promises';
import { env } from '$env/dynamic/private';
import { activeQuoteNames } from '$lib/quote-catalog';
import { redisCommand } from '$lib/server/redis';

export type QuoteRank = { name: string; clicks: number };

const redisKey = 'brv:quote-clicks';
// El ranking público solo se activa con sus propias variables.
const hasRanking = () => Boolean(env.BRV_REDIS_REST_URL && env.BRV_REDIS_REST_TOKEN);
const localLog = () => env.BRV_QUOTE_LOG_PATH || '.brv-quote-clicks.log';

export async function recordQuoteClick(name: string) {
	if (hasRanking()) {
		await redisCommand(['HINCRBY', redisKey, name, '1']);
		return true;
	}
	if (env.VERCEL) return false;

	await appendFile(localLog(), name + '\n', 'utf8');
	return true;
}

export async function readTopQuotes(): Promise<QuoteRank[]> {
	const counts = new Map<string, number>();

	if (hasRanking()) {
		const results = await redisCommand<string[]>(['HGETALL', redisKey]);
		for (let index = 0; index < results.length; index += 2) {
			counts.set(results[index], Number(results[index + 1]));
		}
	} else if (!env.VERCEL) {
		const log = await readFile(localLog(), 'utf8').catch((error: NodeJS.ErrnoException) => {
			if (error.code === 'ENOENT') return '';
			throw error;
		});
		for (const name of log.split('\n')) {
			if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
		}
	}

	return activeQuoteNames()
		.map((name) => ({ name, clicks: counts.get(name) ?? 0 }))
		.filter(({ clicks }) => clicks > 0)
		.sort(
			(first, second) => second.clicks - first.clicks || first.name.localeCompare(second.name, 'es')
		)
		.slice(0, 3);
}
