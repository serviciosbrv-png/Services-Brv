<script>
  import Navbar from '$lib/components/Navbar.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
  import TechStack from '$lib/components/TechStack.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Workflow from '$lib/components/Workflow.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>ByteShift Foundry</title>
  <meta name="description" content="Estudio de desarrollo de aplicaciones móviles, plataformas web Fullstack, APIs y soporte TI especializado." />
</svelte:head>

<div class="min-h-screen bg-[#0b0f17] text-slate-200">
  <Navbar />
  <main class="pt-20">
    <Hero />
    <Services />
    <TechStack />
    <Projects />
    <Workflow />
    <Contact />
  </main>
  <Footer />
</div>