<script>
  const projects = [
    {
      title: 'Luminos Sync',
      category: 'Móvil & Gestión',
      badge: 'Kotlin & Supabase',
      description: 'Plataforma móvil para la gestión y sincronización inteligente de citas en tiempo real, control de agendas y notificaciones push automáticas.',
      stack: ['Kotlin', 'Android SDK', 'Supabase', 'PostgreSQL', 'REST APIs'],
      demoUrl: '#',
      playStoreUrl: 'https://play.google.com/store/apps', // Reemplaza con tu URL de Google Play
      repoUrl: null, // Sin repositorio público
      stats: 'Sincronización en Tiempo Real',
      featured: true
    }
  ];
</script>

<section id="proyectos" class="relative py-20 lg:py-28 bg-[#080c14] border-t border-slate-800/80">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    <!-- Encabezado de Sección -->
    <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
      <div class="max-w-2xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-4">
          <span>03 // PORTAFOLIO</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Proyectos Destacados y Casos de Estudio
        </h2>
        <p class="mt-3 text-slate-400 text-base leading-relaxed">
          Una muestra de plataformas web, aplicaciones móviles y soluciones de software diseñadas con foco en escalabilidad y experiencia de usuario.
        </p>
      </div>
    </div>

    <!-- Grilla de Proyectos -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {#each projects as project}
        <article class="relative flex flex-col justify-between rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden group shadow-xl hover:shadow-cyan-500/5">
          
          <!-- Encabezado de la Tarjeta / Mockup Preview -->
          <div class="p-6 sm:p-7">
            <!-- Badge superior -->
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider">
                {project.category}
              </span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700/60">
                {project.badge}
              </span>
            </div>

            <!-- Título -->
            <h3 class="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
              {project.title}
            </h3>

            <!-- Descripción -->
            <p class="text-sm text-slate-400 leading-relaxed mb-6">
              {project.description}
            </p>

            <!-- Métrica / Highlight -->
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/60 border border-slate-800/90 text-xs font-mono text-slate-300 mb-6">
              <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              <span>{project.stats}</span>
            </div>

            <!-- Stack Tags -->
            <div class="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/80">
              {#each project.stack as tech}
                <span class="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-800/50 text-slate-300 border border-slate-700/40">
                  {tech}
                </span>
              {/each}
            </div>
          </div>

          <!-- Acciones / Links Inferiores -->
          <div class="px-6 py-4 bg-slate-950/70 border-t border-slate-800/80 flex items-center justify-between gap-4">
            {#if project.playStoreUrl}
              <!-- Enlace a Google Play Store -->
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                aria-label="Descargar en Google Play Store"
              >
                <svg class="w-4 h-4 mr-1.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.91 1.91 0 0 1-.61-.954V2.768c.118-.363.33-.69.609-.954zm11.246 11.248l2.585 2.585-12.08 6.974 9.495-9.559zm0-2.124L5.36 1.379l12.08 6.974-2.585 2.585zm1.488 1.062l4.137 2.388c.78.45.78 1.187 0 1.638l-4.137 2.388-2.124-2.124 2.124-2.29z"/>
                </svg>
                <span>Play Store</span>
              </a>
            {:else if project.repoUrl}
              <!-- Enlace a Repositorio GitHub (fallback para otros proyectos) -->
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center text-xs font-mono text-slate-400 hover:text-white transition-colors"
                aria-label="Ver código en GitHub"
              >
                <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                <span>Código</span>
              </a>
            {/if}
          </div>

        </article>
      {/each}
    </div>

  </div>
</section>