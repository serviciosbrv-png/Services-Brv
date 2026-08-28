<script>
  const services = [
    {
      icon: 'mobile',
      title: 'Desarrollo Móvil',
      subtitle: 'iOS & Android',
      description: 'Aplicaciones móviles fluidas, reactivas y de alto rendimiento. Arquitectura limpia, consumo de APIs y sincronización en tiempo real.',
      tags: ['Flutter', 'React Native', 'Kotlin', 'Android Studio']
    },
    {
      icon: 'web',
      title: 'Desarrollo Web & Fullstack',
      subtitle: 'Frontend & Backend',
      description: 'Plataformas web a medida, dashboards administrativos y landing pages optimizadas para velocidad, SEO y conversión.',
      tags: ['Svelte', 'React', 'Next.js', 'Vue.js', 'Astro']
    },
    {
      icon: 'database',
      title: 'Backend & Bases de Datos',
      subtitle: 'APIs & Arquitectura',
      description: 'Diseño e implementación de REST APIs seguras, modelado relacional y no relacional, optimización de queries y lógica de negocio.',
      tags: ['Python', 'PHP / Laravel', 'SQL / MariaDB', 'Supabase', 'Firebase']
    },
    {
      icon: 'infrastructure',
      title: 'Infraestructura & Soporte TI',
      subtitle: 'Cloud & Continuidad',
      description: 'Configuración de entornos de producción, gestión de dominios con Cloudflare, despliegues continuos y soporte técnico especializado.',
      tags: ['Cloudflare', 'Git', 'Postman', 'Soporte TI']
    }
  ];
</script>

<section id="servicios" class="relative py-20 lg:py-28 bg-[#080c14] border-t border-slate-800/80">
  <!-- Efecto de luz ambiental -->
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-72 bg-cyan-500/5 blur-[120px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    <!-- Encabezado de Sección -->
    <div class="max-w-3xl mb-16">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-4">
        <span>01 // CAPACIDADES</span>
      </div>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        Servicios diseñados para construir productos digitales de alto impacto.
      </h2>
      <p class="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
        Soluciones integrales de software que combinan experiencia de usuario ágil, código mantenible y arquitecturas preparadas para escalar.
      </p>
    </div>

    <!-- Grilla de Tarjetas de Servicio -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {#each services as service}
        <div class="group relative rounded-2xl bg-slate-900/60 border border-slate-800 p-8 hover:border-cyan-500/50 hover:bg-slate-900/90 transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between">
          
          <!-- Gradiente de fondo en Hover -->
          <div class="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500 pointer-events-none"></div>

          <div>
            <!-- Icono y Subtítulo -->
            <div class="flex items-center justify-between mb-6">
              <div class="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400/50 group-hover:text-cyan-300 transition-colors">
                {#if service.icon === 'mobile'}
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                {:else if service.icon === 'web'}
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                {:else if service.icon === 'database'}
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                {:else}
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                {/if}
              </div>
              <span class="text-xs font-mono font-medium text-slate-400 tracking-wider uppercase">
                {service.subtitle}
              </span>
            </div>

            <!-- Título y Descripción -->
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
              {service.title}
            </h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
          </div>

          <!-- Tags de tecnologías -->
          <div class="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
            {#each service.tags as tag}
              <span class="px-2.5 py-1 text-xs font-mono rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/50">
                {tag}
              </span>
            {/each}
          </div>

        </div>
      {/each}
    </div>

  </div>
</section>