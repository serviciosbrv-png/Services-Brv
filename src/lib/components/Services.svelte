<script>
	const services = [
		{
			icon: 'mobile',
			title: 'Desarrollo Móvil',
			subtitle: 'iOS & Android',
			description:
				'Aplicaciones móviles fluidas, reactivas y de alto rendimiento. Arquitectura limpia, consumo de APIs y sincronización en tiempo real.',
			tags: ['Flutter', 'React Native', 'Kotlin', 'Android Studio']
		},
		{
			icon: 'web',
			title: 'Desarrollo Web & Fullstack',
			subtitle: 'Frontend & Backend',
			description:
				'Plataformas web a medida, dashboards administrativos y landing pages optimizadas para velocidad, SEO y conversión.',
			tags: ['Svelte', 'React', 'Next.js', 'Vue.js', 'Astro']
		},
		{
			icon: 'database',
			title: 'Backend & Bases de Datos',
			subtitle: 'APIs & Arquitectura',
			description:
				'Diseño e implementación de REST APIs seguras, modelado relacional y no relacional, optimización de queries y lógica de negocio.',
			tags: ['Python', 'PHP / Laravel', 'SQL / MariaDB', 'Supabase', 'Firebase']
		},
		{
			icon: 'infrastructure',
			title: 'Infraestructura & Soporte TI',
			subtitle: 'Cloud & Continuidad',
			description:
				'Configuración de entornos de producción, gestión de dominios con Cloudflare, despliegues continuos y soporte técnico especializado.',
			tags: ['Cloudflare', 'Git', 'Postman', 'Soporte TI']
		}
	];
</script>

<section id="servicios" class="relative border-t border-slate-800/80 bg-[#080c14] py-20 lg:py-28">
	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Encabezado de Sección -->
		<div class="mb-16 max-w-3xl">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/60 px-3 py-1 font-mono text-xs text-cyan-400"
			>
				<span>01 // CAPACIDADES</span>
			</div>
			<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
				Servicios diseñados para construir productos digitales de alto impacto.
			</h2>
			<p class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
				Soluciones integrales de software que combinan experiencia de usuario ágil, código
				mantenible y arquitecturas preparadas para escalar.
			</p>
		</div>

		<!-- Grilla de Tarjetas de Servicio -->
		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
			{#each services as service}
				<div
					class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-900/90"
				>
					<!-- Gradiente de fondo en Hover -->
					<div
						class="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-cyan-500/10 blur-2xl transition-all duration-500 group-hover:bg-cyan-500/20"
					></div>

					<div>
						<!-- Icono y Subtítulo -->
						<div class="mb-6 flex items-center justify-between">
							<div
								class="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800 text-cyan-400 transition-colors group-hover:border-cyan-400/50 group-hover:text-cyan-300"
							>
								{#if service.icon === 'mobile'}
									<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="1.8"
											d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
										/>
									</svg>
								{:else if service.icon === 'web'}
									<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="1.8"
											d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
										/>
									</svg>
								{:else if service.icon === 'database'}
									<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="1.8"
											d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
										/>
									</svg>
								{:else}
									<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="1.8"
											d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
										/>
									</svg>
								{/if}
							</div>
							<span class="font-mono text-xs font-medium tracking-wider text-slate-400 uppercase">
								{service.subtitle}
							</span>
						</div>

						<!-- Título y Descripción -->
						<h3
							class="mb-3 text-xl font-bold text-white transition-colors group-hover:text-cyan-300"
						>
							{service.title}
						</h3>
						<p class="mb-6 text-sm leading-relaxed text-slate-400">
							{service.description}
						</p>
					</div>

					<!-- Tags de tecnologías -->
					<div class="flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
						{#each service.tags as tag}
							<span
								class="rounded-md border border-slate-700/50 bg-slate-800/80 px-2.5 py-1 font-mono text-xs text-slate-300"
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
