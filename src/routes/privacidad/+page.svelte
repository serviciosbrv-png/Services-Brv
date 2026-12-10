<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>Política de privacidad | BRV Services</title>
	<meta
		name="description"
		content="Política de privacidad y tratamiento de datos personales de BRV Services."
	/>
</svelte:head>

<div class="min-h-screen bg-[#0d0814] text-slate-200">
	<Navbar />
	<main class="mx-auto max-w-4xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
		<a href="/" class="text-sm font-medium text-violet-400 hover:text-violet-300"
			>Volver al inicio</a
		>
		<h1 class="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
			Política de privacidad
		</h1>
		<p class="mt-4 text-sm text-slate-500">Última actualización: 10 de diciembre de 2026</p>

		<div class="mt-12 space-y-10 text-base leading-8 text-slate-300">
			<section>
				<h2 class="text-2xl font-bold text-white">1. Responsable del tratamiento</h2>
				<p class="mt-3">
					BRV Services es responsable del tratamiento de los datos enviados mediante este sitio.
					Para consultas relacionadas con privacidad puedes escribir a <a
						href="mailto:serviciosbrv@gmail.com"
						class="text-violet-400 underline underline-offset-4">serviciosbrv@gmail.com</a
					>.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">2. Datos que recopilamos</h2>
				<p class="mt-3">
					El formulario puede recopilar tu nombre, correo electrónico, teléfono opcional, el tipo de
					equipo, la marca y modelo si los indicas y la descripción de la falla o del servicio
					solicitado.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">3. Para qué usamos los datos</h2>
				<p class="mt-3">
					Utilizamos esta información exclusivamente para analizar tu solicitud, responderte,
					preparar una propuesta y mantener las comunicaciones necesarias durante una posible
					relación comercial.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">4. Base del tratamiento y conservación</h2>
				<p class="mt-3">
					Tratamos los datos con tu consentimiento al enviar el formulario y, cuando corresponde,
					para realizar gestiones previas a una contratación. Si no se concreta un servicio,
					eliminamos la consulta dentro de 12 meses desde el último contacto. Si se concreta,
					conservamos los datos del servicio mientras lo exijan la garantía y las obligaciones
					tributarias.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">5. Proveedores y transferencias</h2>
				<p class="mt-3">
					El formulario utiliza Web3Forms para procesar y reenviar el mensaje. Este proveedor opera
					infraestructura en Estados Unidos y puede procesar datos técnicos necesarios para prestar
					el servicio y prevenir abuso. La verificación antispam utiliza hCaptcha, que puede tratar
					información técnica de acuerdo con sus propias políticas. Si eliges WhatsApp, el sitio
					prepara un borrador con los datos de tu consulta y puedes revisarlo antes de enviarlo
					desde esa plataforma. El sitio está alojado en Vercel. Para destacar los servicios más
					consultados contamos solo los clics en cada servicio, sin guardar datos de quien hace
					clic. No vendemos ni cedemos tus datos.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">6. Seguridad</h2>
				<p class="mt-3">
					Aplicamos medidas razonables para proteger la información frente a accesos no autorizados,
					pérdida o uso indebido. Ninguna transmisión por Internet puede garantizar seguridad
					absoluta.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">7. Tus derechos</h2>
				<p class="mt-3">
					Puedes solicitar acceso, rectificación, eliminación u oposición al tratamiento de tus
					datos, pedir una copia en un formato de uso común y retirar tu consentimiento, escribiendo
					al correo indicado. Respondemos dentro de 30 días corridos, conforme a la Ley 19.628 y,
					desde su entrada en vigencia, la Ley 21.719.
				</p>
			</section>
			<section>
				<h2 class="text-2xl font-bold text-white">8. Cambios a esta política</h2>
				<p class="mt-3">
					Podemos actualizar esta política para reflejar cambios en el sitio, los servicios o las
					obligaciones aplicables. La fecha de la versión vigente aparecerá al inicio de esta
					página.
				</p>
			</section>
		</div>
	</main>
	<Footer />
</div>
