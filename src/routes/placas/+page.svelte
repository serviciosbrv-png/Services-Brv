<script lang="ts">
	import { enhance } from '$app/forms';
	import { abreResena } from '$lib/enlace-resenas';

	let { data, form } = $props();
	let copiado = $state('');

	const campo =
		'mt-1 block w-full rounded-lg border border-violet-300/40 bg-[#150d20] px-3 py-2.5 text-base text-white placeholder:text-slate-400 focus:border-violet-300 focus:ring-violet-300';
	const fecha = (iso: string) =>
		new Date(iso).toLocaleDateString('es-CL', {
			day: 'numeric',
			month: 'short',
			year: 'numeric',
			timeZone: 'America/Santiago'
		});
	const veces = (n: number, medio: string) => `${n} ${n === 1 ? 'vez' : 'veces'} por ${medio}`;

	const placas = $derived(
		data.pedida ? data.placas.filter((p) => p.codigo === data.pedida) : data.placas
	);
	const total = (usos: { qr: number; nfc: number }) => usos.qr + usos.nfc;

	/** Texto para mandarle al local. Habla de aperturas: Google no informa quién dejó reseña. */
	function informe(p: (typeof data.placas)[number]) {
		const lineas = [
			`Informe de tu placa de reseñas${p.nombre ? `: ${p.nombre}` : ''}`,
			`Este mes se abrió ${veces(p.mes.nfc, 'NFC')} y ${veces(p.mes.qr, 'QR')}.`,
			`El mes pasado se abrió ${total(p.mesPasado)} ${total(p.mesPasado) === 1 ? 'vez' : 'veces'} en total.`
		];
		if (p.antes !== undefined && p.ahora !== undefined) {
			lineas.push(`Reseñas en Google: ${p.antes} al instalarla, ${p.ahora} ahora.`);
		}
		return lineas.join('\n');
	}

	async function copia(texto: string) {
		try {
			await navigator.clipboard.writeText(texto);
			copiado = texto;
			setTimeout(() => (copiado = copiado === texto ? '' : copiado), 2500);
		} catch {
			prompt('Copia el texto:', texto);
		}
	}
</script>

<svelte:head>
	<title>Placas de reseñas | BRV Services</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet enlace(titulo: string, url: string)}
	<div>
		<p class="text-sm font-semibold text-slate-300">{titulo}</p>
		<div class="mt-1 flex items-center gap-2">
			<code
				class="min-w-0 flex-1 rounded-lg bg-black/30 px-3 py-2.5 text-sm break-all text-violet-100"
				>{url}</code
			>
			<button type="button" class="brv-button brv-button-secondary" onclick={() => copia(url)}
				>{copiado === url ? 'Copiado' : 'Copiar'}</button
			>
		</div>
	</div>
{/snippet}

<main class="min-h-screen bg-[#0d0814] px-4 py-10 text-slate-200 sm:px-6">
	<div class="mx-auto max-w-3xl">
		<header class="flex flex-wrap items-start justify-between gap-4">
			<div>
				<h1 class="text-3xl font-extrabold text-white">Placas de reseñas</h1>
				{#if data.vista === 'lista'}
					<p class="mt-2 max-w-prose text-slate-300">
						Cambia aquí adónde lleva cada placa. El QR impreso y el sticker siguen siendo los
						mismos.
					</p>
				{/if}
			</div>
			{#if data.vista === 'lista' && !data.libre}
				<form method="POST" action="?/salir">
					<button class="brv-button brv-button-secondary">Salir</button>
				</form>
			{/if}
		</header>

		{#if data.prueba}
			<p class="mt-6 rounded-lg bg-amber-300 px-4 py-3 font-semibold text-black">
				Modo de prueba en este computador. No imprimas estos enlaces: solo funcionan aquí.
			</p>
		{/if}

		{#if data.vista === 'cerrada'}
			<p class="mt-8 text-lg">Esta página todavía no está configurada.</p>
		{:else if data.vista === 'falla'}
			<p class="mt-8 text-lg">No se pudieron cargar las placas. Recarga la página en un momento.</p>
		{:else if data.vista === 'clave'}
			<form method="POST" action="?/entrar" use:enhance class="mt-8 max-w-sm">
				{#if data.pedida}
					<input type="hidden" name="c" value={data.pedida} />
					<p class="mb-4">Entra para activar la placa <strong>{data.pedida}</strong>.</p>
				{/if}
				<label class="font-semibold" for="clave">Clave</label>
				<input
					id="clave"
					name="clave"
					type="password"
					autocomplete="current-password"
					required
					class={campo}
				/>
				{#if form?.accion === 'entrar' && form.error}
					<p class="mt-3 text-rose-300" role="alert">{form.error}</p>
				{/if}
				<button class="brv-button brv-button-primary mt-4">Entrar</button>
			</form>
		{:else}
			{#if data.pedida}
				<p class="mt-8">
					<a href="/placas" class="underline underline-offset-4">Ver todas las placas</a>
				</p>
				{#if !placas.length}
					<p class="mt-4 text-lg">No hay una placa con el código {data.pedida}.</p>
				{/if}
			{:else}
				<form
					method="POST"
					action="?/crear"
					use:enhance
					class="brv-card mt-8 rounded-2xl p-5 sm:p-6"
				>
					<h2 class="text-xl font-bold text-white">Nueva placa</h2>
					<p class="mt-1 text-slate-300">
						Puedes dejar todo vacío para imprimirla ahora y asignarle el local después.
					</p>
					<div class="mt-4 grid gap-4 sm:grid-cols-2">
						<div>
							<label class="font-semibold" for="nuevo-nombre">Local</label>
							<input
								id="nuevo-nombre"
								name="nombre"
								maxlength="80"
								class={campo}
								value={form?.accion === 'crear' && 'nombre' in form ? form.nombre : ''}
							/>
						</div>
						<div>
							<label class="font-semibold" for="nuevo-url">Enlace de reseñas o Place ID</label>
							<input
								id="nuevo-url"
								name="url"
								class={campo}
								value={form?.accion === 'crear' && 'url' in form ? form.url : ''}
							/>
						</div>
					</div>
					{#if form?.accion === 'crear' && 'error' in form}
						<p class="mt-3 text-rose-300" role="alert">{form.error}</p>
					{/if}
					<button class="brv-button brv-button-primary mt-4">Crear placa</button>
				</form>

				{#if !data.placas.length}
					<p class="mt-8 text-slate-300">
						Aún no hay placas. Crea la primera y copia su enlace en el editor.
					</p>
				{/if}
			{/if}

			<ul class="mt-8 space-y-6">
				{#each placas as placa (placa.codigo)}
					{@const propio = form && 'codigo' in form && form.codigo === placa.codigo}
					<li class="border-t border-violet-300/25 pt-6">
						<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
							<h2 class="text-xl font-bold text-white">{placa.nombre || 'Sin local asignado'}</h2>
							<p class="text-sm text-slate-300">
								Código <strong class="text-white">{placa.codigo}</strong>, {placa.url
									? `cambiada el ${fecha(placa.cambiada)}`
									: 'sin activar'}
							</p>
						</div>
						<p class="mt-1 text-slate-300">
							Este mes se abrió {veces(placa.mes.nfc, 'NFC')} y {veces(placa.mes.qr, 'QR')}. El mes
							pasado,
							{total(placa.mesPasado)} en total. Desde el inicio, {total(placa)}.
						</p>
						<form
							method="POST"
							action="?/guardar"
							use:enhance={() =>
								({ update }) =>
									update({ reset: false })}
							class="mt-4 grid gap-4 sm:grid-cols-2"
						>
							<input type="hidden" name="codigo" value={placa.codigo} />
							<div>
								<label class="font-semibold" for="nombre-{placa.codigo}">Local</label>
								<input
									id="nombre-{placa.codigo}"
									name="nombre"
									maxlength="80"
									class={campo}
									value={placa.nombre}
								/>
							</div>
							<div>
								<label class="font-semibold" for="url-{placa.codigo}">Lleva a</label>
								<input
									id="url-{placa.codigo}"
									name="url"
									class={campo}
									value={placa.url}
									placeholder="Enlace de reseñas o Place ID"
								/>
							</div>
							<div>
								<label class="font-semibold" for="antes-{placa.codigo}"
									>Reseñas en Google al instalarla</label
								>
								<input
									id="antes-{placa.codigo}"
									name="antes"
									type="number"
									min="0"
									max="999999"
									class={campo}
									value={placa.antes ?? ''}
								/>
							</div>
							<div>
								<label class="font-semibold" for="ahora-{placa.codigo}">Reseñas en Google hoy</label
								>
								<input
									id="ahora-{placa.codigo}"
									name="ahora"
									type="number"
									min="0"
									max="999999"
									class={campo}
									value={placa.ahora ?? ''}
								/>
							</div>
							{#if placa.url && !abreResena(placa.url)}
								<p class="rounded-lg bg-amber-300 px-4 py-3 text-black sm:col-span-2">
									Este enlace puede abrir la ficha y no la ventana de estrellas. Pruébalo, o usa el
									enlace que termina en /review o el Place ID.
								</p>
							{/if}
							<div class="flex flex-wrap items-center gap-3 sm:col-span-2">
								<button class="brv-button brv-button-primary">Guardar cambio</button>
								{#if placa.url}
									<a
										href={placa.url}
										target="_blank"
										rel="noopener noreferrer"
										class="brv-button brv-button-secondary">Probar destino</a
									>
								{/if}
								{#if placa.url}
									{@const texto = informe(placa)}
									<button
										type="button"
										class="brv-button brv-button-secondary"
										onclick={() => copia(texto)}
										>{copiado === texto ? 'Informe copiado' : 'Copiar informe'}</button
									>
								{/if}
								{#if propio && form && 'error' in form}
									<p class="text-rose-300" role="alert">{form.error}</p>
								{:else if propio}
									<p class="text-emerald-300" role="status">
										{form?.accion === 'crear' ? 'Placa creada.' : 'Guardado.'}
									</p>
								{/if}
							</div>
						</form>
						<div class="mt-5 grid gap-4 sm:grid-cols-2">
							{@render enlace('Para el QR', `${data.origen}/r/${placa.codigo}`)}
							{@render enlace('Para el sticker NFC', `${data.origen}/r/${placa.codigo}?n`)}
						</div>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</main>
