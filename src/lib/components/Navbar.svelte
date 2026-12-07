<script>
	// Estado con Runes (Svelte 5)
	let isMenuOpen = $state(false);

	const navLinks = [
		{ name: 'Servicios', href: '/#servicios' },
		{ name: 'Tecnologías', href: '/#stack' },
		{ name: 'Proyecto', href: '/#proyectos' },
		{ name: 'Proceso', href: '/#proceso' }
	];

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	function closeMenu() {
		isMenuOpen = false;
	}
</script>

<header
	class="fixed top-0 right-0 left-0 z-50 border-b border-slate-800/80 bg-[#0b0f17]/80 backdrop-blur-md transition-all duration-300"
>
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-20 items-center justify-between">
			<!-- Brand Logo -->
			<a
				href="/"
				class="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
			>
				<div
					class="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500 font-mono text-lg font-bold text-slate-950 transition-colors group-hover:bg-cyan-400"
				>
					&gt;_
				</div>
				<div class="flex flex-col">
					<span
						class="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-400"
					>
						ByteShift<span class="text-cyan-500">.</span>
					</span>
					<span class="-mt-1 font-mono text-[10px] tracking-widest text-slate-400 uppercase">
						Foundry
					</span>
				</div>
			</a>

			<!-- Desktop Navigation -->
			<nav class="hidden items-center gap-8 md:flex">
				{#each navLinks as link}
					<a
						href={link.href}
						class="py-1 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
					>
						{link.name}
					</a>
				{/each}
			</nav>

			<!-- Desktop CTA Action -->
			<div class="hidden items-center md:flex">
				<a
					href="/#contacto"
					class="relative inline-flex items-center justify-center rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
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
					class="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-white focus:outline-none"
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
		<div
			class="space-y-3 border-b border-slate-800 bg-[#0b0f17]/95 px-4 pt-3 pb-6 backdrop-blur-xl md:hidden"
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
				<a
					href="/#contacto"
					onclick={closeMenu}
					class="flex w-full items-center justify-center rounded-lg bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
				>
					Iniciar Proyecto
				</a>
			</div>
		</div>
	{/if}
</header>
