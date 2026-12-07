<script>
	const steps = [
		{
			number: '01',
			title: 'Cuéntanos qué pasa',
			phase: 'Solicitud',
			description: 'Envíanos la marca, el modelo y una descripción de la falla.',
			deliverables: ['Datos del equipo', 'Síntomas']
		},
		{
			number: '02',
			title: 'Revisamos el equipo',
			phase: 'Diagnóstico',
			description:
				'Coordinamos la revisión y comprobamos si el problema está en el hardware o el software.',
			deliverables: ['Revisión de la falla', 'Opciones de reparación']
		},
		{
			number: '03',
			title: 'Recibes una cotización',
			phase: 'Aprobación',
			description:
				'Te explicamos el trabajo, el costo y el plazo estimado antes de intervenir el equipo.',
			deliverables: ['Costo estimado', 'Plazo estimado']
		},
		{
			number: '04',
			title: 'Reparamos y probamos',
			phase: 'Entrega',
			description:
				'Con tu aprobación realizamos el trabajo y comprobamos el funcionamiento antes de la entrega.',
			deliverables: ['Pruebas de funcionamiento', 'Detalle del trabajo']
		}
	];
</script>

<section id="proceso" class="relative border-t border-slate-800/80 bg-[#0d0814] py-20 lg:py-28">
	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Encabezado de Sección -->
		<div class="mb-16 max-w-3xl">
			<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
				Cómo funciona el servicio técnico
			</h2>
			<p class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
				Conoce qué ocurre desde la primera consulta hasta la entrega de tu equipo.
			</p>
		</div>

		<!-- Grilla del Flujo de Trabajo -->
		<div class="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
			{#each steps as step}
				<div
					class="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-slate-700 hover:bg-slate-900/80"
				>
					<div>
						<!-- Encabezado de la Tarjeta -->
						<div class="mb-4 flex items-center justify-between">
							<span
								class="font-mono text-2xl font-extrabold text-violet-400 transition-colors group-hover:text-violet-300"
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
							class="mb-2 text-lg font-bold text-white transition-colors group-hover:text-violet-400"
						>
							{step.title}
						</h3>
						<p class="mb-6 text-xs leading-relaxed text-slate-400">
							{step.description}
						</p>
					</div>

					<!-- Entregables / Checklist -->
					<div class="space-y-2 border-t border-slate-800/80 pt-4">
						<ul class="space-y-1.5">
							{#each step.deliverables as deliverable}
								<li class="flex items-center gap-2 font-mono text-xs text-slate-300">
									<span class="h-1.5 w-1.5 rounded-full bg-violet-500"></span>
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
