<script>
  const clients = [
    { name: 'Luminos Sync', industry: 'Gestión Móvil', abbr: 'LMS' }
  ];
</script>

<section id="clientes" class="relative py-20 lg:py-28 bg-[#0b0f17] overflow-hidden">
  <!-- Brillo ambiental de fondo -->
  <div class="absolute inset-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-cyan-900/10 blur-[120px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    <!-- Encabezado de la Sección -->
    <div class="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-6 shadow-[0_0_15px_rgba(8,145,178,0.15)]">
        <span>04 // CONFIANZA</span>
      </div>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
        Equipos que escalan con nosotros
      </h2>
    </div>

    <!-- Grilla de Clientes (Estilo Bento/Cards Premium) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {#each clients as client}
        <div class="group relative flex flex-col items-center justify-center p-8 sm:p-10 rounded-2xl bg-slate-900/30 border border-slate-800/80 hover:bg-slate-900/80 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all duration-500 overflow-hidden">
          
          <!-- Efecto de iluminación interior en hover -->
          <div class="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

          <!-- Monograma / Avatar (Alternativa estética si no hay logos) -->
          <div class="w-16 h-16 mb-6 rounded-full bg-slate-800/50 border border-slate-700/50 flex items-center justify-center group-hover:bg-cyan-950/50 group-hover:border-cyan-500/50 group-hover:scale-110 transition-all duration-500 relative z-10">
            <span class="text-xl font-black text-slate-400 group-hover:text-cyan-400 tracking-tighter transition-colors">
              {client.abbr}
            </span>
          </div>

          <!-- Nombre del Cliente -->
          <span class="text-xl font-bold text-slate-300 group-hover:text-white transition-colors text-center tracking-wide mb-2 relative z-10">
            {client.name}
          </span>
          
          <!-- Industria / Categoría -->
          <span class="text-xs font-mono text-slate-500 group-hover:text-cyan-400/80 transition-colors uppercase tracking-widest text-center relative z-10">
            {client.industry}
          </span>
          
        </div>
      {/each}
    </div>

  </div>
</section>