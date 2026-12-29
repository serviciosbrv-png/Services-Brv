<script lang="ts">
	import { whatsappUrl } from '$lib/contacts';

	let { data } = $props();
	const textos = {
		'sin-enlace': [
			'Esta placa aún no está activada',
			'Cuando esté lista, aquí podrás dejar tu reseña del local.'
		],
		desconocida: [
			'No encontramos esta placa',
			'Vuelve a escanear el código o acerca otra vez el celular.'
		],
		falla: ['No pudimos abrir la reseña', 'Espera un momento y vuelve a intentarlo.']
	};
	const [titulo, detalle] = $derived(textos[data.estado]);
</script>

<svelte:head>
	<title>{titulo} | BRV Services</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="grid min-h-screen place-items-center bg-[#0d0814] px-5 py-12 text-slate-200">
	<div class="w-full max-w-md">
		<h1 class="text-3xl font-extrabold text-balance text-white">{titulo}</h1>
		<p class="mt-4 text-lg leading-8 text-slate-300">{detalle}</p>
		<div class="mt-8 flex flex-wrap gap-3">
			{#if data.estado === 'falla'}
				<a
					href="."
					data-sveltekit-reload
					class="brv-button brv-button-primary"
					onclick={(e) => {
						e.preventDefault();
						location.reload();
					}}>Reintentar</a
				>
			{/if}
			<a href={whatsappUrl} class="brv-button brv-button-secondary">Avisar a BRV Services</a>
		</div>
		{#if data.estado === 'sin-enlace'}
			<p class="mt-10 text-slate-300">
				<a href="/placas?c={data.codigo}" class="inline-block py-2 underline underline-offset-4"
					>Soy de BRV: activar la placa {data.codigo}</a
				>
			</p>
		{/if}
	</div>
</main>
