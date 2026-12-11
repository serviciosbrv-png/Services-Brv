<script>
	const faqs = [
		{
			question: '¿Cuánto tarda una reparación?',
			answer:
				'Depende de la falla y de la disponibilidad de repuestos. Te indicamos un plazo estimado cuando tengamos el diagnóstico.'
		},
		{
			question: '¿Sabré el precio antes de la reparación?',
			answer:
				'Sí. Revisamos el equipo y te enviamos una cotización para que decidas si quieres continuar.'
		},
		{
			question: '¿Atienden a domicilio o a distancia?',
			answer:
				'Sí. Damos soporte remoto en todo Chile y atención a domicilio en Linares, con un recargo según la distancia.'
		},
		{
			question: '¿Dónde dejo mi equipo?',
			answer:
				'Recibimos equipos en Guadantún 412, Cumbres de Linares 2, Linares, de lunes a viernes entre 12:00 y 16:00, o en otro horario si lo coordinamos. Te atendemos por WhatsApp de lunes a viernes, de 9:00 a 18:00.'
		},
		{
			question: '¿Las reparaciones tienen garantía?',
			answer:
				'Sí. Damos 30 días de garantía en la mano de obra y 6 meses en los repuestos nuevos que instalamos. La garantía queda por escrito en tu orden de servicio.'
		},
		{
			question: '¿Qué medios de pago aceptan?',
			answer: 'Efectivo, transferencia y tarjeta.'
		},
		{
			question: '¿Qué información debo enviar para solicitar soporte?',
			answer:
				'Indica el tipo de equipo, su marca y modelo si los conoces, y qué ocurre al intentar usarlo.'
		},
		{
			question: '¿Qué necesito para cotizar una página web o un sistema?',
			answer:
				'Cuéntanos qué hace tu negocio, qué quieres que haga el sitio o sistema y para cuándo lo necesitas.'
		}
	];
</script>

<section id="faq" class="border-t border-violet-300/15 bg-[#0d0814] py-14 sm:py-20">
	<div class="mx-auto grid max-w-7xl gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
		<div class="lg:col-span-4">
			<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
				Preguntas frecuentes
			</h2>
			<a
				href="#contacto"
				class="mt-3 inline-flex min-h-11 items-center font-semibold text-violet-200 underline decoration-violet-400/50 underline-offset-4 hover:text-white"
				>Haz otra consulta</a
			>
		</div>
		<div class="space-y-3 lg:col-span-8">
			{#each faqs as faq (faq.question)}
				<details class="brv-card group overflow-hidden rounded-2xl">
					<summary
						class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold text-white focus-visible:-outline-offset-4"
					>
						{faq.question}
						<span aria-hidden="true" class="shrink-0 text-xl text-violet-300 group-open:hidden"
							>+</span
						>
						<span
							aria-hidden="true"
							class="hidden shrink-0 text-xl text-violet-300 group-open:block">−</span
						>
					</summary>
					<p class="border-t border-violet-300/15 px-5 py-4 text-sm leading-relaxed text-zinc-300">
						{faq.answer}
					</p>
				</details>
			{/each}
		</div>
	</div>
</section>
