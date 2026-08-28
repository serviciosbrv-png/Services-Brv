<script>
  // Estado con Runes (Svelte 5)
  let isMenuOpen = $state(false);

  const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Stack', href: '#stack' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Proceso', href: '#proceso' }
  ];

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }

  function closeMenu() {
    isMenuOpen = false;
  }
</script>

<header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0b0f17]/80 backdrop-blur-md border-b border-slate-800/80">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      
      <!-- Brand Logo -->
      <a href="#" class="flex items-center gap-3 group focus:outline-none">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-mono font-bold text-white text-lg shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
          &gt;_
        </div>
        <div class="flex flex-col">
          <span class="font-bold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
            ByteShift<span class="text-cyan-500">.</span>
          </span>
          <span class="text-[10px] font-mono tracking-widest uppercase text-slate-400 -mt-1">
            Foundry
          </span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        {#each navLinks as link}
          <a
            href={link.href}
            class="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors py-1"
          >
            {link.name}
          </a>
        {/each}
      </nav>

      <!-- Desktop CTA Action -->
      <div class="hidden md:flex items-center">
        <a
          href="#contacto"
          class="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white transition-all bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:brightness-110 active:scale-95 focus:outline-none"
        >
          Iniciar Proyecto
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <div class="flex md:hidden">
        <button
          onclick={toggleMenu}
          type="button"
          aria-label="Abrir menú"
          class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 focus:outline-none transition-colors"
        >
          {#if !isMenuOpen}
            <!-- Hamburger Icon -->
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          {:else}
            <!-- Close Icon -->
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          {/if}
        </button>
      </div>

    </div>
  </div>

  <!-- Mobile Dropdown Menu -->
  {#if isMenuOpen}
    <div class="md:hidden bg-[#0b0f17]/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl">
      {#each navLinks as link}
        <a
          href={link.href}
          onclick={closeMenu}
          class="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
        >
          {link.name}
        </a>
      {/each}
      <div class="pt-2">
        <a
          href="#contacto"
          onclick={closeMenu}
          class="w-full flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow-md hover:brightness-110 transition-all"
        >
          Iniciar Proyecto
        </a>
      </div>
    </div>
  {/if}
</header>