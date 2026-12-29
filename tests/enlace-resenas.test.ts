import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enlaceResenas } from '../src/lib/enlace-resenas.ts';

test('acepta los enlaces de reseñas de Google', () => {
	for (const url of [
		'https://g.page/r/CabcDEF123/review',
		'https://maps.app.goo.gl/AbC123',
		'https://search.google.com/local/writereview?placeid=ChIJabcdefghijk',
		'https://www.google.com/maps/place/Local/'
	])
		assert.equal(enlaceResenas(` ${url} `), url);
});

test('convierte un Place ID', () => {
	assert.equal(
		enlaceResenas('ChIJN1t_tDeuEmsRUsoyG83frY4'),
		'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4'
	);
});

test('rechaza todo lo demás', () => {
	for (const url of [
		'',
		'hola',
		'http://g.page/r/abc',
		'javascript:alert(1)',
		'https://g.page.sitio.com/r/abc',
		'https://g.page@sitio.com/',
		'https://google.com/url?q=https://sitio.com',
		'https://sitio.com/?google.com'
	])
		assert.equal(enlaceResenas(url), null, url);
});
