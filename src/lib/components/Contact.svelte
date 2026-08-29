<script>
    import { PUBLIC_WEB3FORMS_ACCESS_KEY } from '$env/static/public';
    import { slide } from 'svelte/transition';

    let step = $state(1);
    let status = $state('idle'); 
    let errorMessage = $state('');

    let form = $state({
        name: '',
        email: '',
        company: '',
        projectType: 'web',
        budget: '1000-3000',
        details: ''
    });

    function nextStep() {
        if (step === 1 && (!form.name || !form.email)) {
            errorMessage = 'Nombre y correo son obligatorios.';
            return;
        }
        errorMessage = '';
        if (step < 3) step++;
    }

    function prevStep() {
        errorMessage = '';
        if (step > 1) step--;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        status = 'sending';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: PUBLIC_WEB3FORMS_ACCESS_KEY,
                    subject: `[Brief ByteShift] Nuevo Proyecto de ${form.name}`,
                    from_name: 'ByteShift Brief',
                    Nombre: form.name,
                    Email: form.email,
                    Empresa: form.company || 'No especificada',
                    Tipo_Proyecto: form.projectType,
                    Presupuesto_USD: form.budget,
                    Detalles: form.details
                })
            });

            const result = await response.json();
            if (!result.success) throw new Error(result.message);
            status = 'success';
        } catch (err) {
            status = 'error';
            errorMessage = 'Error al enviar el brief. Inténtalo nuevamente.';
        }
    }
</script>

<section id="contacto" class="relative border-t border-slate-800/80 bg-[#080c14] py-20 lg:py-28 overflow-hidden">
    <!-- Brillo de fondo -->
    <div class="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-full max-w-3xl h-96 bg-cyan-900/10 blur-[130px] pointer-events-none"></div>

    <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            
            <!-- Columna Izquierda: Información de Contacto -->
            <div class="space-y-6 lg:col-span-5 lg:sticky lg:top-32">
                <div class="inline-flex items-center gap-2 rounded-full border border-cyan-800/50 bg-cyan-950/60 px-3 py-1 font-mono text-xs text-cyan-400 shadow-[0_0_15px_rgba(8,145,178,0.15)]">
                    <span>05 // CONECTAR</span>
                </div>

                <h2 class="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 sm:text-4xl">
                    Inicia tu proyecto hoy.
                </h2>

                <p class="text-base leading-relaxed text-slate-400">
                    Completa el brief técnico para evaluar la viabilidad y arquitectura de tu idea. Si prefieres saltarte el formulario, escríbeme directamente al correo.
                </p>

                <div class="space-y-5 border-t border-slate-800/80 pt-8 mt-8">
                    <div class="flex items-center gap-4 font-mono text-sm text-slate-300 group">
                        <div class="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-cyan-400 transition-colors group-hover:border-cyan-800 group-hover:bg-cyan-950/50">
                            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <a href="mailto:vntho.spa@gmail.com" class="transition-colors hover:text-cyan-400">
                            vntho.spa@gmail.com
                        </a>
                    </div>
                    
                    <div class="flex items-center gap-4 font-mono text-sm text-slate-300 group">
                        <div class="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 transition-colors group-hover:border-emerald-800/50 group-hover:bg-emerald-950/30">
                            <span class="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                        </div>
                        <span>Disponibilidad para nuevos desarrollos</span>
                    </div>
                </div>
            </div>

            <!-- Columna Derecha: Formulario Brief (Multistep) -->
            <div class="lg:col-span-7">
                <div class="mb-6 flex items-center justify-between">
                    <span class="text-xs font-mono text-cyan-400 tracking-wider">PASO {step} DE 3</span>
                    <div class="w-2/3 bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
                        <div class="bg-cyan-500 h-full transition-all duration-500 ease-out" style="width: {(step / 3) * 100}%"></div>
                    </div>
                </div>

                <form onsubmit={handleSubmit} class="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm min-h-[420px] flex flex-col justify-between">
                    
                    {#if status === 'success'}
                        <div class="text-center py-10 my-auto" in:slide>
                            <div class="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-2">¡Requerimiento Recibido!</h3>
                            <p class="text-slate-400">Analizaré los detalles técnicos y te contactaré a la brevedad.</p>
                        </div>
                    {:else}
                        
                        <div class="flex-grow">
                            <!-- Paso 1 -->
                            {#if step === 1}
                                <div in:slide={{ duration: 300 }}>
                                    <h3 class="text-xl font-bold text-white mb-6">Información Básica</h3>
                                    <div class="space-y-5">
                                        <div>
                                            <label class="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Nombre completo</label>
                                            <input type="text" bind:value={form.name} required placeholder="Ej. Juan Pérez" class="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"/>
                                        </div>
                                        <div>
                                            <label class="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Correo Electrónico</label>
                                            <input type="email" bind:value={form.email} required placeholder="correo@ejemplo.com" class="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"/>
                                        </div>
                                        <div>
                                            <label class="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Empresa <span class="text-slate-600">(Opcional)</span></label>
                                            <input type="text" bind:value={form.company} class="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3.5 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"/>
                                        </div>
                                    </div>
                                </div>
                            {/if}

                            <!-- Paso 2 -->
                            {#if step === 2}
                                <div in:slide={{ duration: 300 }}>
                                    <h3 class="text-xl font-bold text-white mb-6">Alcance del Proyecto</h3>
                                    <div class="space-y-6">
                                        <div>
                                            <label class="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Tipo de Desarrollo</label>
                                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {#each [{v: 'web', l: 'Plataforma Web'}, {v: 'mobile', l: 'App Móvil'}, {v: 'api', l: 'Backend / API'}, {v: 'consulting', l: 'Soporte TI'}] as type}
                                                    <label class="flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all duration-200 {form.projectType === type.v ? 'border-cyan-500 bg-cyan-950/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]' : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'}">
                                                        <input type="radio" name="ptype" value={type.v} bind:group={form.projectType} class="hidden"/>
                                                        <div class="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center {form.projectType === type.v ? 'border-cyan-400' : ''}">
                                                            {#if form.projectType === type.v}
                                                                <div class="w-2 h-2 rounded-full bg-cyan-400"></div>
                                                            {/if}
                                                        </div>
                                                        <span class="text-slate-200 text-sm font-medium">{type.l}</span>
                                                    </label>
                                                {/each}
                                            </div>
                                        </div>
                                        <div>
                                            <label class="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Presupuesto Estimado (USD)</label>
                                            <select bind:value={form.budget} class="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-4 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none appearance-none transition-all">
                                                <option value="<1000">Menos de $1,000</option>
                                                <option value="1000-3000">$1,000 - $3,000</option>
                                                <option value="3000-10000">$3,000 - $10,000</option>
                                                <option value=">10000">Más de $10,000</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            {/if}

                            <!-- Paso 3 -->
                            {#if step === 3}
                                <div in:slide={{ duration: 300 }}>
                                    <h3 class="text-xl font-bold text-white mb-6">Detalles Técnicos</h3>
                                    <div>
                                        <label class="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Describe las funcionalidades clave</label>
                                        <textarea bind:value={form.details} required rows="6" placeholder="Ej: Necesito registro con Google, panel de administración para gestionar usuarios, integración con Stripe..." class="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none resize-none transition-all"></textarea>
                                    </div>
                                </div>
                            {/if}
                        </div>

                        <!-- Controles de Navegación -->
                        <div class="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between">
                            {#if step > 1}
                                <button type="button" onclick={prevStep} class="px-5 py-2.5 rounded-xl text-slate-400 hover:text-white transition-colors font-medium flex items-center gap-2">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                                    Atrás
                                </button>
                            {:else}
                                <div></div>
                            {/if}
                            
                            {#if step < 3}
                                <button type="button" onclick={nextStep} class="px-8 py-2.5 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors font-medium flex items-center gap-2">
                                    Siguiente
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                                </button>
                            {:else}
                                <button type="submit" disabled={status === 'sending'} class="px-8 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:brightness-110 transition-all font-semibold disabled:opacity-50 shadow-lg shadow-cyan-500/25 active:scale-[0.98] flex items-center gap-2">
                                    {status === 'sending' ? 'Procesando...' : 'Enviar Requerimiento'}
                                    {#if status !== 'sending'}
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                                    {/if}
                                </button>
                            {/if}
                        </div>
                        
                        {#if errorMessage}
                            <p class="mt-4 text-rose-400 text-sm text-center font-mono bg-rose-500/10 border border-rose-500/20 py-2 rounded-lg">{errorMessage}</p>
                        {/if}

                    {/if}
                </form>
            </div>
        </div>
    </div>
</section>