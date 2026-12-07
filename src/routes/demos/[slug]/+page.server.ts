import { error } from '@sveltejs/kit';
import { websiteDemos } from '$lib/portfolio';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const demo = websiteDemos.find((item) => item.slug === params.slug);
	if (!demo) error(404, 'Demo no encontrada');
	return { demo };
};
