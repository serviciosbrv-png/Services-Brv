import { activeQuoteNames } from '$lib/quote-catalog';
import { recordQuoteClick } from '$lib/server/quote-analytics';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, url }) => {
	if (request.headers.get('origin') !== url.origin) return new Response(null, { status: 403 });

	const payload = await request.json().catch(() => null);
	if (typeof payload?.name !== 'string' || !activeQuoteNames().includes(payload.name)) {
		return new Response(null, { status: 400 });
	}

	try {
		const recorded = await recordQuoteClick(payload.name);
		return new Response(null, { status: recorded ? 204 : 503 });
	} catch {
		return new Response(null, { status: 503 });
	}
};
