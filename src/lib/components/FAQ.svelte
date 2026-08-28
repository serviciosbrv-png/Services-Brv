<script>
    const faqs = [
        {
            icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
            question: "Tiempos de desarrollo",
            answer: "Una web corporativa toma de 2 a 4 semanas. Las aplicaciones móviles o plataformas fullstack requieren entre 1 y 3 meses de desarrollo activo."
        },
        {
            icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
            question: "Pagos y facturación",
            answer: "Trabajo por hitos. Emito boletas de honorarios mediante el SII para clientes en Chile, y utilizo plataformas de pago digital para el extranjero."
        },
        {
            icon: "M13 10V3L4 14h7v7l9-11h-7z",
            question: "Soporte y mantenimiento",
            answer: "Al finalizar el proyecto, ofrezco planes de soporte técnico mensual y gestión de infraestructura cloud para asegurar la estabilidad."
        }
    ];
</script>

<section id="faq" class="bg-[#0b0f17] py-20 lg:py-28 relative border-t border-slate-800/80 overflow-hidden">
    <!-- Brillo de fondo -->
    <div class="absolute top-0 left-1/4 w-full max-w-3xl h-64 bg-cyan-900/10 blur-[120px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <!-- Columna Izquierda: Título Sticky -->
            <div class="lg:col-span-4 lg:sticky lg:top-32">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-6">
                    <span>06 // FAQ</span>
                </div>
                
                <h2 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 sm:text-4xl tracking-tight mb-4">
                    Respuestas rápidas
                </h2>
                
                <p class="text-slate-400 text-sm leading-relaxed mb-8">
                    Todo lo que necesitas saber antes de arrancar. Si tienes un requerimiento técnico específico, hablemos directamente.
                </p>

                <a 
                    href="#contacto" 
                    class="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-mono text-sm"
                >
                    <span>Iniciar proyecto</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </a>
            </div>

            <!-- Columna Derecha: Cuadrícula de Tarjetas -->
            <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {#each faqs as faq}
                    <div class="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 hover:bg-slate-900/80 hover:border-cyan-500/30 transition-all duration-300 group">
                        
                        <div class="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mb-5 group-hover:bg-cyan-950/50 group-hover:border-cyan-800/50 transition-colors">
                            <svg class="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={faq.icon} />
                            </svg>
                        </div>
                        
                        <h3 class="text-white font-semibold text-lg mb-3">
                            {faq.question}
                        </h3>
                        
                        <p class="text-slate-400 text-sm leading-relaxed">
                            {faq.answer}
                        </p>
                        
                    </div>
                {/each}
            </div>

        </div>
    </div>
</section>