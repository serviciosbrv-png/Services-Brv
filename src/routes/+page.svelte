<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Services from '$lib/components/Services.svelte';
	import Development from '$lib/components/Development.svelte';
	import LocalPack from '$lib/components/LocalPack.svelte';
	import Portfolio from '$lib/components/Portfolio.svelte';
	import Reviews from '$lib/components/Reviews.svelte';
	import Workflow from '$lib/components/Workflow.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import FAQ from '$lib/components/FAQ.svelte';
	import WhatsAppFloat from '$lib/components/WhatsAppFloat.svelte';
	import { page } from '$app/state';
	import { contactEmail, instagramUrl, whatsappUrl } from '$lib/contacts';
	let { data }: import('./$types').PageProps = $props();

	const siteUrl = $derived(page.url.origin + '/');
	const ogImage = $derived(page.url.origin + '/og-image.png');
	const businessJsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'ComputerStore',
			name: 'BRV Services',
			url: siteUrl,
			logo: page.url.origin + '/brv/logo.png',
			image: ogImage,
			description:
				'Diagnóstico, reparación y mantención de computadores en Linares. Soporte remoto en Chile y desarrollo web a medida.',
			telephone: '+' + whatsappUrl.split('/').pop(),
			email: contactEmail,
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'Guadantún 412, Cumbres de Linares 2',
				addressLocality: 'Linares',
				addressRegion: 'Región del Maule',
				addressCountry: 'CL'
			},
			areaServed: [
				{ '@type': 'City', name: 'Linares' },
				{ '@type': 'Country', name: 'Chile' }
			],
			priceRange: '$$',
			paymentAccepted: 'Efectivo, transferencia, tarjeta',
			openingHoursSpecification: {
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
				opens: '12:00',
				closes: '16:00'
			},
			sameAs: [instagramUrl]
		}).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<!-- Metadatos Básicos -->
	<title>Servicio técnico computacional en Linares | BRV Services</title>
	<meta
		name="description"
		content="Diagnóstico, reparación y mantención de computadores en Linares. Soporte remoto en Chile y desarrollo de sitios web, aplicaciones y sistemas a medida."
	/>
	<meta name="author" content="BRV Services" />
	<meta name="theme-color" content="#100b18" />
	<meta name="robots" content="index, follow" />

	<!-- Open Graph / Facebook / LinkedIn -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content="BRV Services | Servicio técnico computacional" />
	<meta
		property="og:description"
		content="Diagnóstico, reparación y mantenimiento de computadores y notebooks."
	/>
	<meta property="og:site_name" content="BRV Services" />
	<meta property="og:locale" content="es_CL" />
	<meta property="og:url" content={siteUrl} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="BRV Services, servicio técnico computacional en Linares" />

	<!-- Twitter / X -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="BRV Services | Servicio técnico computacional" />
	<meta
		name="twitter:description"
		content="Cuéntanos qué le pasa a tu computador y solicita una evaluación."
	/>
	<meta name="twitter:image" content={ogImage} />

	<!-- Canonical URL para evitar penalizaciones por contenido duplicado -->
	<link rel="canonical" href={siteUrl} />
	{@html '<script type="application/ld+json">' + businessJsonLd + '</' + 'script>'}
</svelte:head>

<div class="min-h-screen bg-[#0d0814] text-slate-200">
	<a
		href="#contenido"
		class="sr-only z-[60] rounded-lg bg-violet-200 px-4 py-3 font-bold text-zinc-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
		>Saltar al contenido</a
	>
	<Navbar />
	<main id="contenido" class="pt-20" tabindex="-1">
		<Hero />
		<Services topQuotes={data.topQuotes} />
		<LocalPack />
		<Development />
		<Portfolio />
		<Reviews />
		<Workflow />
		<FAQ />
		<Contact />
	</main>
	<Footer />
	<WhatsAppFloat />
</div>
