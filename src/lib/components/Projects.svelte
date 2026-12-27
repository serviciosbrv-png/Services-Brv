<section id="proyectos" class="border-t border-slate-800/80 bg-[#080c14] py-16 lg:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 max-w-3xl">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/40 px-3 py-1 font-mono text-xs text-cyan-400"
			>
				<span>03 // PROYECTO DESTACADO</span>
			</div>
			<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Luminos Sync</h2>
			<p class="mt-3 text-base leading-relaxed text-slate-400">
				Una aplicación móvil orientada a centralizar la agenda y mantener la información actualizada
				en tiempo real.
			</p>
		</div>
		<article
			class="grid overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 lg:grid-cols-2"
		>
			<div class="p-6 sm:p-8 lg:p-10">
				<span class="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase"
					>Móvil y gestión operativa</span
				>
				<h3 class="mt-3 text-2xl font-bold text-white">
					Un flujo de citas claro, conectado y disponible desde Android.
				</h3>
				<p class="mt-4 leading-relaxed text-slate-400">
					El producto reúne control de agendas, sincronización de información y notificaciones
					automáticas en una experiencia móvil diseñada para el trabajo diario.
				</p>
				<div class="mt-7 flex flex-wrap gap-2 border-t border-slate-800 pt-6">
					{#each ['Kotlin', 'Android SDK', 'Supabase', 'PostgreSQL', 'REST APIs'] as technology}<span
							class="rounded-md bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300"
							>{technology}</span
						>{/each}
				</div>
			</div>
			<div
				class="border-t border-slate-800 bg-slate-950/45 p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10"
			>
				<h3 class="text-lg font-bold text-white">Capacidades principales</h3>
				<ul class="mt-5 space-y-4">
					{#each ['Sincronización de citas en tiempo real', 'Control centralizado de agendas', 'Notificaciones push automáticas'] as capability}
						<li class="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
							<span
								class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-500/50 text-xs text-cyan-400"
								>✓</span
							><span>{capability}</span>
						</li>
					{/each}
				</ul>
				<a
					href="#contacto"
					class="mt-8 inline-flex rounded-xl border border-cyan-500/60 px-5 py-3 text-sm font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
					>Consultar un proyecto similar</a
				>
			</div>
		</article>
	</div>
</section>
