<script>
  // Estado de categoría activa (Svelte 5 Runes)
  let activeCategory = $state('all');

  const categories = [
    { id: 'all', label: 'Todo el Stack' },
    { id: 'mobile', label: 'Móvil' },
    { id: 'web', label: 'Frontend / Web' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'database', label: 'Bases de Datos' },
    { id: 'tools', label: 'Herramientas & Cloud' }
  ];

  const technologies = [
    // Móvil
    { name: 'Flutter', category: 'mobile', level: 'Avanzado', desc: 'Apps multiplataforma nativas' },
    { name: 'React Native', category: 'mobile', level: 'Avanzado', desc: 'Ecosistema móvil JS/TS' },
    { name: 'Kotlin', category: 'mobile', level: 'Intermedio', desc: 'Desarrollo nativo Android' },
    { name: 'Android Studio', category: 'mobile', level: 'Avanzado', desc: 'SDK & Emuladores' },
    
    // Frontend / Web
    { name: 'Svelte / SvelteKit', category: 'web', level: 'Avanzado', desc: 'Compilador reactivo ultrarrápido' },
    { name: 'React / Next.js', category: 'web', level: 'Avanzado', desc: 'SSR, SSG y SPAs modernas' },
    { name: 'Vue.js', category: 'web', level: 'Intermedio', desc: 'Interfaces progresivas' },
    { name: 'Astro', category: 'web', level: 'Avanzado', desc: 'Sitios orientados a contenido y SEO' },
    { name: 'Tailwind CSS', category: 'web', level: 'Avanzado', desc: 'Diseño utilitario responsive' },

    // Backend
    { name: 'Python / Django', category: 'backend', level: 'Avanzado', desc: 'APIs robustas y scripts' },
    { name: 'PHP / Laravel', category: 'backend', level: 'Avanzado', desc: 'Arquitectura MVC y microservicios' },
    { name: 'JavaScript / Node.js', category: 'backend', level: 'Avanzado', desc: 'Servicios asíncronos y REST' },
    { name: 'REST APIs', category: 'backend', level: 'Avanzado', desc: 'Diseño e integración de endpoints' },

    // Bases de Datos
    { name: 'MariaDB / MySQL', category: 'database', level: 'Avanzado', desc: 'Modelado relacional y queries' },
    { name: 'Supabase', category: 'database', level: 'Avanzado', desc: 'PostgreSQL, Auth y Realtime' },
    { name: 'Firebase', category: 'database', level: 'Avanzado', desc: 'NoSQL Realtime & Cloud Functions' },
    { name: 'SQL Server / Oracle', category: 'database', level: 'Intermedio', desc: 'Sistemas empresariales' },

    // Herramientas
    { name: 'Git / GitHub', category: 'tools', level: 'Avanzado', desc: 'Control de versiones y workflows' },
    { name: 'Cloudflare', category: 'tools', level: 'Avanzado', desc: 'DNS, CDN, SSL y seguridad' },
    { name: 'Postman', category: 'tools', level: 'Avanzado', desc: 'Testing y documentación de APIs' }
  ];

  // Lista derivada reactiva
  let filteredTechs = $derived(
    activeCategory === 'all' 
      ? technologies 
      : technologies.filter(t => t.category === activeCategory)
  );
</script>

<section id="stack" class="relative py-20 lg:py-28 bg-[#0b0f17]">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    <!-- Encabezado de Sección -->
    <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
      <div>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-4">
          <span>02 // TECNOLOGÍAS</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Stack & Ecosistema de Desarrollo
        </h2>
        <p class="mt-3 text-slate-400 text-base max-w-2xl">
          Conjunto de herramientas y lenguajes probados en producción para garantizar rendimiento, escalabilidad y mantenibilidad.
        </p>
      </div>

      <!-- Filtros por Categoría -->
      <div class="flex flex-wrap gap-2">
        {#each categories as cat}
          <button
            onclick={() => activeCategory = cat.id}
            class="px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all {activeCategory === cat.id ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'}"
          >
            {cat.label}
          </button>
        {/each}
      </div>
    </div>

    <!-- Grilla de Tecnologías -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {#each filteredTechs as tech}
        <div class="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/90 transition-all group flex flex-col justify-between">
          <div class="flex items-start justify-between gap-2 mb-2">
            <span class="font-bold text-white text-base group-hover:text-cyan-400 transition-colors">
              {tech.name}
            </span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
              {tech.level}
            </span>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed font-normal">
            {tech.desc}
          </p>
        </div>
      {/each}
    </div>

  </div>
</section>