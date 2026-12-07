<script>
	import { instagramUrl } from '$lib/contacts';

	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-slate-800/80 bg-[#05080e] py-12">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col items-center justify-between gap-6 md:flex-row">
			<!-- Brand -->
			<div class="flex items-center gap-3">
				<div
					class="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500 font-mono text-sm font-bold text-slate-950"
				>
					BRV
				</div>
				<span class="text-lg font-bold tracking-tight text-white"> BRV Services </span>
			</div>

			<!-- Links de navegación rápida -->
			<div
				class="flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-slate-400"
			>
				<a href="/#servicios" class="transition-colors hover:text-violet-400">Servicios</a>
				<a href="/#proceso" class="transition-colors hover:text-violet-400">Cómo funciona</a>
				<a href="/#contacto" class="transition-colors hover:text-violet-400">Contacto</a>
				<a href={instagramUrl} class="transition-colors hover:text-violet-300">Instagram</a>
				<a href="/privacidad" class="transition-colors hover:text-violet-400">Privacidad</a>
				<a href="/terminos" class="transition-colors hover:text-violet-400">Términos</a>
			</div>

			<!-- Copyright Dinámico -->
			<div class="text-center font-mono text-xs text-slate-400 md:text-right">
				© {currentYear} BRV Services. Todos los derechos reservados.
			</div>
		</div>
	</div>
</footer>
