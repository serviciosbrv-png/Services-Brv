<script>
	const steps = [
		{
			number: '01',
			title: 'Análisis & Arquitectura',
			phase: 'Descubrimiento',
			description:
				'Definición de requerimientos técnicos, modelado de bases de datos, selección del stack y wireframes de interfaces de usuario.',
			deliverables: ['Especificación Técnica', 'Modelo de Datos', 'Wireframes / Roadmap']
		},
		{
			number: '02',
			title: 'Desarrollo Modular',
			phase: 'Construcción',
			description:
				'Implementación de frontend y backend en sprints continuos. Código limpio, tipado estricto, endpoints REST y estado centralizado.',
			deliverables: ['Código Versionado en Git', 'Integración de APIs', 'Prototipo Funcional']
		},
		{
			number: '03',
			title: 'Testing & Optimización',
			phase: 'Control de Calidad',
			description:
				'Pruebas de rendimiento, validación de seguridad, corrección de bugs, optimización de queries y pruebas multiplataforma.',
			deliverables: ['QA Cross-Device', 'Optimización de Carga', 'Auditoría de Seguridad']
		},
		{
			number: '04',
			title: 'Despliegue & Mantenimiento',
			phase: 'Producción',
			description:
				'Configuración en entornos cloud, protección mediante CDN/Cloudflare, monitoreo de métricas y soporte continuo.',
			deliverables: ['Deploy en Producción', 'DNS / SSL Cloudflare', 'Soporte Post-Lanzamiento']
		}
	];
</script>

<section id="proceso" class="relative border-t border-slate-800/80 bg-[#0b0f17] py-20 lg:py-28">
	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Encabezado de Sección -->
		<div class="mb-16 max-w-3xl">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/60 px-3 py-1 font-mono text-xs text-cyan-400"
			>
				<span>05 // METODOLOGÍA</span>
			</div>
			<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
				Proceso de ingeniería estructurado, transparente y ágil.
			</h2>
			<p class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
				Cada fase está orientada a reducir la deuda técnica, asegurar tiempos de entrega claros y
				maximizar la calidad del software entregado.
			</p>
		</div>

		<!-- Grilla del Flujo de Trabajo -->
		<div class="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
			{#each steps as step, i}
				<div
					class="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-slate-700 hover:bg-slate-900/80"
				>
					<div>
						<!-- Encabezado de la Tarjeta -->
						<div class="mb-4 flex items-center justify-between">
							<span
								class="font-mono text-2xl font-extrabold text-cyan-400 transition-colors group-hover:text-cyan-300"
							>
								{step.number}
							</span>
							<span
								class="rounded border border-slate-700/50 bg-slate-800 px-2 py-0.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase"
							>
								{step.phase}
							</span>
						</div>

						<!-- Título y Descripción -->
						<h3
							class="mb-2 text-lg font-bold text-white transition-colors group-hover:text-cyan-400"
						>
							{step.title}
						</h3>
						<p class="mb-6 text-xs leading-relaxed text-slate-400">
							{step.description}
						</p>
					</div>

					<!-- Entregables / Checklist -->
					<div class="space-y-2 border-t border-slate-800/80 pt-4">
						<span class="font-mono text-[10px] tracking-widest text-slate-400 uppercase"
							>Entregables:</span
						>
						<ul class="space-y-1.5">
							{#each step.deliverables as deliverable}
								<li class="flex items-center gap-2 font-mono text-xs text-slate-300">
									<span class="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
									<span>{deliverable}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
