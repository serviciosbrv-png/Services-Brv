<script>
    import { PUBLIC_WEB3FORMS_ACCESS_KEY } from '$env/static/public';

    let formData = $state({
        name: '',
        email: '',
        service: 'fullstack',
        message: ''
    });

    let botTrapChecked = $state(false);
    let status = $state('idle'); // 'idle' | 'sending' | 'success' | 'error'
    let errorMessage = $state('');

    function sanitize(input) {
        return input.trim().replace(/[<>]/g, '');
    }

    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        errorMessage = '';

        if (botTrapChecked) {
            status = 'success';
            return;
        }

        const cleanName = sanitize(formData.name);
        const cleanEmail = formData.email.trim();
        const cleanMessage = sanitize(formData.message);

        if (cleanName.length < 2 || cleanName.length > 100) {
            status = 'error';
            errorMessage = 'Por favor ingresa un nombre válido (2 a 100 caracteres).';
            return;
        }

        if (!validateEmail(cleanEmail) || cleanEmail.length > 120) {
            status = 'error';
            errorMessage = 'Por favor ingresa un correo electrónico válido.';
            return;
        }

        if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
            status = 'error';
            errorMessage = 'El mensaje debe contener entre 10 y 2000 caracteres.';
            return;
        }

        const serviceLabels = {
            fullstack: 'Desarrollo Web & Fullstack',
            mobile: 'Desarrollo Móvil (iOS / Android)',
            backend: 'Backend, APIs & Bases de Datos',
            consulting: 'Infraestructura, Cloud & Soporte TI'
        };

        status = 'sending';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    access_key: PUBLIC_WEB3FORMS_ACCESS_KEY,
                    name: cleanName,
                    email: cleanEmail,
                    service: serviceLabels[formData.service] || formData.service,
                    message: cleanMessage,
                    subject: `[ByteShift Foundry] Nuevo Proyecto: ${cleanName}`,
                    from_name: 'ByteShift Foundry Web'
                })
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.message || 'Error al enviar el mensaje');
            }

            status = 'success';
            formData = { name: '', email: '', service: 'fullstack', message: '' };
        } catch (err) {
            status = 'error';
            errorMessage = err.message || 'No se pudo enviar el requerimiento. Inténtalo nuevamente.';
        }
    }
</script>

<section id="contacto" class="relative border-t border-slate-800/80 bg-[#080c14] py-20 lg:py-28">
    <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
            <!-- Información de Contacto Directa -->
            <div class="space-y-6 lg:col-span-5">
                <div
                    class="inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/60 px-3 py-1 font-mono text-xs text-cyan-400"
                >
                    <span>05 // CONECTAR</span>
                </div>

                <h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Hablemos de tu próximo proyecto.
                </h2>

                <p class="text-base leading-relaxed text-slate-400">
                    Ya sea una aplicación móvil desde cero, una plataforma web escalable o la arquitectura de
                    tus servicios backend, podemos construirlo juntos.
                </p>

                <div class="space-y-4 border-t border-slate-800/80 pt-4">
                    <div class="flex items-center gap-3 font-mono text-sm text-slate-300">
                        <div
                            class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-cyan-400"
                        >
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                        <a
                            href="mailto:rrodriguez.rrg28@gmail.com"
                            class="transition-colors hover:text-cyan-400"
                        >
                            rrodriguez.rrg28@gmail.com
                        </a>
                    </div>

                    <div class="flex items-center gap-3 font-mono text-sm text-slate-300">
                        <div
                            class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-cyan-400"
                        >
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                />
                            </svg>
                        </div>
                        <span>+56 9 7319 6951</span>
                    </div>

                    <div class="flex items-center gap-3 font-mono text-sm text-slate-300">
                        <div
                            class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-cyan-400"
                        >
                            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
                        </div>
                        <span>Disponibilidad inmediata para nuevos desarrollos</span>
                    </div>
                </div>
            </div>

            <!-- Formulario de Contacto -->
            <div class="lg:col-span-7">
                <form
                    onsubmit={handleSubmit}
                    class="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl sm:p-8"
                >
                    <input
                        type="checkbox"
                        name="botcheck"
                        class="hidden"
                        style="display: none;"
                        tabindex="-1"
                        autocomplete="off"
                        bind:checked={botTrapChecked}
                    />

                    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <label
                                for="name"
                                class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
                            >
                                Nombre / Empresa
                            </label>
                            <input
                                type="text"
                                id="name"
                                bind:value={formData.name}
                                required
                                maxlength="100"
                                placeholder="Ej. Juan Pérez"
                                class="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-600 transition-colors focus:border-cyan-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label
                                for="email"
                                class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
                            >
                                Correo Electrónico
                            </label>
                            <input
                                type="email"
                                id="email"
                                bind:value={formData.email}
                                required
                                maxlength="120"
                                placeholder="correo@ejemplo.com"
                                class="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-600 transition-colors focus:border-cyan-500 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            for="service"
                            class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
                        >
                            Tipo de Servicio Requerido
                        </label>
                        <select
                            id="service"
                            bind:value={formData.service}
                            class="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-slate-200 transition-colors focus:border-cyan-500 focus:outline-none"
                        >
                            <option value="fullstack">Desarrollo Web & Fullstack</option>
                            <option value="mobile">Desarrollo Móvil (iOS / Android)</option>
                            <option value="backend">Backend, APIs & Bases de Datos</option>
                            <option value="consulting">Infraestructura, Cloud & Soporte TI</option>
                        </select>
                    </div>

                    <div>
                        <label
                            for="message"
                            class="mb-2 block font-mono text-xs tracking-wider text-slate-400 uppercase"
                        >
                            Detalles del Proyecto
                        </label>
                        <textarea
                            id="message"
                            rows="4"
                            bind:value={formData.message}
                            required
                            maxlength="2000"
                            placeholder="Describe el objetivo, funciones principales y plazos estimados..."
                            class="w-full resize-none rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-600 transition-colors focus:border-cyan-500 focus:outline-none"
                        ></textarea>
                    </div>

                    {#if status === 'error'}
                        <div
                            class="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 font-mono text-xs text-rose-400"
                        >
                            {errorMessage}
                        </div>
                    {/if}

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        class="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-50"
                    >
                        {#if status === 'sending'}
                            <span>Enviando requerimiento...</span>
                        {:else if status === 'success'}
                            <span class="text-emerald-300">¡Mensaje enviado con éxito! Te responderé a la brevedad.</span>
                        {:else}
                            <span>Enviar Requerimiento</span>
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                            </svg>
                        {/if}
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>