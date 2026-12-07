<script>
	const faqs = [
		{
			icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
			question: 'Tiempos de desarrollo',
			answer:
				'Una web corporativa toma de 2 a 4 semanas. Las aplicaciones móviles o plataformas fullstack requieren entre 1 y 3 meses de desarrollo activo.'
		},
		{
			icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
			question: 'Pagos y facturación',
			answer:
				'Trabajo por hitos. Emito boletas de honorarios mediante el SII para clientes en Chile, y utilizo plataformas de pago digital para el extranjero.'
		},
		{
			icon: 'M13 10V3L4 14h7v7l9-11h-7z',
			question: 'Soporte y mantenimiento',
			answer:
				'Al finalizar el proyecto, ofrezco planes de soporte técnico mensual y gestión de infraestructura cloud para asegurar la estabilidad.'
		}
	];
</script>

<section
	id="faq"
	class="relative overflow-hidden border-t border-slate-800/80 bg-[#0b0f17] py-20 lg:py-28"
>
	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
			<!-- Columna Izquierda: Título Sticky -->
			<div class="lg:sticky lg:top-32 lg:col-span-4">
				<div
					class="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/60 px-3 py-1 font-mono text-xs text-cyan-400"
				>
					<span>07 // FAQ</span>
				</div>

				<h2 class="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
					Respuestas rápidas
				</h2>

				<p class="mb-8 text-sm leading-relaxed text-slate-400">
					Todo lo que necesitas saber antes de arrancar. Si tienes un requerimiento técnico
					específico, hablemos directamente.
				</p>

				<a
					href="#contacto"
					class="inline-flex items-center gap-2 font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300"
				>
					<span>Iniciar proyecto</span>
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M17 8l4 4m0 0l-4 4m4-4H3"
						/>
					</svg>
				</a>
			</div>

			<!-- Columna Derecha: Cuadrícula de Tarjetas -->
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:col-span-8">
				{#each faqs as faq}
					<div
						class="group rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 transition-all duration-300 hover:border-cyan-500/30 hover:bg-slate-900/80 sm:p-8"
					>
						<div
							class="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/50 bg-slate-800/50 transition-colors group-hover:border-cyan-800/50 group-hover:bg-cyan-950/50"
						>
							<svg
								class="h-5 w-5 text-slate-400 transition-colors group-hover:text-cyan-400"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d={faq.icon}
								/>
							</svg>
						</div>

						<h3 class="mb-3 text-lg font-semibold text-white">
							{faq.question}
						</h3>

						<p class="text-sm leading-relaxed text-slate-400">
							{faq.answer}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
