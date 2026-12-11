<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { whatsappUrl } from '$lib/contacts';

	const productos = [
		{
			nombre: 'Página web del local',
			detalle:
				'Sitio rápido con tu carta destacada, horario, ubicación y botón de WhatsApp. Lo actualizamos por ti.',
			demo: 'https://demo-cafe-brv.vercel.app'
		},
		{
			nombre: 'Carta digital con pedidos',
			detalle:
				'Carta por QR en cada mesa, pedidos directo a tu WhatsApp y botón para marcar productos agotados del día.',
			demo: 'https://carta-brv-production.up.railway.app'
		},
		{
			nombre: 'Tarjeta de sellos digital',
			detalle:
				'Tus clientes juntan sellos desde el celular, sin tarjetas de cartón ni apps que descargar.',
			demo: 'https://sellos-brv-production.up.railway.app'
		},
		{
			nombre: 'Placa de reseñas',
			detalle:
				'Placa NFC y QR en el mesón: el cliente la toca con el celular y llega directo a dejar su reseña en Google.',
			demo: ''
		}
	];

	const pasos = [
		'Visitamos tu local y vemos qué necesitas.',
		'Armamos todo con tus productos, fotos y colores en pocos días.',
		'Instalamos los QR y la placa, y te enseñamos a usar el panel.',
		'Quedamos a cargo de la mantención, respaldos y cambios del mes.'
	];

	const mensaje = encodeURIComponent('Hola BRV, me interesa el Pack Local Digital para mi negocio.');
</script>

<svelte:head>
	<title>Pack Local Digital | BRV Services</title>
	<meta
		name="description"
		content="Web, carta digital con pedidos, tarjeta de sellos y placa de reseñas para cafés y locales de Linares."
	/>
</svelte:head>

<div class="min-h-screen bg-[#0d0814] text-slate-200">
	<Navbar />
	<main class="mx-auto max-w-5xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
		<a href="/" class="text-sm font-medium text-violet-400 hover:text-violet-300"
			>Volver al inicio</a
		>
		<h1 class="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
			Pack Local Digital
		</h1>
		<p class="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
			Todo lo que un café o local de Linares necesita para vender más desde el celular de sus
			clientes: web, carta con pedidos, fidelización y reseñas. Una instalación y una mensualidad.
		</p>

		<section class="mt-14 grid gap-6 sm:grid-cols-2">
			{#each productos as p (p.nombre)}
				<article class="rounded-2xl border border-white/10 bg-white/5 p-6">
					<h2 class="text-xl font-bold text-white">{p.nombre}</h2>
					<p class="mt-3 leading-7 text-slate-300">{p.detalle}</p>
					{#if p.demo}
						<a
							href={p.demo}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-4 inline-block text-sm font-semibold text-violet-400 hover:text-violet-300"
							>Ver demo en vivo</a
						>
					{:else}
						<p class="mt-4 text-sm text-slate-500">Te la mostramos en la visita.</p>
					{/if}
				</article>
			{/each}
		</section>

		<section class="mt-16">
			<h2 class="text-2xl font-bold text-white">Cómo funciona</h2>
			<ol class="mt-6 space-y-4">
				{#each pasos as paso, i (paso)}
					<li class="flex gap-4">
						<span
							class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500/20 font-bold text-violet-300"
							>{i + 1}</span
						>
						<span class="pt-1 leading-7 text-slate-300">{paso}</span>
					</li>
				{/each}
			</ol>
		</section>

		<section class="mt-16 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-8 text-center">
			<h2 class="text-2xl font-bold text-white">¿Lo vemos en tu local?</h2>
			<p class="mt-3 text-slate-300">Te mostramos las demos en 5 minutos, sin compromiso.</p>
			<a
				href="{whatsappUrl}?text={mensaje}"
				target="_blank"
				rel="noopener noreferrer"
				class="brv-button brv-button-primary mt-6 inline-block">Escribir por WhatsApp</a
			>
		</section>
	</main>
	<Footer />
</div>
