<script setup lang="ts">
import byAmelieImg from "@/assets/projects/byAmelie.png";
import barberImg from "@/assets/projects/barberImg.png";
import goodImg from "@/assets/projects/goodWeb.png";
import tortillasImg from "@/assets/projects/tortillasWeb.png";
import sianImg from "@/assets/projects/sianImg.jpeg";
import portfolioImg from "@/assets/projects/portfolioImg_3.png";

const projects = [
  {
    name: "ByAmelie",
    kind: "E-commerce",
    description: "Tienda online para electrodomésticos, blanquería y bazar, con catálogo, compra y gestión de pedidos.",
    image: byAmelieImg,
    alt: "Vista de la tienda online ByAmelie",
    link: "https://by-amelie.vercel.app/",
    tags: ["Vue", "TypeScript", "Node.js"],
    featured: true,
  },
  {
    name: "GOOD",
    kind: "Tienda online",
    description: "Una experiencia de compra de indumentaria con colecciones, catálogo y bolsa de compras.",
    image: goodImg,
    alt: "Vista de la tienda online GOOD",
    link: "https://good-ashy-eta.vercel.app/",
    tags: ["E-commerce", "Vue", "TypeScript"],
  },
  {
    name: "Tortillas La 7",
    kind: "Catálogo y pedidos",
    description: "Menú online con variedades, precios, pedidos y opciones de entrega y retiro.",
    image: tortillasImg,
    alt: "Catálogo online de Tortillas La 7",
    link: "https://tortilla-la7-frontend.vercel.app/",
    tags: ["Catálogo", "Pedidos", "Vue"],
  },
  {
    name: "Turnos para barberías",
    kind: "Sistema web",
    description: "Aplicación web para gestionar reservas de turnos y organizar el trabajo de la barbería.",
    image: barberImg,
    alt: "Vista del sistema de turnos para barberías",
    link: "https://barber-frontend-gray.vercel.app/",
    tags: ["Turnos", "Gestión", "Vue"],
  },
  {
    name: "SIAN",
    kind: "Sistema de gestión",
    description: "Herramienta interna para pedidos, cierre de caja y reportes de una hamburguesería.",
    image: sianImg,
    alt: "Sistema de gestión SIAN para una hamburguesería",
    link: null,
    tags: ["Visual Basic 6", "SQL Server"],
  },
  {
    name: "Portfolio",
    kind: "Sitio personal",
    description: "Portfolio personal desarrollado con tecnologías web modernas.",
    image: portfolioImg,
    alt: "Vista del portfolio personal",
    link: "https://portfolio-mlopez.vercel.app/",
    tags: ["Vue", "TypeScript", "Tailwind"],
  },
];
</script>

<template>
  <section class="brand-light px-5 py-20 sm:px-8 md:py-28">
    <div class="mx-auto max-w-7xl">
      <div class="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="text-sm font-semibold uppercase tracking-[.18em] text-[#67479F]">Trabajo seleccionado</p>
          <h2 class="mt-4 text-4xl font-semibold leading-tight tracking-[-.045em] text-[#20292E] sm:text-5xl">Proyectos hechos para usarse.</h2>
          <p class="mt-4 max-w-xl text-lg leading-relaxed text-[#20292E]/70">Tiendas, sistemas y herramientas digitales conectadas con necesidades reales.</p>
        </div>
        <RouterLink to="/projects" class="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#20292E]/20 px-5 py-2.5 text-sm font-semibold text-[#20292E] transition hover:border-[#20292E] hover:bg-[#20292E] hover:text-[#F6F7F4] focus-visible:outline-offset-4">
          Explorar proyectos
        </RouterLink>
      </div>

      <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="project in projects" :key="project.name" class="group overflow-hidden rounded-2xl border border-[#20292E]/10 bg-white shadow-[0_8px_30px_rgba(32,41,46,.055)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,41,46,.12)]" :class="project.featured ? 'md:col-span-2 md:grid md:grid-cols-2' : ''">
          <div class="relative min-h-56 overflow-hidden bg-[#e9ece8]" :class="project.featured ? 'md:min-h-full' : 'aspect-[16/10]'">
            <img :src="project.image" :alt="project.alt" class="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]" loading="lazy" />
          </div>
          <div class="flex flex-col p-6 sm:p-7">
            <div class="flex items-center justify-between gap-3">
              <p class="text-xs font-semibold uppercase tracking-[.14em] text-[#67479F]">{{ project.kind }}</p>
              <span v-if="!project.link" class="rounded-full border border-[#20292E]/15 px-3 py-1 text-xs font-medium text-[#20292E]/65">Uso interno</span>
            </div>
            <h3 class="mt-3 text-2xl font-semibold tracking-[-.03em] text-[#20292E]">{{ project.name }}</h3>
            <p class="mt-3 flex-1 text-base leading-relaxed text-[#20292E]/70">{{ project.description }}</p>
            <div class="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías y características">
              <span v-for="tag in project.tags" :key="tag" class="rounded-full bg-[#20292E]/[.055] px-3 py-1 text-xs font-medium text-[#20292E]/75">{{ tag }}</span>
            </div>
            <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer" class="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#C7F000] px-5 py-2.5 text-sm font-semibold text-[#20292E] transition hover:bg-[#d6ff22] focus-visible:outline-offset-4">
              Visitar proyecto
              <svg aria-hidden="true" viewBox="0 0 20 20" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 15 15 5M6 5h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
