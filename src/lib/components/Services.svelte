<script lang="ts">
	import { packs, promotionsAreActive, technicalServiceGroups } from '$lib/quote-catalog';
	import QuoteLink from './QuoteLink.svelte';

	let { topQuotes }: { topQuotes: { name: string; clicks: number }[] } = $props();
	const showPromotions = promotionsAreActive();
</script>

<section id="servicios" class="border-y border-zinc-800 bg-[#100b18] py-20 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
			Servicios y precios
		</h2>
		<p class="mt-3 max-w-2xl text-zinc-300">
			Atención en Linares y soporte remoto en todo Chile. Precios en pesos chilenos.
		</p>
		<nav aria-label="Categorías de servicios" class="mt-6 flex flex-wrap gap-2">
			{#each technicalServiceGroups as group (group.id)}
				<a
					href={'#' + group.id}
					class="inline-flex min-h-11 items-center rounded-full border border-violet-300/25 px-3 text-sm font-semibold text-violet-100 hover:bg-violet-900/40"
					>{group.title}</a
				>
			{/each}
			{#if showPromotions}
				<a
					href="#packs-promocionales"
					class="inline-flex min-h-11 items-center rounded-full border border-violet-300/40 bg-violet-950/45 px-3 text-sm font-semibold text-violet-100 hover:bg-violet-900/50"
					>Packs promocionales</a
				>
			{/if}
		</nav>

		<div class="mt-8 space-y-4">
			{#each technicalServiceGroups as group (group.id)}
				<section
					id={group.id}
					aria-labelledby={group.id + '-titulo'}
					class="brv-card overflow-hidden rounded-2xl lg:grid lg:grid-cols-[14rem_minmax(0,1fr)]"
				>
					<h3
						id={group.id + '-titulo'}
						class="border-b border-violet-300/15 bg-violet-950/30 px-4 py-4 text-base font-bold text-white sm:px-6 lg:border-r lg:border-b-0 lg:py-6"
					>
						{group.title}
					</h3>
					<ul class="divide-y divide-violet-300/15">
						{#each group.services as service (service.name)}
							<li
								class="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-3 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:gap-x-5 sm:px-6"
							>
								<div class="min-w-0">
									<h4 class="font-semibold text-white">{service.name}</h4>
									{#if service.description}
										<p class="mt-1 text-sm leading-relaxed text-zinc-300">{service.description}</p>
									{/if}
								</div>
								<p
									class="text-right text-sm font-bold text-violet-200 tabular-nums sm:whitespace-nowrap"
								>
									{service.price}
								</p>
								<div class="col-span-2 justify-self-start sm:col-span-1">
									<QuoteLink name={service.name} />
								</div>
							</li>
						{/each}
					</ul>
				</section>
			{/each}
		</div>
		<div
			class="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-violet-300/15 px-4 py-4 sm:px-5"
		>
			<p class="max-w-3xl text-sm leading-relaxed text-zinc-300">
				Repuestos y licencias de software no incluidos. La atención a domicilio tiene recargo según
				distancia. Los trabajos de mayor complejidad se cotizan previamente.
			</p>
			<a href="#contacto" class="brv-button brv-button-primary">Consultar por otro trabajo</a>
		</div>
		{#if showPromotions}
			<section
				id="packs-promocionales"
				class="mt-12 rounded-3xl border border-violet-400/40 bg-violet-950/35 p-4 sm:p-7"
				aria-labelledby="titulo-packs"
			>
				<h3 id="titulo-packs" class="text-2xl font-bold text-white">Promociones de lanzamiento</h3>
				<p class="mt-2 text-sm text-zinc-300">
					Válidas hasta el 31 de diciembre de 2026. Repuestos y licencias no incluidos.
				</p>
				<dl class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{#each packs as pack (pack.name)}
						<div class="flex flex-col rounded-xl border border-violet-400/25 bg-black/30 p-4">
							<dt class="text-sm font-medium text-zinc-200">{pack.name}</dt>
							<dd class="mt-1 text-xl font-bold text-violet-200">{pack.price}</dd>
							<dd class="mt-3">
								<ul class="list-disc space-y-1 pl-5 text-sm text-zinc-300">
									{#each pack.includes as item (item)}<li>{item}</li>{/each}
								</ul>
							</dd>
							<dd class="mt-auto pt-4"><QuoteLink name={pack.name} /></dd>
						</div>
					{/each}
				</dl>
			</section>
		{/if}

		{#if topQuotes.length}
			<section
				class="mt-12 rounded-2xl border border-violet-400/30 bg-violet-950/30 p-6"
				aria-labelledby="top-cotizaciones"
			>
				<h3 id="top-cotizaciones" class="text-xl font-bold text-white">
					Top 3 de cotizaciones por WhatsApp
				</h3>
				<p class="mt-2 text-sm text-zinc-300">
					Ordenado por clics acumulados en los botones de cotización.
				</p>
				<ol class="mt-4 list-decimal space-y-2 pl-5 text-zinc-200">
					{#each topQuotes as quote (quote.name)}
						<li>
							{quote.name}
							<span class="text-violet-200"
								>· {quote.clicks} {quote.clicks === 1 ? 'clic' : 'clics'}</span
							>
						</li>
					{/each}
				</ol>
			</section>
		{/if}
	</div>
</section>
