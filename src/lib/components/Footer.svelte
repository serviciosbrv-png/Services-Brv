<script>
  const currentYear = new Date().getFullYear();
</script>

<footer class="bg-[#05080e] border-t border-slate-800/80 py-12">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row items-center justify-between gap-6">
      
      <!-- Brand -->
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-mono font-bold text-white text-sm">
          &gt;_
        </div>
        <span class="font-bold text-lg tracking-tight text-white">
          ByteShift<span class="text-cyan-500">.</span> Foundry
        </span>
      </div>

      <!-- Links de navegación rápida -->
      <div class="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-400">
        <a href="#servicios" class="hover:text-cyan-400 transition-colors">Servicios</a>
        <a href="#stack" class="hover:text-cyan-400 transition-colors">Stack</a>
        <a href="#proyectos" class="hover:text-cyan-400 transition-colors">Proyectos</a>
        <a href="#proceso" class="hover:text-cyan-400 transition-colors">Proceso</a>
        <a href="#contacto" class="hover:text-cyan-400 transition-colors">Contacto</a>
      </div>

      <!-- Copyright Dinámico -->
      <div class="text-xs font-mono text-slate-400 text-center md:text-right">
        © {currentYear} ByteShift Foundry. Todos los derechos reservados.
      </div>

    </div>
  </div>
</footer>