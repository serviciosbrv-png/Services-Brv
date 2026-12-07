<script>
	const communityRoles = [
		{
			title: 'Staff de ULSubs',
			category: 'Comunidad & Fansub',
			description:
				'Miembro del equipo especializado en la adaptación y distribución de medios. Trabajo enfocado en subtitulaje técnico, sincronización y estilizado avanzado mediante herramientas como Aegisub y VSFilterMod.',
			tags: ['Aegisub', 'VSFilterMod', 'Media Subtitling']
		},
		{
			title: 'Especialista en Comunidad Tokusatsu',
			category: 'Preservación de Medios',
			description:
				'Participación activa en comunidades centradas en franquicias como Super Sentai y Kamen Rider. Manejo de herramientas de extracción, muxing y gestión de DRM como yt-dlp y pywidevine.',
			tags: ['Tokusatsu', 'Muxing', 'yt-dlp', 'pywidevine']
		},
		{
			title: 'Proyecto TokuSato',
			category: 'Desarrollo Independiente',
			description:
				'Construcción y optimización de una aplicación móvil de streaming de video. Desarrollo de la interfaz en React Native, manejo de estado global con Zustand e integración de backend mediante Supabase.',
			tags: ['React Native', 'Zustand', 'Supabase', 'Video Streaming']
		}
	];
</script>

<section id="comunidad" class="relative border-t border-slate-800/80 bg-[#080c14] py-20 lg:py-28">
	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-16">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/60 px-3 py-1 font-mono text-xs text-cyan-400"
			>
				<span>07 // PROYECTOS PARALELOS</span>
			</div>
			<h2 class="text-3xl font-extrabold text-white sm:text-4xl">Comunidad y Proyectos</h2>
			<p class="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
				Más allá del desarrollo corporativo, dedico tiempo a proyectos independientes, preservación
				de medios y desarrollo de herramientas para comunidades especializadas.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each communityRoles as role}
				<div
					class="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 transition-colors hover:border-cyan-500/50"
				>
					<span class="font-mono text-xs tracking-wider text-cyan-400 uppercase"
						>{role.category}</span
					>
					<h3 class="mt-2 mb-3 text-xl font-bold text-white">{role.title}</h3>
					<p class="mb-6 text-sm leading-relaxed text-slate-400">{role.description}</p>

					<div class="flex flex-wrap gap-2">
						{#each role.tags as tag}
							<span
								class="rounded border border-slate-700 bg-slate-800 px-2 py-1 font-mono text-xs text-slate-300"
							>
								{tag}
							</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
