<script>
    const communityRoles = [
        {
            title: "Staff de ULSubs",
            category: "Comunidad & Fansub",
            description: "Miembro del equipo especializado en la adaptación y distribución de medios. Trabajo enfocado en subtitulaje técnico, sincronización y estilizado avanzado mediante herramientas como Aegisub y VSFilterMod.",
            tags: ["Aegisub", "VSFilterMod", "Media Subtitling"]
        },
        {
            title: "Especialista en Comunidad Tokusatsu",
            category: "Preservación de Medios",
            description: "Participación activa en comunidades centradas en franquicias como Super Sentai y Kamen Rider. Manejo de herramientas de extracción, muxing y gestión de DRM como yt-dlp y pywidevine.",
            tags: ["Tokusatsu", "Muxing", "yt-dlp", "pywidevine"]
        },
        {
            title: "Proyecto TokuSato",
            category: "Desarrollo Independiente",
            description: "Construcción y optimización de una aplicación móvil de streaming de video. Desarrollo de la interfaz en React Native, manejo de estado global con Zustand e integración de backend mediante Supabase.",
            tags: ["React Native", "Zustand", "Supabase", "Video Streaming"]
        }
    ];
</script>

<section id="comunidad" class="bg-[#080c14] py-20 lg:py-28 relative border-t border-slate-800/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="mb-16">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-4">
                <span>07 // PROYECTOS PARALELOS</span>
            </div>
            <h2 class="text-3xl font-extrabold text-white sm:text-4xl">Comunidad y Proyectos</h2>
            <p class="mt-4 text-slate-400 max-w-2xl text-base leading-relaxed">
                Más allá del desarrollo corporativo, dedico tiempo a proyectos independientes, preservación de medios y desarrollo de herramientas para comunidades especializadas.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each communityRoles as role}
                <div class="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-colors">
                    <span class="text-xs font-mono text-cyan-400 uppercase tracking-wider">{role.category}</span>
                    <h3 class="text-xl font-bold text-white mt-2 mb-3">{role.title}</h3>
                    <p class="text-sm text-slate-400 leading-relaxed mb-6">{role.description}</p>
                    
                    <div class="flex flex-wrap gap-2">
                        {#each role.tags as tag}
                            <span class="px-2 py-1 rounded bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                                {tag}
                            </span>
                        {/each}
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>