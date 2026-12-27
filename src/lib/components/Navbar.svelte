<script>
	// Estado con Runes (Svelte 5)
	let isMenuOpen = $state(false);

	const navLinks = [
		{ name: 'Servicios', href: '/#servicios' },
		{ name: 'Pack Local', href: '/#pack-local' },
		{ name: 'Desarrollo', href: '/#desarrollo' },
		{ name: 'Portafolio', href: '/#portafolio' },
		{ name: 'Reseñas', href: '/#clientes' },
		{ name: 'Cómo funciona', href: '/#proceso' },
		{ name: 'Preguntas', href: '/#faq' }
	];

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	function closeMenu() {
		isMenuOpen = false;
	}
</script>

<header
	class="fixed top-0 right-0 left-0 z-50 border-b border-violet-300/15 bg-[#0d0814]/90 backdrop-blur-md transition-all duration-300"
>
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-20 items-center justify-between">
			<!-- Brand Logo -->
			<a
				href="/"
				class="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
			>
				<img
					src="/brv/logo.png"
					alt=""
					width="48"
					height="48"
					class="size-12 rounded-lg border border-violet-400/30 object-cover"
				/>
				<div class="flex flex-col">
					<span
						class="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-violet-400"
					>
						BRV
					</span>
					<span class="-mt-1 font-mono text-[10px] tracking-widest text-slate-400 uppercase">
						Services
					</span>
				</div>
			</a>

			<!-- Desktop Navigation -->
			<nav class="hidden items-center gap-5 lg:flex xl:gap-8">
				{#each navLinks as link}
					<a
						href={link.href}
						class="py-1 text-sm font-medium text-slate-300 transition-colors hover:text-violet-400"
					>
						{link.name}
					</a>
				{/each}
			</nav>

			<!-- Desktop CTA Action -->
			<div class="hidden items-center lg:flex">
				<a href="/#contacto" class="brv-button brv-button-primary"> Cotizar servicio </a>
			</div>

			<!-- Mobile Menu Button -->
			<div class="flex lg:hidden">
				<button
					onclick={toggleMenu}
					type="button"
					aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
					aria-expanded={isMenuOpen}
					class="grid size-11 place-items-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-400"
				>
					{#if !isMenuOpen}
						<!-- Hamburger Icon -->
						<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 6h16M4 12h16M4 18h16"
							/>
						</svg>
					{:else}
						<!-- Close Icon -->
						<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					{/if}
				</button>
			</div>
		</div>
	</div>

	<!-- Mobile Dropdown Menu -->
	{#if isMenuOpen}
		<nav
			aria-label="Navegación móvil"
			class="space-y-3 border-b border-slate-800 bg-[#0d0814]/95 px-4 pt-3 pb-6 backdrop-blur-xl lg:hidden"
		>
			{#each navLinks as link}
				<a
					href={link.href}
					onclick={closeMenu}
					class="block rounded-md px-3 py-2 text-base font-medium text-slate-300 transition-colors hover:bg-slate-800/50 hover:text-white"
				>
					{link.name}
				</a>
			{/each}
			<div class="pt-2">
				<a href="/#contacto" onclick={closeMenu} class="brv-button brv-button-primary">
					Cotizar servicio
				</a>
			</div>
		</nav>
	{/if}
</header>
