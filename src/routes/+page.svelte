<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
  import TechStack from '$lib/components/TechStack.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Workflow from '$lib/components/Workflow.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Footer from '$lib/components/Footer.svelte';
	import Clients from '$lib/components/Clients.svelte';
	import Community from '$lib/components/Community.svelte';
	import FAQ from '$lib/components/FAQ.svelte';
</script>

<svelte:head>
  <!-- Metadatos Básicos -->
  <title>ByteShift Foundry</title>
  <meta name="description" content="Estudio de desarrollo de aplicaciones móviles, plataformas web Fullstack, APIs y soporte TI especializado para escalar tu negocio." />
  <meta name="keywords" content="desarrollo web, fullstack, desarrollo móvil, svelte, kotlin, supabase, soporte TI, APIs, diseño de software, ByteShift Foundry" />
  <meta name="author" content="ByteShift Foundry" />
  <meta name="theme-color" content="#080c14" />
  <meta name="robots" content="index, follow" />

  <!-- Open Graph / Facebook / LinkedIn -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://byteshiftfoundry.vercel.app/" />
  <meta property="og:title" content="ByteShift Foundry | Desarrollo de Software" />
  <meta property="og:description" content="Construimos plataformas web escalables, aplicaciones móviles nativas y arquitecturas backend robustas." />
  <meta property="og:image" content="https://byteshiftfoundry.vercel.app/og-image.png" />
  <meta property="og:site_name" content="ByteShift Foundry" />

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="https://byteshiftfoundry.vercel.app/" />
  <meta name="twitter:title" content="ByteShift Foundry | Arquitectura de Software" />
  <meta name="twitter:description" content="Expertos en desarrollo Fullstack, Móvil e Infraestructura Cloud. Hablemos de tu próximo proyecto." />
  <meta name="twitter:image" content="https://byteshiftfoundry.vercel.app/og-image.png" />

  <!-- Canonical URL para evitar penalizaciones por contenido duplicado -->
  <link rel="canonical" href="https://byteshiftfoundry.vercel.app/" />
</svelte:head>

<div class="min-h-screen bg-[#0b0f17] text-slate-200">
  <Navbar />
  <main class="pt-20">
    <Hero />
    <Services />
    <TechStack />
    <Projects />
    <Clients />
    <Workflow />
    <Contact />
        <FAQ />
  </main>
  <Footer />
</div>