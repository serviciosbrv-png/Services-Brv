<script>
  const steps = [
    {
      number: '01',
      title: 'Análisis & Arquitectura',
      phase: 'Descubrimiento',
      description: 'Definición de requerimientos técnicos, modelado de bases de datos, selección del stack y wireframes de interfaces de usuario.',
      deliverables: ['Especificación Técnica', 'Modelo de Datos', 'Wireframes / Roadmap']
    },
    {
      number: '02',
      title: 'Desarrollo Modular',
      phase: 'Construcción',
      description: 'Implementación de frontend y backend en sprints continuos. Código limpio, tipado estricto, endpoints REST y estado centralizado.',
      deliverables: ['Código Versionado en Git', 'Integración de APIs', 'Prototipo Funcional']
    },
    {
      number: '03',
      title: 'Testing & Optimización',
      phase: 'Control de Calidad',
      description: 'Pruebas de rendimiento, validación de seguridad, corrección de bugs, optimización de queries y pruebas multiplataforma.',
      deliverables: ['QA Cross-Device', 'Optimización de Carga', 'Auditoría de Seguridad']
    },
    {
      number: '04',
      title: 'Despliegue & Mantenimiento',
      phase: 'Producción',
      description: 'Configuración en entornos cloud, protección mediante CDN/Cloudflare, monitoreo de métricas y soporte continuo.',
      deliverables: ['Deploy en Producción', 'DNS / SSL Cloudflare', 'Soporte Post-Lanzamiento']
    }
  ];
</script>

<section id="proceso" class="relative py-20 lg:py-28 bg-[#0b0f17] border-t border-slate-800/80">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    <!-- Encabezado de Sección -->
    <div class="max-w-3xl mb-16">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-4">
        <span>04 // METODOLOGÍA</span>
      </div>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        Proceso de ingeniería estructurado, transparente y ágil.
      </h2>
      <p class="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
        Cada fase está orientada a reducir la deuda técnica, asegurar tiempos de entrega claros y maximizar la calidad del software entregado.
      </p>
    </div>

    <!-- Grilla del Flujo de Trabajo -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
      {#each steps as step, i}
        <div class="relative rounded-2xl bg-slate-900/50 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 hover:bg-slate-900/80 transition-all group">
          
          <div>
            <!-- Encabezado de la Tarjeta -->
            <div class="flex items-center justify-between mb-4">
              <span class="font-mono text-2xl font-extrabold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                {step.number}
              </span>
              <span class="text-[11px] font-mono text-slate-400 uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 border border-slate-700/50">
                {step.phase}
              </span>
            </div>

            <!-- Título y Descripción -->
            <h3 class="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
              {step.title}
            </h3>
            <p class="text-xs text-slate-400 leading-relaxed mb-6">
              {step.description}
            </p>
          </div>

          <!-- Entregables / Checklist -->
          <div class="pt-4 border-t border-slate-800/80 space-y-2">
            <span class="text-[10px] font-mono uppercase tracking-widest text-slate-400">Entregables:</span>
            <ul class="space-y-1.5">
              {#each step.deliverables as deliverable}
                <li class="flex items-center text-xs text-slate-300 font-mono gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                  <span>{deliverable}</span>
                </li>
              {/each}
            </ul>
          </div>

        </div>
      {/each}
    </div>

  </div>
</section>