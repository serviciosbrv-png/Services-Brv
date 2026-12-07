import { readTopQuotes } from '$lib/server/quote-analytics';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ depends }) => {
	depends('brv:quote-ranking');
	return { topQuotes: await readTopQuotes().catch(() => []) };
};
