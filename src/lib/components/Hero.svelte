<script>
  // Puedes alternar o personalizar las líneas del snippet de código
  const codeSnippet = [
    { type: 'comment', text: '// byte-shift-foundry.config.ts' },
    { type: 'keyword', text: 'export const' },
    { type: 'variable', text: ' studio' },
    { type: 'operator', text: ' = {' },
    { type: 'property', text: '  name' },
    { type: 'operator', text: ': ' },
    { type: 'string', text: "'ByteShift Foundry'" },
    { type: 'operator', text: ',' },
    { type: 'property', text: '  coreServices' },
    { type: 'operator', text: ': [' },
    { type: 'string', text: "'Mobile Apps'" },
    { type: 'operator', text: ', ' },
    { type: 'string', text: "'Fullstack Web'" },
    { type: 'operator', text: ', ' },
    { type: 'string', text: "'Cloud & APIs'" },
    { type: 'operator', text: '],' },
    { type: 'property', text: '  status' },
    { type: 'operator', text: ': ' },
    { type: 'string', text: "'Ready to deploy'" },
    { type: 'operator', text: '  architecture' },
    { type: 'operator', text: ': ' },
    { type: 'string', text: "'Scalable & High Performance'" },
    { type: 'operator', text: '};' }
  ];
</script>

<section id="hero" class="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden py-16 lg:py-24">
  <!-- Efectos de fondo / Glow Gradients -->
  <div class="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>
  <div class="absolute top-1/2 -right-40 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
  
  <!-- Patrón de cuadrícula tenue -->
  <div class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
      
      <!-- Columna Izquierda: Mensaje y CTA -->
      <div class="lg:col-span-7 text-center lg:text-left space-y-6">
        
        <!-- Badge de disponibilidad -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/60 shadow-inner">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span class="text-xs font-mono font-medium text-slate-300">Disponible para nuevos proyectos</span>
        </div>

        <!-- Titular Principal -->
        <h1 class="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Construimos soluciones digitales <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">robustas y escalables</span>.
        </h1>

        <!-- Subtítulo -->
        <p class="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
          Ingeniería de software integral: desarrollo de aplicaciones móviles fluidas, arquitecturas web fullstack modernas y servicios backend preparados para crecer.
        </p>

        <!-- Botones de Acción -->
        <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
          <a
            href="#contacto"
            class="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 active:scale-95 transition-all"
          >
            Iniciar Proyecto
            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
            </svg>
          </a>
          <a
            href="#proyectos"
            class="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700/80 rounded-xl transition-all"
          >
            Explorar Portafolio
          </a>
        </div>

        <!-- Métricas / Indicadores rápidos -->
        <div class="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-center lg:text-left">
          <div>
            <div class="text-2xl sm:text-3xl font-bold font-mono text-cyan-400">100%</div>
            <div class="text-xs font-medium text-slate-400 mt-0.5">Código a Medida</div>
          </div>
          <div>
            <div class="text-2xl sm:text-3xl font-bold font-mono text-cyan-400">Cross-Platform</div>
            <div class="text-xs font-medium text-slate-400 mt-0.5">Web & Mobile</div>
          </div>
          <div>
            <div class="text-2xl sm:text-3xl font-bold font-mono text-cyan-400">End-to-End</div>
            <div class="text-xs font-medium text-slate-400 mt-0.5">Fullstack Ready</div>
          </div>
        </div>

      </div>

      <!-- Columna Derecha: Simulación de Editor / Terminal -->
      <div class="lg:col-span-5 relative">
        <div class="relative rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl overflow-hidden font-mono text-xs sm:text-sm">
          
          <!-- Barra superior del editor -->
          <div class="flex items-center justify-between px-4 py-3 bg-slate-950/70 border-b border-slate-800/80">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-rose-500/80"></div>
              <div class="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div class="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <span class="text-slate-400 text-xs tracking-wide">foundry-core.ts</span>
            <div class="w-12"></div>
          </div>

          <!-- Contenido del Código -->
          <div class="p-6 space-y-1.5 leading-relaxed text-slate-300 overflow-x-auto">
            <p class="text-slate-500">// Arquitectura del sistema</p>
            <p>
              <span class="text-cyan-400">const</span> <span class="text-yellow-300">stack</span> = &#123;
            </p>
            <p class="pl-4">
              <span class="text-slate-400">mobile:</span> [<span class="text-emerald-400">'Flutter'</span>, <span class="text-emerald-400">'React Native'</span>],
            </p>
            <p class="pl-4">
              <span class="text-slate-400">web:</span> [<span class="text-emerald-400">'Svelte'</span>, <span class="text-emerald-400">'Next.js'</span>, <span class="text-emerald-400">'Vue'</span>],
            </p>
            <p class="pl-4">
              <span class="text-slate-400">backend:</span> [<span class="text-emerald-400">'Python'</span>, <span class="text-emerald-400">'PHP/Laravel'</span>, <span class="text-emerald-400">'Node'</span>],
            </p>
            <p class="pl-4">
              <span class="text-slate-400">databases:</span> [<span class="text-emerald-400">'SQL'</span>, <span class="text-emerald-400">'Supabase'</span>, <span class="text-emerald-400">'Firebase'</span>]
            </p>
            <p>&#125;;</p>
            <br />
            <p class="text-slate-500">// Ejecución</p>
            <p>
              <span class="text-cyan-400">async function</span> <span class="text-blue-400">deployProject</span>() &#123;
            </p>
            <p class="pl-4">
              <span class="text-cyan-400">await</span> foundry.<span class="text-blue-400">buildRobustSolution</span>(&#123;
            </p>
            <p class="pl-8">
              cleanCode: <span class="text-amber-400">true</span>,
            </p>
            <p class="pl-8">
              highPerformance: <span class="text-amber-400">true</span>
            </p>
            <p class="pl-4">&#125;);</p>
            <p class="pl-4">
              <span class="text-emerald-400">return</span> <span class="text-emerald-300">'Production Ready 🚀'</span>;
            </p>
            <p>&#125;</p>
          </div>

          <!-- Barra de estado inferior -->
          <div class="px-4 py-2 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
            <span class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-cyan-400"></span> UTF-8
            </span>
            <span>ByteShift Engine v1.0</span>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>