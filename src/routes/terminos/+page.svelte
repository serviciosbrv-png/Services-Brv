<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>Términos y condiciones | ByteShift Foundry</title>
	<meta
		name="description"
		content="Términos y condiciones de uso del sitio web de ByteShift Foundry."
	/>
	<link rel="canonical" href="https://byteshiftfoundry.vercel.app/terminos" />
</svelte:head>

<div class="min-h-screen bg-[#0b0f17] text-slate-200">
	<Navbar />
	<main class="mx-auto max-w-4xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
		<a href="/" class="text-sm font-medium text-cyan-400 hover:text-cyan-300">Volver al inicio</a>
		<h1 class="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
			Términos y condiciones
		</h1>
		<p class="mt-4 text-sm text-slate-500">Última actualización: 7 de octubre de 2026</p>

		<div class="mt-12 space-y-10 text-base leading-8 text-slate-300">
			<section>
				<h2 class="text-2xl font-bold text-white">1. Uso del sitio</h2>
				<p class="mt-3">
					Este sitio presenta los servicios y proyectos de ByteShift Foundry. Puedes utilizarlo para
					informarte y enviar consultas legítimas relacionadas con desarrollo de software,
					infraestructura y soporte técnico.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">2. Solicitudes y propuestas</h2>
				<p class="mt-3">
					El envío de un formulario no crea una relación contractual ni garantiza la aceptación de
					un proyecto. El alcance, los plazos, el precio, los entregables y las condiciones de pago
					se definirán en una propuesta o contrato independiente aceptado por ambas partes.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">3. Exactitud de la información</h2>
				<p class="mt-3">
					Procuramos mantener la información del sitio actualizada. Las descripciones, tiempos
					estimados y tecnologías son referenciales y pueden variar según los requisitos de cada
					proyecto.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">4. Propiedad intelectual</h2>
				<p class="mt-3">
					El diseño, contenido, marca y materiales propios de este sitio no pueden copiarse o
					reutilizarse sin autorización. La propiedad intelectual de cada proyecto contratado se
					establecerá expresamente en su propuesta o contrato.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">5. Enlaces y servicios externos</h2>
				<p class="mt-3">
					El sitio puede utilizar o enlazar servicios de terceros. ByteShift Foundry no controla la
					disponibilidad, las políticas ni el contenido de esos servicios y no responde por cambios
					realizados por sus proveedores.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">6. Uso indebido</h2>
				<p class="mt-3">
					No está permitido intentar interferir con el funcionamiento del sitio, enviar contenido
					malicioso, automatizar envíos abusivos ni utilizar los formularios para fines ilícitos o
					ajenos a una consulta comercial.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">7. Responsabilidad</h2>
				<p class="mt-3">
					El contenido del sitio es informativo. En la medida permitida por la ley, ByteShift
					Foundry no será responsable por decisiones tomadas exclusivamente sobre la base de esta
					información ni por interrupciones atribuibles a servicios externos.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">8. Legislación aplicable</h2>
				<p class="mt-3">
					Estos términos se interpretarán conforme a las leyes de Chile. Cualquier condición
					específica de un servicio contratado prevalecerá según la propuesta o contrato
					correspondiente.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">9. Contacto</h2>
				<p class="mt-3">
					Para consultas sobre estos términos, escribe a <a
						href="mailto:vntho.spa@gmail.com"
						class="text-cyan-400 underline underline-offset-4">vntho.spa@gmail.com</a
					>.
				</p>
			</section>
		</div>
	</main>
	<Footer />
</div>
