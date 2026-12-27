<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import WhatsAppFloat from '$lib/components/WhatsAppFloat.svelte';
	import { whatsappUrl } from '$lib/contacts';
	import { packPlans, packProducts, packSteps, packWhatsappText } from '$lib/pack-local';

	const contactLink = (text: string) => `${whatsappUrl}?text=${encodeURIComponent(text)}`;
	const faqs = [
		{
			q: '¿Tengo que cambiar mi sistema de boletas?',
			a: 'No. Sigues emitiendo la boleta como siempre. El punto de venta del plan Completo entrega un comprobante interno para tu control de caja.'
		},
		{
			q: '¿Hay contrato de permanencia?',
			a: 'No. Pagas mes a mes y puedes terminar cuando quieras. Si te vas, te entregamos tus datos.'
		},
		{
			q: '¿Qué pasa si quiero cambiar precios o productos?',
			a: 'Los cambias tú desde el panel del celular, o nos escribes y lo hacemos por ti dentro de la mensualidad.'
		},
		{
			q: '¿Mis clientes tienen que descargar una app?',
			a: 'No. Todo funciona en el navegador del celular.'
		}
	];
</script>

<svelte:head>
	<title>Pack Local Digital para cafés y locales | BRV Services</title>
	<meta
		name="description"
		content="Web, carta digital con pedidos por WhatsApp, tarjeta de sellos y placa de reseñas para cafés y locales de Linares. Instalación y mensualidad."
	/>
</svelte:head>

<div class="min-h-screen bg-[#0d0814] text-slate-200">
	<Navbar />
	<main class="mx-auto max-w-6xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
		<a href="/" class="text-sm font-medium text-violet-300 hover:text-violet-200"
			>Volver al inicio</a
		>
		<p class="mt-8 text-sm font-semibold tracking-wide text-violet-300 uppercase">
			Para cafés y locales de Linares
		</p>
		<h1 class="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
			Pack Local Digital
		</h1>
		<p class="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">
			Tus clientes te buscan en el celular antes de ir. Con el pack te encuentran, ven tu carta,
			piden por WhatsApp, vuelven por sus sellos y dejan reseña. Nosotros lo instalamos y lo
			mantenemos.
		</p>
		<div class="mt-8 flex flex-wrap gap-3">
			<a
				href={contactLink(packWhatsappText)}
				target="_blank"
				rel="noopener noreferrer"
				class="brv-button brv-button-primary">Agendar una demo</a
			>
			<a href="#planes" class="brv-button brv-button-secondary">Ver planes</a>
		</div>

		<section aria-labelledby="incluye" class="mt-16">
			<h2 id="incluye" class="text-2xl font-bold text-white">Qué incluye</h2>
			<div class="mt-6 grid gap-4 sm:grid-cols-2">
				{#each packProducts as product (product.name)}
					<article class="brv-card flex flex-col rounded-2xl p-6">
						<h3 class="text-lg font-bold text-white">{product.name}</h3>
						<p class="mt-2 leading-7 text-zinc-300">{product.description}</p>
						{#if product.demoUrl}
							<a
								href={product.demoUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="mt-auto pt-4 text-sm font-semibold text-violet-300 hover:text-violet-200"
								>Probar demo en vivo<span class="sr-only"> de {product.name}</span></a
							>
						{:else}
							<p class="mt-auto pt-4 text-sm text-zinc-400">Te la mostramos en la visita.</p>
						{/if}
					</article>
				{/each}
			</div>
		</section>

		<section id="planes" aria-labelledby="planes-titulo" class="mt-20 scroll-mt-28">
			<h2 id="planes-titulo" class="text-2xl font-bold text-white">Planes</h2>
			<p class="mt-2 text-zinc-300">
				Precios de lanzamiento en pesos chilenos. Los 3 primeros locales pagan la mitad de la
				instalación.
			</p>
			<div class="mt-6 grid gap-4 md:grid-cols-3">
				{#each packPlans as plan (plan.name)}
					<article
						class="brv-card relative flex flex-col rounded-2xl p-6 {plan.featured
							? 'ring-2 ring-violet-400'
							: ''}"
					>
						{#if plan.featured}
							<span
								class="absolute -top-3 left-6 rounded-full bg-violet-400 px-3 py-0.5 text-xs font-bold text-zinc-950"
								>Recomendado</span
							>
						{/if}
						<h3 class="text-xl font-bold text-white">{plan.name}</h3>
						<p class="mt-4 text-3xl font-extrabold text-white">
							{plan.monthly}<span class="text-base font-medium text-zinc-400"> al mes</span>
						</p>
						<p class="mt-1 text-sm text-zinc-400">Instalación {plan.setup}</p>
						<ul class="mt-5 space-y-2 text-sm text-zinc-200">
							{#each plan.includes as item (item)}
								<li class="flex gap-2">
									<span aria-hidden="true" class="text-violet-300">✓</span>{item}
								</li>
							{/each}
						</ul>
						<a
							href={contactLink(
								`Hola BRV, me interesa el plan ${plan.name} del Pack Local Digital.`
							)}
							target="_blank"
							rel="noopener noreferrer"
							class="brv-button mt-auto {plan.featured
								? 'brv-button-primary'
								: 'brv-button-secondary'} mt-6 self-start">Quiero este plan</a
						>
					</article>
				{/each}
			</div>
			<p class="mt-4 text-sm text-zinc-400">
				La mensualidad incluye alojamiento, respaldos, seguridad, soporte por WhatsApp y hasta 4
				cambios de carta o precios al mes. Sin contrato de permanencia.
			</p>
		</section>

		<section aria-labelledby="como" class="mt-20">
			<h2 id="como" class="text-2xl font-bold text-white">Cómo funciona</h2>
			<ol class="mt-6 grid gap-4 md:grid-cols-4">
				{#each packSteps as step, i (step)}
					<li class="brv-card rounded-2xl p-5">
						<span
							class="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/20 font-bold text-violet-200"
							>{i + 1}</span
						>
						<p class="mt-3 text-sm leading-6 text-zinc-300">{step}</p>
					</li>
				{/each}
			</ol>
		</section>

		<section aria-labelledby="preguntas" class="mt-20">
			<h2 id="preguntas" class="text-2xl font-bold text-white">Preguntas frecuentes</h2>
			<div class="mt-6 space-y-3">
				{#each faqs as item (item.q)}
					<details class="brv-card group rounded-2xl p-5">
						<summary class="cursor-pointer font-semibold text-white">{item.q}</summary>
						<p class="mt-3 leading-7 text-zinc-300">{item.a}</p>
					</details>
				{/each}
			</div>
		</section>

		<section class="mt-20 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-8 text-center">
			<h2 class="text-2xl font-bold text-white">¿Lo vemos en tu local?</h2>
			<p class="mt-3 text-zinc-300">Te mostramos las demos en 5 minutos, sin compromiso.</p>
			<a
				href={contactLink(packWhatsappText)}
				target="_blank"
				rel="noopener noreferrer"
				class="brv-button brv-button-primary mt-6 inline-flex">Escribir por WhatsApp</a
			>
		</section>
	</main>
	<Footer />
	<WhatsAppFloat text={packWhatsappText} />
</div>
