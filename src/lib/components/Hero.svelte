<section
	id="hero"
	class="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden border-b border-slate-800/80 py-16 lg:py-24"
>
	<div
		class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem]"
	></div>
	<div class="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
			<div class="space-y-6 text-center lg:col-span-7 lg:text-left">
				<div
					class="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900 px-3.5 py-1.5"
				>
					<span class="h-2 w-2 rounded-full bg-emerald-400"></span>
					<span class="font-mono text-xs font-medium text-slate-300"
						>Disponible para nuevos proyectos</span
					>
				</div>
				<h1
					class="text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl"
				>
					Software a medida para convertir procesos e ideas en <span class="text-cyan-400"
						>productos que funcionan</span
					>.
				</h1>
				<p
					class="mx-auto max-w-2xl text-base leading-relaxed font-normal text-slate-400 sm:text-lg lg:mx-0"
				>
					Diseñamos y desarrollamos aplicaciones web, móviles y sistemas internos con un alcance
					claro, entregas visibles y soporte después del lanzamiento.
				</p>
				<div
					class="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start"
				>
					<a
						href="#contacto"
						class="inline-flex w-full items-center justify-center rounded-xl bg-cyan-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:w-auto"
						>Iniciar proyecto</a
					>
					<a
						href="#proyectos"
						class="inline-flex w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-7 py-3.5 text-sm font-semibold text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:w-auto"
						>Ver proyecto destacado</a
					>
				</div>
				<div class="grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-7 sm:grid-cols-3">
					{#each ['Alcance claro desde el inicio', 'Entregas por hitos', 'Soporte post-lanzamiento'] as commitment}
						<div
							class="flex items-center justify-center gap-2 text-sm text-slate-300 lg:justify-start"
						>
							<span
								class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-500/50 text-xs text-cyan-400"
								>✓</span
							>
							<span>{commitment}</span>
						</div>
					{/each}
				</div>
			</div>
			<div class="lg:col-span-5">
				<article
					class="overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0d1421] shadow-2xl shadow-black/20"
				>
					<div class="flex items-center justify-between border-b border-slate-800 px-5 py-4">
						<span class="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase"
							>Proyecto destacado</span
						>
						<span class="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400"
							>Aplicación Android</span
						>
					</div>
					<div class="p-6 sm:p-8">
						<div class="mb-7 flex items-center gap-4">
							<div
								class="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/40 bg-cyan-500/10 text-xl font-black text-cyan-300"
							>
								LS
							</div>
							<div>
								<h2 class="text-2xl font-bold text-white">Luminos Sync</h2>
								<p class="text-sm text-slate-400">Gestión y sincronización de citas</p>
							</div>
						</div>
						<div class="space-y-3">
							{#each ['Agenda centralizada', 'Sincronización en tiempo real', 'Notificaciones automatizadas'] as feature}
								<div
									class="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm text-slate-300"
								>
									<span class="h-1.5 w-1.5 rounded-full bg-cyan-400"></span><span>{feature}</span>
								</div>
							{/each}
						</div>
						<div class="mt-7 flex flex-wrap gap-2 border-t border-slate-800 pt-5">
							{#each ['Kotlin', 'Supabase', 'PostgreSQL'] as technology}<span
									class="rounded-md bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300"
									>{technology}</span
								>{/each}
						</div>
					</div>
				</article>
			</div>
		</div>
	</div>
</section>
