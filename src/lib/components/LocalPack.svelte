<script lang="ts">
	import { packProducts } from '$lib/pack-local';
</script>

<section id="pack-local" class="py-16 sm:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-2xl">
				<p class="text-sm font-semibold tracking-wide text-violet-300 uppercase">
					Para cafés y locales
				</p>
				<h2 class="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
					Pack Local Digital
				</h2>
				<p class="mt-3 leading-relaxed text-zinc-300">
					Web, carta con pedidos, tarjeta de sellos y reseñas para que tus clientes te encuentren,
					pidan desde el celular y vuelvan. Una instalación y una mensualidad.
				</p>
			</div>
			<a href="/pack-local" class="brv-button brv-button-primary self-start lg:self-auto"
				>Ver planes y precios</a
			>
		</div>

		<div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each packProducts as product, i (product.name)}
				<article class="brv-card flex flex-col rounded-2xl p-6">
					<span
						class="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/20 text-sm font-bold text-violet-200"
						>{i + 1}</span
					>
					<h3 class="mt-4 text-lg font-bold text-white">{product.name}</h3>
					<p class="mt-2 text-sm leading-relaxed text-zinc-300">{product.description}</p>
					{#if product.demoUrl}
						<a
							href={product.demoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-auto pt-5 text-sm font-semibold text-violet-300 hover:text-violet-200"
							>Probar demo en vivo<span class="sr-only"> de {product.name}</span></a
						>
					{:else}
						<p class="mt-auto pt-5 text-sm text-zinc-400">Te la mostramos en la visita.</p>
					{/if}
				</article>
			{/each}
		</div>
	</div>
</section>
