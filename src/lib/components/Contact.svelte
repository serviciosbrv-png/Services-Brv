<script lang="ts">
	import { env } from '$env/dynamic/public';
	import { contactEmail, instagramUrl, whatsappUrl } from '$lib/contacts';
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';

	const accessKey = env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
	const canSend = Boolean(
		accessKey &&
		!['local-verification-placeholder', 'tu_clave_publica_de_web3forms'].includes(accessKey)
	);

	let step = $state(1);
	let status = $state('idle');
	let errorMessage = $state('');
	let whatsappDraft = $state('');
	let captchaToken = $state('');
	let privacyAccepted = $state(false);
	let botcheck = $state(false);
	type HCaptchaApi = {
		render: (container: HTMLElement, options: Record<string, unknown>) => number | string;
		reset: (widgetId: number | string) => void;
	};

	let captchaContainer = $state<HTMLElement>();
	let captchaWidgetId: number | string | undefined;

	let form = $state({
		name: '',
		email: '',
		phone: '',
		deviceType: 'Notebook',
		model: '',
		details: ''
	});

	function renderCaptcha() {
		const hcaptcha = (window as Window & { hcaptcha?: HCaptchaApi }).hcaptcha;
		if (!captchaContainer || !hcaptcha || captchaWidgetId !== undefined) return;
		captchaWidgetId = hcaptcha.render(captchaContainer, {
			sitekey: '50b2fe65-b00b-4b9e-ad62-3ba471098be2',
			theme: 'dark',
			hl: 'es',
			callback: (token: string) => {
				captchaToken = token;
				errorMessage = '';
			},
			'expired-callback': () => {
				captchaToken = '';
			}
		});
	}

	onMount(() => {
		if (!canSend) return;
		const captchaWindow = window as Window & {
			hcaptcha?: HCaptchaApi;
			byteshiftCaptchaReady?: () => void;
		};
		captchaWindow.byteshiftCaptchaReady = renderCaptcha;

		if (captchaWindow.hcaptcha) {
			renderCaptcha();
			return () => {
				delete captchaWindow.byteshiftCaptchaReady;
			};
		}

		const existingScript = document.querySelector<HTMLScriptElement>(
			'script[data-byteshift-hcaptcha]'
		);
		const script = existingScript || document.createElement('script');
		if (!existingScript) {
			script.src =
				'https://js.hcaptcha.com/1/api.js?render=explicit&onload=byteshiftCaptchaReady&hl=es';
			script.async = true;
			script.defer = true;
			script.dataset.byteshiftHcaptcha = 'true';
			document.head.appendChild(script);
		}

		return () => {
			delete captchaWindow.byteshiftCaptchaReady;
		};
	});

	function nextStep() {
		if (step === 1 && (!form.name.trim() || !form.email.trim())) {
			errorMessage = 'Nombre y correo son obligatorios.';
			return;
		}
		if (step === 1 && !/^\S+@\S+\.\S+$/.test(form.email)) {
			errorMessage = 'Ingresa un correo electrónico válido.';
			return;
		}
		errorMessage = '';
		if (step < 3) step++;
	}

	function prevStep() {
		errorMessage = '';
		whatsappDraft = '';
		if (step > 1) step--;
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		if (botcheck || status === 'sending' || status === 'success') return;
		if (step < 3) {
			nextStep();
			return;
		}
		if (!form.details.trim()) {
			errorMessage = 'Describe el problema del equipo.';
			return;
		}
		if (!privacyAccepted) {
			errorMessage = 'Debes aceptar la política de privacidad para continuar.';
			return;
		}
		if (!canSend) {
			const message = `Hola, BRV Services. Quisiera cotizar un servicio.\nNombre: ${form.name.trim()}\nCorreo: ${form.email.trim()}\nEquipo: ${form.deviceType}\nMarca y modelo: ${form.model.trim() || 'Sin indicar'}\nConsulta: ${form.details.trim()}`;
			whatsappDraft = whatsappUrl + '?text=' + encodeURIComponent(message);
			errorMessage = '';
			return;
		}
		if (!captchaToken) {
			errorMessage = 'Completa la verificación antispam.';
			return;
		}

		status = 'sending';
		errorMessage = '';

		try {
			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({
					access_key: accessKey,
					subject: `[BRV Services] Solicitud de ${form.name}`,
					from_name: 'BRV Services',
					Nombre: form.name.trim(),
					email: form.email.trim(),
					Telefono: form.phone.trim() || 'No indicado',
					Tipo_Equipo: form.deviceType,
					Marca_Modelo: form.model.trim() || 'No indicado',
					Falla_o_Servicio: form.details.trim(),
					botcheck,
					'h-captcha-response': captchaToken
				})
			});

			const result = await response.json();
			if (!response.ok || !result.success) throw new Error(result.message);
			status = 'success';
		} catch (error) {
			status = 'error';
			errorMessage =
				'No pudimos enviar tu solicitud. Inténtalo nuevamente o escríbenos por correo.';
			const hcaptcha = (window as Window & { hcaptcha?: HCaptchaApi }).hcaptcha;
			if (hcaptcha && captchaWidgetId !== undefined) hcaptcha.reset(captchaWidgetId);
			captchaToken = '';
		}
	}
</script>

<section
	id="contacto"
	class="overflow-hidden border-t border-slate-800/80 bg-[#100b18] py-16 lg:py-20"
>
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="space-y-6 lg:sticky lg:top-32 lg:col-span-5">
				<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
					Cotiza con BRV Services
				</h2>
				<p class="text-base leading-relaxed text-slate-400">
					Cuéntanos qué le pasa a tu equipo para coordinar una revisión. Atendemos en Linares y
					ofrecemos soporte remoto en todo Chile.
				</p>
				<div class="flex flex-wrap gap-3">
					<a
						href={whatsappUrl}
						class="rounded-xl bg-violet-300 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-violet-200"
						>WhatsApp · +56 9 5457 2203</a
					>
					<a
						href={instagramUrl}
						class="rounded-xl border border-violet-400/40 px-5 py-3 text-sm font-semibold text-violet-200 hover:bg-violet-950"
						>Instagram</a
					>
				</div>
				<div class="mt-8 space-y-5 border-t border-slate-800/80 pt-8">
					<div class="group flex items-center gap-4 font-mono text-sm text-slate-300">
						<div
							class="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-violet-400 transition-colors group-hover:border-violet-800"
						>
							<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
								><path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="1.5"
									d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
								/></svg
							>
						</div>
						<a href={'mailto:' + contactEmail} class="transition-colors hover:text-violet-400"
							>{contactEmail}</a
						>
					</div>
					<div class="flex items-center gap-4 font-mono text-sm text-slate-300">
						<div
							class="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80"
						>
							<span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
						</div>
						<span
							>Recepción de equipos: Guadantún 412, Cumbres de Linares 2, Linares, lunes a viernes
							de 12:00 a 16:00 o a convenir. Atención por WhatsApp: lunes a viernes de 9:00 a
							18:00</span
						>
					</div>
				</div>
			</div>

			<div class="lg:col-span-7">
				<div class="mb-6 flex items-center justify-between">
					<span class="font-mono text-xs tracking-wider text-violet-400">PASO {step} DE 3</span>
					<div
						class="h-1.5 w-2/3 overflow-hidden rounded-full border border-slate-800 bg-slate-900"
					>
						<div
							class="h-full bg-violet-500 transition-all duration-500 ease-out"
							style="width: {(step / 3) * 100}%"
						></div>
					</div>
				</div>

				<form
					onsubmit={handleSubmit}
					oninput={() => (whatsappDraft = '')}
					class="flex min-h-[420px] flex-col justify-between rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 shadow-2xl sm:p-10"
				>
					<input
						class="hidden"
						type="checkbox"
						name="botcheck"
						bind:checked={botcheck}
						tabindex="-1"
						autocomplete="off"
					/>

					{#if status === 'success'}
						<div class="my-auto py-10 text-center" in:slide>
							<div
								class="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
							>
								<svg class="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"
									><path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M5 13l4 4L19 7"
									/></svg
								>
							</div>
							<h3 class="mb-2 text-2xl font-bold text-white">¡Solicitud recibida!</h3>
							<p class="text-slate-400">
								Revisaremos los detalles y te responderemos al correo que indicaste.
							</p>
						</div>
					{:else}
						<div class="flex-grow">
							{#if step === 1}
								<div in:slide={{ duration: 300 }}>
									<h3 class="mb-6 text-xl font-bold text-white">Información básica</h3>
									<div class="space-y-5">
										<div>
											<label
												for="contact-name"
												class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
												>Nombre completo</label
											><input
												id="contact-name"
												name="name"
												type="text"
												bind:value={form.name}
												required
												autocomplete="name"
												placeholder="Ej. Juan Pérez"
												class="w-full rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3.5 text-white transition-all outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
											/>
										</div>
										<div>
											<label
												for="contact-email"
												class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
												>Correo electrónico</label
											><input
												id="contact-email"
												name="email"
												type="email"
												bind:value={form.email}
												required
												autocomplete="email"
												placeholder="correo@ejemplo.com"
												class="w-full rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3.5 text-white transition-all outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
											/>
										</div>
										<div>
											<label
												for="contact-phone"
												class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
												>Teléfono <span class="text-slate-600">(opcional)</span></label
											><input
												id="contact-phone"
												name="phone"
												type="tel"
												bind:value={form.phone}
												autocomplete="tel"
												class="w-full rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3.5 text-white transition-all outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
											/>
										</div>
									</div>
								</div>
							{/if}

							{#if step === 2}
								<div in:slide={{ duration: 300 }}>
									<h3 class="mb-6 text-xl font-bold text-white">Datos del equipo</h3>
									<div class="space-y-6">
										<fieldset>
											<legend
												class="mb-3 block font-mono text-xs tracking-wider text-slate-400 uppercase"
												>Tipo de equipo</legend
											>
											<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
												{#each ['Notebook', 'PC de escritorio', 'Otro equipo'] as type}
													<label
														class="flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-violet-500 {form.deviceType ===
														type
															? 'border-violet-500 bg-violet-950/30'
															: 'border-slate-800 bg-slate-950/50 hover:border-slate-700'}"
													>
														<input
															type="radio"
															name="deviceType"
															value={type}
															bind:group={form.deviceType}
															class="sr-only"
														/>
														<span
															class="flex h-4 w-4 items-center justify-center rounded-full border {form.deviceType ===
															type
																? 'border-violet-400'
																: 'border-slate-600'}"
															>{#if form.deviceType === type}<span
																	class="h-2 w-2 rounded-full bg-violet-400"
																></span>{/if}</span
														>
														<span class="text-sm font-medium text-slate-200">{type}</span>
													</label>
												{/each}
											</div>
										</fieldset>
										<div>
											<label
												for="contact-model"
												class="mb-3 block font-mono text-xs tracking-wider text-slate-400 uppercase"
												>Marca y modelo (opcional)</label
											>
											<input
												id="contact-model"
												name="model"
												type="text"
												bind:value={form.model}
												maxlength="120"
												placeholder="Ej. Lenovo IdeaPad 3"
												class="w-full rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-4 text-white transition-all outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
											/>
										</div>
									</div>
								</div>
							{/if}

							{#if step === 3}
								<div in:slide={{ duration: 300 }}>
									<h3 class="mb-6 text-xl font-bold text-white">Cuéntanos qué le pasa</h3>
									<label
										for="contact-details"
										class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
										>Describe la falla o el servicio que necesitas</label
									>
									<textarea
										id="contact-details"
										name="details"
										bind:value={form.details}
										required
										maxlength="3000"
										rows="5"
										placeholder="Ej.: desde ayer mi notebook enciende, pero la pantalla queda negra."
										class="w-full resize-none rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-4 text-white transition-all outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
									></textarea>
									<label class="mt-5 flex items-start gap-3 text-sm leading-relaxed text-slate-400"
										><input
											type="checkbox"
											bind:checked={privacyAccepted}
											required
											class="mt-1 rounded border-slate-700 bg-slate-950 text-violet-500 focus:ring-violet-500"
										/><span
											>Acepto la <a
												href="/privacidad"
												class="text-violet-400 underline decoration-violet-800 underline-offset-4 hover:text-violet-300"
												>política de privacidad</a
											> y el tratamiento de mis datos para responder esta solicitud.</span
										></label
									>
								</div>
							{/if}
							<div
								class:hidden={step !== 3 || !canSend}
								aria-hidden={step !== 3 || !canSend}
								class="mt-5 rounded-xl border border-slate-800 bg-slate-950/30 p-4"
							>
								<p class="mb-3 text-sm font-medium text-slate-300">Verificación antispam</p>
								<div bind:this={captchaContainer}></div>
							</div>
						</div>

						<div class="mt-8 flex items-center justify-between border-t border-slate-800/80 pt-6">
							{#if step > 1}<button
									type="button"
									onclick={prevStep}
									class="rounded-xl px-5 py-2.5 font-medium text-slate-400 transition-colors hover:text-white"
									>Atrás</button
								>{:else}<div></div>{/if}
							{#if step < 3}
								<button
									type="button"
									onclick={nextStep}
									class="rounded-xl bg-slate-800 px-8 py-2.5 font-medium text-white transition-colors hover:bg-slate-700"
									>Siguiente</button
								>
							{:else}
								<button
									type="submit"
									disabled={status === 'sending'}
									class="rounded-xl bg-violet-300 px-8 py-2.5 font-semibold text-slate-950 transition-colors hover:bg-violet-200 disabled:opacity-50"
									>{status === 'sending'
										? 'Enviando…'
										: canSend
											? 'Enviar solicitud'
											: 'Preparar WhatsApp'}</button
								>
							{/if}
						</div>

						{#if whatsappDraft}
							<p class="mt-4 text-sm text-slate-300">
								Tu mensaje está listo. Revísalo y envíalo desde WhatsApp.
							</p>
							<a
								href={whatsappDraft}
								class="mt-3 self-start rounded-xl bg-violet-300 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-violet-200"
								>Abrir mensaje en WhatsApp</a
							>
						{/if}
						{#if errorMessage}<p
								role="alert"
								class="mt-4 rounded-lg border border-rose-500/20 bg-rose-500/10 py-2 text-center font-mono text-sm text-rose-400"
							>
								{errorMessage}
							</p>{/if}
					{/if}
				</form>
			</div>
		</div>
	</div>
</section>
