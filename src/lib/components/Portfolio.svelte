<script lang="ts">
	import { websiteDemos } from '$lib/portfolio';
</script>

<section id="portafolio" class="bg-[#0d0814] py-16 sm:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<h2 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
			Sitios web para tu negocio
		</h2>
		<p class="mt-3 max-w-2xl leading-relaxed text-zinc-300">
			Explora demos con negocios ficticios y mira cómo se puede presentar tu carta, tus horarios y
			tu atención al público.
		</p>
		<div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
			{#each websiteDemos as demo (demo.slug)}
				<article class="brv-card overflow-hidden rounded-2xl">
					<div class="demo-preview {demo.theme}" aria-hidden="true">
						<div class="preview-content">
							<span>{demo.name}</span>
							<p>{demo.headline}</p>
						</div>
					</div>
					<div class="p-5 sm:p-6">
						<h3 class="text-xl font-bold text-white">{demo.type}</h3>
						<p class="mt-2 text-sm text-zinc-300">{demo.features}</p>
						<a
							href={'/demos/' + demo.slug}
							aria-label={`Ver demo: ${demo.type}`}
							class="mt-4 inline-flex min-h-11 items-center rounded-lg border border-violet-300/45 px-4 text-sm font-semibold text-violet-100 hover:bg-violet-900 focus-visible:outline-2 focus-visible:outline-violet-300"
							>Ver demo</a
						>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.demo-preview {
		min-height: 12rem;
		display: flex;
		align-items: center;
		padding: 2rem clamp(1rem, 6vw, 3rem);
	}
	.preview-content {
		position: relative;
		max-width: 18rem;
	}
	.preview-content span {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}
	.preview-content p {
		margin-top: 0.55rem;
		font-size: clamp(1.8rem, 5vw, 3rem);
		font-weight: 800;
		line-height: 1.04;
	}
	.coffee {
		background: radial-gradient(circle at 90% 30%, #d9bd8c 0 18%, transparent 19%), #f2e6d2;
		color: #372917;
		font-family: Georgia, serif;
	}
	.food {
		background:
			repeating-linear-gradient(
				135deg,
				transparent 0 20px,
				#431e11 21px 23px,
				transparent 24px 42px
			),
			#25140e;
		color: #ffd469;
	}
	.delivery {
		background: radial-gradient(ellipse at 95% 20%, #9f402c 0, transparent 55%), #54261e;
		color: #ffefdc;
	}
</style>
