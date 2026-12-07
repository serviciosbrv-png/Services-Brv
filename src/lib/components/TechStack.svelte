<script>
	const technologies = [
		{
			name: 'SvelteKit',
			area: 'Web',
			benefit: 'Sitios y plataformas rápidas, accesibles y fáciles de mantener.'
		},
		{
			name: 'React / Next.js',
			area: 'Web',
			benefit: 'Productos web escalables con un ecosistema amplio de integraciones.'
		},
		{
			name: 'Flutter / React Native',
			area: 'Móvil',
			benefit: 'Una experiencia consistente en iOS y Android con menor tiempo de desarrollo.'
		},
		{
			name: 'Kotlin',
			area: 'Android',
			benefit: 'Aplicaciones Android nativas con rendimiento y control total del dispositivo.'
		},
		{
			name: 'Node.js',
			area: 'Backend',
			benefit: 'APIs ágiles para conectar productos, servicios y procesos internos.'
		},
		{
			name: 'Python / Django',
			area: 'Backend',
			benefit: 'Lógica de negocio robusta y automatizaciones confiables.'
		},
		{
			name: 'Supabase / PostgreSQL',
			area: 'Datos',
			benefit: 'Datos seguros, autenticación y sincronización en tiempo real.'
		},
		{
			name: 'Cloudflare',
			area: 'Infraestructura',
			benefit: 'Publicación rápida, protección y disponibilidad global.'
		}
	];
</script>

<section id="stack" class="border-t border-slate-800/80 bg-[#0b0f17] py-16 lg:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 max-w-3xl">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/40 px-3 py-1 font-mono text-xs text-cyan-400"
			>
				<span>02 // TECNOLOGÍA CON PROPÓSITO</span>
			</div>
			<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
				Herramientas elegidas por lo que aportan al producto.
			</h2>
			<p class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
				Seleccionamos cada tecnología según el problema, el equipo y la etapa del negocio; no por
				moda ni por una lista cerrada.
			</p>
		</div>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each technologies as technology}
				<article
					class="rounded-2xl border border-slate-800 bg-slate-900/45 p-5 transition-colors hover:border-cyan-500/40"
				>
					<span class="font-mono text-xs tracking-wider text-cyan-400 uppercase"
						>{technology.area}</span
					>
					<h3 class="mt-3 text-lg font-bold text-white">{technology.name}</h3>
					<p class="mt-2 text-sm leading-relaxed text-slate-400">{technology.benefit}</p>
				</article>
			{/each}
		</div>
	</div>
</section>
