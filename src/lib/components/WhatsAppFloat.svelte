<script lang="ts">
	import { whatsappUrl } from '$lib/contacts';

	let { text = 'Hola BRV Services, quiero hacer una consulta.' }: { text?: string } = $props();
</script>

<a
	href="{whatsappUrl}?text={encodeURIComponent(text)}"
	target="_blank"
	rel="noopener noreferrer"
	aria-label="Escribir a BRV Services por WhatsApp"
	class="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/40 transition hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
>
	<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"
		><path
			fill="currentColor"
			d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"
		/></svg
	>
</a>
