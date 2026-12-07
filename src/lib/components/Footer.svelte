<script>
	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-slate-800/80 bg-[#05080e] py-12">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col items-center justify-between gap-6 md:flex-row">
			<!-- Brand -->
			<div class="flex items-center gap-3">
				<div
					class="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 font-mono text-sm font-bold text-slate-950"
				>
					&gt;_
				</div>
				<span class="text-lg font-bold tracking-tight text-white">
					ByteShift<span class="text-cyan-500">.</span> Foundry
				</span>
			</div>

			<!-- Links de navegación rápida -->
			<div
				class="flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-slate-400"
			>
				<a href="/#servicios" class="transition-colors hover:text-cyan-400">Servicios</a>
				<a href="/#stack" class="transition-colors hover:text-cyan-400">Tecnologías</a>
				<a href="/#proyectos" class="transition-colors hover:text-cyan-400">Proyecto</a>
				<a href="/#proceso" class="transition-colors hover:text-cyan-400">Proceso</a>
				<a href="/#contacto" class="transition-colors hover:text-cyan-400">Contacto</a>
				<a href="/privacidad" class="transition-colors hover:text-cyan-400">Privacidad</a>
				<a href="/terminos" class="transition-colors hover:text-cyan-400">Términos</a>
			</div>

			<!-- Copyright Dinámico -->
			<div class="text-center font-mono text-xs text-slate-400 md:text-right">
				© {currentYear} ByteShift Foundry. Todos los derechos reservados.
			</div>
		</div>
	</div>
</footer>
