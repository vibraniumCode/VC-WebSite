<script setup lang="ts">
import { useScrollReveal } from "@/composables/useScrollReveal";

useScrollReveal();

const groups = [
  {
    number: "01",
    category: "Interfaces",
    title: "Desarrollo web",
    description: "Tecnologías para construir sitios y aplicaciones que se adaptan a cada pantalla.",
    accent: "#C7F000",
    tools: ["Vue", "React", "Angular", "TypeScript", "JavaScript", "HTML", "CSS", "Sass", "Tailwind", "Bootstrap"],
  },
  {
    number: "02",
    category: "Lógica de producto",
    title: "Backend",
    description: "Servicios, APIs y reglas de negocio para conectar cada parte de un sistema.",
    accent: "#63C7E8",
    tools: ["Node.js", "Express", "Python", "FastAPI", "Django", "Reflex", ".NET"],
  },
  {
    number: "03",
    category: "Persistencia",
    title: "Bases de datos",
    description: "Estructuras para organizar información y darle soporte a las aplicaciones.",
    accent: "#A477FF",
    tools: ["SQL Server", "MySQL", "MongoDB"],
  },
  {
    number: "04",
    category: "Procesos conectados",
    title: "Automatización e integración",
    description: "Flujos que conectan herramientas y reducen tareas manuales repetitivas.",
    accent: "#C7F000",
    tools: ["n8n", "Talend Open Studio"],
  },
  {
    number: "05",
    category: "Entrega de software",
    title: "Herramientas de desarrollo",
    description: "Control de cambios y herramientas para construir, revisar y compartir proyectos.",
    accent: "#63C7E8",
    tools: ["Git", "GitHub", "Vite"],
  },
  {
    number: "06",
    category: "IA y agentes de código",
    title: "Agentes de IA",
    description: "Codex y Pi como agentes de desarrollo; Herdr para mantener y coordinar sus sesiones.",
    accent: "#A477FF",
    tools: ["OpenAI Codex", "Pi", "Herdr"],
  },
];
</script>

<template>
  <section id="stack" class="brand-dark relative isolate overflow-hidden px-5 py-20 sm:px-8 md:py-28">
    <svg aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-40" viewBox="0 0 1440 960" fill="none" preserveAspectRatio="xMidYMid slice">
      <path d="M-60 120h230l70 70h190m130 0h190l70-70h200m140 0h310M-80 820h250l70-70h190m160 0h180l70 70h250m140 0h260" stroke="#36434A" stroke-width="2" />
      <circle cx="240" cy="190" r="5" fill="#C7F000"/><circle cx="620" cy="190" r="5" fill="#63C7E8"/><circle cx="990" cy="120" r="5" fill="#A477FF"/><circle cx="430" cy="750" r="5" fill="#A477FF"/><circle cx="850" cy="750" r="5" fill="#C7F000"/>
    </svg>

    <div class="mx-auto max-w-7xl">
      <div data-reveal class="mb-10 max-w-3xl sm:mb-14">
        <p class="text-sm font-semibold uppercase tracking-[.18em] text-[#63C7E8]">Herramientas y tecnologías</p>
        <h2 class="mt-4 text-4xl font-semibold leading-tight tracking-[-.045em] text-[#F6F7F4] sm:text-5xl">Un stack conectado.</h2>
        <p class="mt-4 max-w-2xl text-lg leading-relaxed text-[#F6F7F4]/70">Tecnologías para diseñar productos, organizar información y conectar procesos de negocio.</p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article v-for="group in groups" :key="group.number" data-reveal class="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#F6F7F4]/10 bg-[#263238]/90 p-6 sm:p-7">
          <span class="absolute inset-x-0 top-0 h-1" :style="{ backgroundColor: group.accent }" aria-hidden="true" />
          <div class="flex items-center justify-between gap-3">
            <p class="text-xs font-semibold uppercase tracking-[.15em] text-[#F6F7F4]/55">{{ group.category }}</p>
            <span class="font-mono text-sm" :style="{ color: group.accent }">{{ group.number }}</span>
          </div>
          <h3 class="mt-5 text-2xl font-semibold tracking-[-.03em] text-[#F6F7F4]">{{ group.title }}</h3>
          <p class="mt-2 min-h-[3.25rem] text-base leading-relaxed text-[#F6F7F4]/65">{{ group.description }}</p>
          <ul class="mt-5 flex flex-wrap gap-2" :aria-label="`Tecnologías de ${group.title}`">
            <li v-for="tool in group.tools" :key="tool" class="rounded-full border border-[#F6F7F4]/12 bg-[#F6F7F4]/[.04] px-3 py-1.5 text-sm text-[#F6F7F4]/85">{{ tool }}</li>
          </ul>
        </article>
      </div>

      <div data-reveal class="mt-8 flex flex-col gap-4 border-t border-[#F6F7F4]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p class="max-w-2xl text-base leading-relaxed text-[#F6F7F4]/65">La herramienta se elige según el problema, el equipo y el proceso que necesita resolver cada proyecto.</p>
        <RouterLink to="/services#automation" class="inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-[#C7F000] px-5 py-2.5 text-sm font-semibold text-[#20292E] transition hover:bg-[#d6ff22] focus-visible:outline-offset-4">Ver servicios</RouterLink>
      </div>
    </div>
  </section>
</template>
