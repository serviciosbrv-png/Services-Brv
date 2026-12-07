<script lang="ts">
	import { invalidate } from '$app/navigation';
	import { whatsappUrl } from '$lib/contacts';

	let { name, prompt = '' }: { name: string; prompt?: string } = $props();

	const message = $derived(
		`Hola, BRV Services. Quisiera cotizar: ${name}.` + (prompt ? '\n\n' + prompt : '')
	);

	function trackQuote() {
		void fetch('/api/cotizaciones', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name }),
			keepalive: true
		})
			.then((response) => {
				if (response.ok) return invalidate('brv:quote-ranking');
			})
			.catch(() => {});
	}
</script>

<a
	href={whatsappUrl + '?text=' + encodeURIComponent(message)}
	onclick={trackQuote}
	target="_blank"
	rel="noopener noreferrer"
	aria-label={`Cotizar por WhatsApp: ${name}`}
	class="brv-button brv-button-secondary"
>
	Cotizar por WhatsApp
</a>
