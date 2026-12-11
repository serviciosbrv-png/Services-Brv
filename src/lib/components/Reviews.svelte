<script lang="ts">
	import { whatsappUrl } from '$lib/contacts';
	import { clientReviewGroups } from '$lib/portfolio';

	const hasReviews = clientReviewGroups.some((group) => group.reviews.length > 0);
	let reviewLink = $state('');
	let errorMessage = $state('');

	function clearDraft() {
		reviewLink = '';
		errorMessage = '';
	}

	function prepareReview(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const group = clientReviewGroups.find(({ id }) => id === form.get('service'));
		const name = String(form.get('name') ?? '').trim();
		const rating = Number(form.get('rating'));
		const comment = String(form.get('comment') ?? '').trim();

		if (!group || !Number.isInteger(rating) || rating < 1 || rating > 5 || !comment) {
			errorMessage = 'Elige un servicio, una calificación y escribe tu comentario.';
			return;
		}

		const parts = [
			'Hola, BRV Services. Quiero compartir mi reseña.',
			`Servicio: ${group.title}`,
			`Calificación: ${rating}/5`
		];
		if (name) parts.push(`Nombre: ${name}`);
		parts.push(`Comentario: ${comment}`);
		reviewLink = whatsappUrl + '?text=' + encodeURIComponent(parts.join('\n'));
	}
</script>

<section id="clientes" class="border-y border-violet-300/15 bg-[#110b1c] py-14 sm:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<h2 class="text-2xl font-bold tracking-tight text-white sm:text-3xl">Reseñas de clientes</h2>
		{#if hasReviews}
			<div class="mt-6 grid gap-4 md:grid-cols-2">
				{#each clientReviewGroups as group (group.id)}
					<section aria-labelledby={group.id} class="brv-card rounded-2xl p-5 sm:p-6">
						<h3 id={group.id} class="text-lg font-bold text-white">{group.title}</h3>
						{#each group.reviews as client}
							<figure class="mt-4 border-t border-violet-300/15 pt-4">
								{#if client.rating}
									<p class="mb-2 text-sm font-semibold text-violet-200">
										Calificación: {client.rating} de 5
									</p>
								{/if}
								<blockquote class="leading-relaxed text-zinc-200">{client.comment}</blockquote>
								<figcaption class="mt-3 text-sm text-violet-200">
									{client.name}{#if client.business}
										· {client.business}{/if}
								</figcaption>
							</figure>
						{:else}
							<p class="mt-3 text-sm text-zinc-300">Aún no hay reseñas publicadas.</p>
						{/each}
					</section>
				{/each}
			</div>
		{:else}
			<p class="mt-3 max-w-2xl text-zinc-300">
				Estamos comenzando a publicar las opiniones de nuestros clientes. Si ya trabajaste con
				nosotros, cuéntanos cómo te fue.
			</p>
		{/if}

		<section aria-labelledby="dejar-resena" class="brv-card mt-8 rounded-2xl p-5 sm:p-6">
			<h3 id="dejar-resena" class="text-lg font-bold text-white">Deja tu reseña</h3>
			<p class="mt-2 text-sm text-zinc-300">
				Prepara tu opinión y envíala por WhatsApp. La revisaremos antes de publicarla.
			</p>
			<form class="mt-5 max-w-2xl space-y-4" onsubmit={prepareReview} oninput={clearDraft}>
				<div class="grid gap-4 sm:grid-cols-2">
					<label class="grid gap-2 text-sm font-medium text-zinc-100">
						<span id="reseña-servicio-label">Servicio</span>
						<select
							aria-labelledby="reseña-servicio-label"
							name="service"
							required
							class="w-full rounded-lg border-violet-300/25 bg-[#100b18] text-zinc-100"
						>
							<option value="">Elige un servicio</option>
							{#each clientReviewGroups as group (group.id)}
								<option value={group.id}>{group.title}</option>
							{/each}
						</select>
					</label>
					<label class="grid gap-2 text-sm font-medium text-zinc-100">
						<span id="reseña-calificacion-label">Calificación</span>
						<select
							aria-labelledby="reseña-calificacion-label"
							name="rating"
							required
							class="w-full rounded-lg border-violet-300/25 bg-[#100b18] text-zinc-100"
						>
							<option value="">Elige una calificación</option>
							{#each [5, 4, 3, 2, 1] as rating (rating)}
								<option value={rating}>{rating} de 5</option>
							{/each}
						</select>
					</label>
				</div>
				<label class="grid gap-2 text-sm font-medium text-zinc-100">
					Nombre (opcional)
					<input
						name="name"
						autocomplete="name"
						maxlength="80"
						class="w-full rounded-lg border-violet-300/25 bg-[#100b18] text-zinc-100"
					/>
				</label>
				<label class="grid gap-2 text-sm font-medium text-zinc-100">
					Comentario
					<textarea
						name="comment"
						required
						maxlength="600"
						rows="4"
						class="w-full rounded-lg border-violet-300/25 bg-[#100b18] text-zinc-100"></textarea>
				</label>
				<button
					type="submit"
					class="min-h-11 rounded-lg bg-violet-300 px-4 py-2 text-sm font-bold text-zinc-950 hover:bg-violet-200"
					>Preparar reseña</button
				>
				{#if errorMessage}
					<p role="alert" class="text-sm text-rose-300">{errorMessage}</p>
				{/if}
				{#if reviewLink}
					<p role="status" class="text-sm text-zinc-300">
						Tu reseña está lista. Puedes revisarla en WhatsApp antes de enviarla.
					</p>
					<a
						href={reviewLink}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-11 items-center rounded-lg border border-violet-300/45 px-4 py-2 text-sm font-semibold text-violet-100 hover:bg-violet-900"
						>Abrir reseña en WhatsApp</a
					>
				{/if}
			</form>
		</section>
	</div>
</section>
