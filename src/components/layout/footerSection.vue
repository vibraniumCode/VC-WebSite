<script setup lang="ts">
const links = [
  { label: "Servicios", to: "/services" },
  { label: "Proyectos", to: "/projects" },
  { label: "Nosotros", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contacto", to: "/contact" },
];
const year = new Date().getFullYear();
</script>

<template>
  <footer class="relative overflow-hidden bg-[#20292E] px-5 py-12 text-[#F6F7F4] sm:px-8 md:py-16">
    <svg aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full opacity-35" viewBox="0 0 1440 360" fill="none" preserveAspectRatio="none">
      <path d="M-40 72h200l36 36h188m144 0h172l48-48h210m112 0h160l42 42h208M-40 292h260l54-54h202m180 0h180l56 56h236" stroke="#36434A" stroke-width="2" />
      <circle cx="196" cy="108" r="5" fill="#C7F000"/><circle cx="530" cy="108" r="5" fill="#63C7E8"/><circle cx="958" cy="60" r="5" fill="#A477FF"/><circle cx="1072" cy="294" r="5" fill="#C7F000"/>
    </svg>
    <div class="relative mx-auto max-w-7xl">
      <div class="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.2fr_.8fr_1fr] md:items-start">
        <div>
          <RouterLink to="/" class="inline-flex rounded-lg focus-visible:outline-offset-4" aria-label="VibraniumCode, inicio">
            <img src="/brand/vibraniumcode-nodo-blanco.png" alt="VibraniumCode" class="h-auto w-56 max-w-full object-contain" loading="lazy" />
          </RouterLink>
          <p class="mt-4 max-w-sm text-base leading-relaxed text-[#F6F7F4]/65">Desarrollo y automatización para negocios. Buenos Aires, Argentina.</p>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <p class="mb-4 text-sm font-semibold uppercase tracking-[.14em] text-[#63C7E8]">Explorar</p>
          <ul class="grid grid-cols-2 gap-x-5 gap-y-3">
            <li v-for="link in links" :key="link.to"><RouterLink :to="link.to" class="rounded text-base text-[#F6F7F4]/75 underline-offset-4 transition hover:text-[#C7F000] hover:underline">{{ link.label }}</RouterLink></li>
          </ul>
        </nav>

        <div>
          <p class="mb-4 text-sm font-semibold uppercase tracking-[.14em] text-[#63C7E8]">Contacto</p>
          <a href="mailto:vibraniumcode@gmail.com" class="block w-fit rounded text-base text-[#F6F7F4]/80 underline-offset-4 transition hover:text-[#C7F000] hover:underline">vibraniumcode@gmail.com</a>
          <a href="https://wa.me/5491154251100" target="_blank" rel="noopener noreferrer" class="mt-3 block w-fit rounded text-base text-[#F6F7F4]/80 underline-offset-4 transition hover:text-[#C7F000] hover:underline">WhatsApp · +54 11 5425 1100</a>
          <div class="mt-5 flex gap-5">
            <a href="https://www.instagram.com/vibraniumcode/" target="_blank" rel="noopener noreferrer" class="rounded text-sm font-semibold text-[#F6F7F4]/65 underline-offset-4 hover:text-[#C7F000] hover:underline">Instagram</a>
            <a href="https://www.linkedin.com/in/marcos-antonio-lopez-561a69221/" target="_blank" rel="noopener noreferrer" class="rounded text-sm font-semibold text-[#F6F7F4]/65 underline-offset-4 hover:text-[#C7F000] hover:underline">LinkedIn</a>
            <a href="https://github.com/vibraniumCode" target="_blank" rel="noopener noreferrer" class="rounded text-sm font-semibold text-[#F6F7F4]/65 underline-offset-4 hover:text-[#C7F000] hover:underline">GitHub</a>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-3 pt-6 text-sm text-[#F6F7F4]/55 sm:flex-row sm:items-center sm:justify-between">
        <span>© {{ year }} VibraniumCode. Todos los derechos reservados.</span>
        <span class="flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-[#C7F000]" aria-hidden="true" />Tecnología conectada con propósito.</span>
      </div>
    </div>
  </footer>
</template>
