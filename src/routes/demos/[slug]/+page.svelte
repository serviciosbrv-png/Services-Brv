<script lang="ts">
	import QuoteLink from '$lib/components/QuoteLink.svelte';
	import { developmentServices } from '$lib/quote-catalog';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const websiteService = developmentServices[0];
</script>

<svelte:head>
	<title>{data.demo.name} · Demo de {data.demo.type} | BRV Services</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="demo {data.demo.theme} min-h-screen">
	<div class="border-b border-current/20">
		<div
			class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm"
		>
			<a href="/#portafolio" class="min-h-11 content-center underline underline-offset-4"
				>Volver al portafolio</a
			>
			<span>Demo de BRV Services · Negocio ficticio</span>
		</div>
	</div>
	<header class="mx-auto max-w-5xl px-5 py-12 sm:py-20">
		<nav aria-label="Navegación de la demo" class="flex flex-wrap items-center gap-x-5 gap-y-2">
			<span class="mr-auto text-lg font-bold">{data.demo.name}</span>
			<a href="#carta" class="py-2 underline underline-offset-4">Carta</a>
			<a href="#visitanos" class="py-2 underline underline-offset-4">Horarios</a>
		</nav>
		<h1 class="mt-10 max-w-3xl text-5xl leading-none font-extrabold tracking-tight sm:text-7xl">
			{data.demo.headline}
		</h1>
		<p class="mt-5 max-w-lg text-lg leading-relaxed">{data.demo.intro}</p>
		<a
			href="#carta"
			class="demo-cta mt-7 inline-flex min-h-11 items-center rounded-lg px-5 font-bold"
			>Ver la carta</a
		>
	</header>
	<section id="carta" class="mx-auto max-w-5xl px-5 py-10">
		<h2 class="text-3xl font-bold">Carta</h2>
		<div class="mt-5 grid gap-4 sm:grid-cols-2">
			{#each data.demo.sections as category (category.name)}
				<div class="rounded-xl border border-current/30 p-5">
					<h3 class="text-xl font-bold">{category.name}</h3>
					<ul class="mt-4 space-y-3">
						{#each category.items as item (item.name)}
							<li class="flex justify-between gap-3">
								<span>{item.name}</span><span>{item.price}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>
	<section id="visitanos" class="mx-auto max-w-5xl px-5 py-10">
		<h2 class="text-2xl font-bold">Horarios y ubicación</h2>
		<p class="mt-3">{data.demo.hours}</p>
		<p class="mt-1">{data.demo.location}</p>
	</section>
	<footer class="mt-6 bg-[#1c1328] px-5 py-10 text-white">
		<div class="mx-auto max-w-5xl">
			<h2 class="mb-4 text-xl font-bold">¿Quieres un sitio así para tu negocio?</h2>
			<QuoteLink
				name={websiteService.name}
				prompt={`Me interesa una página para un negocio de tipo ${data.demo.type.toLowerCase()}.\nNombre del negocio:\nFunciones que necesito:\nPlazo estimado:`}
			/>
		</div>
	</footer>
</main>

<style>
	.coffee {
		color: #372917;
		background: radial-gradient(ellipse at 90% 18%, #e2c89e 0, transparent 37%), #f2e6d2;
		font-family: Georgia, serif;
	}
	.coffee .demo-cta {
		background: #372917;
		color: #fff4df;
	}
	.food {
		color: #ffdf85;
		background: radial-gradient(ellipse at 85% 20%, #633017 0, transparent 45%), #25140e;
	}
	.food .demo-cta {
		background: #ffd469;
		color: #25140e;
	}
	.delivery {
		color: #ffefdc;
		background: radial-gradient(ellipse at 85% 20%, #9f402c 0, transparent 45%), #54261e;
	}
	.delivery .demo-cta {
		background: #ffefdc;
		color: #54261e;
	}
</style>
