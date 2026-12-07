<script lang="ts">
	import { developmentServices } from '$lib/quote-catalog';
	import QuoteLink from './QuoteLink.svelte';
</script>

<section id="desarrollo" class="border-y border-violet-300/15 bg-[#110b1c] py-16 sm:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
			Cotiza tu proyecto de desarrollo
		</h2>
		<p class="mt-3 max-w-2xl leading-relaxed text-zinc-300">
			Cuéntanos qué necesitas resolver. Elige el tipo de proyecto y completa el mensaje de WhatsApp
			con tu idea, las funciones principales y el plazo que tienes en mente.
		</p>

		<div class="mt-8 grid gap-4 md:grid-cols-3">
			{#each developmentServices as service (service.name)}
				<article class="brv-card flex flex-col items-start rounded-2xl p-6">
					<h3 class="text-lg font-bold text-white">{service.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-zinc-300">{service.description}</p>
					<p class="mt-4 font-semibold text-violet-200">{service.price}</p>
					{#if service.conditions}
						<p class="mt-1 text-sm text-zinc-300">{service.conditions}</p>
					{/if}
					<div class="mt-auto pt-5">
						<QuoteLink name={service.name} prompt={service.prompt} />
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
