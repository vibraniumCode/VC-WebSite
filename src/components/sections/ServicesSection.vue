<script setup lang="ts">
import goodPreview from "@/assets/projects/goodWeb.png";
import tortillaPreview from "@/assets/projects/tortillasWeb.png";
import barberPreview from "@/assets/projects/barberImg.png";

const services = [
  {
    id: "web",
    title: "Web, tiendas y sistemas",
    description:
      "Experiencias digitales y herramientas internas diseñadas para las necesidades reales de tu negocio.",
    label: "Desarrollo a medida",
    images: [goodPreview, tortillaPreview, barberPreview],
  },
  {
    id: "automation",
    title: "Automatizaciones e integración",
    description:
      "Conectamos pasos y herramientas para reducir tareas repetitivas y dar continuidad a cada proceso.",
    label: "Procesos conectados",
    images: [],
  },
  {
    id: "communication",
    title: "Comunicación en redes",
    description:
      "Acompañamos la forma de presentar tus servicios con mensajes claros y piezas coherentes con tu marca.",
    label: "Acompañamiento",
    images: [],
  },
];
</script>

<template>
  <section id="services" class="brand-light px-5 py-20 sm:px-8 md:py-28">
    <div class="mx-auto max-w-7xl">
      <div class="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[.18em] text-[#67479F]">Qué podemos ordenar juntos</p>
          <h2 class="mt-4 text-4xl font-semibold leading-tight tracking-[-.04em] text-[#20292E] sm:text-5xl">Tecnología útil, de punta a punta.</h2>
        </div>
        <RouterLink to="/services" class="w-fit rounded-full border border-[#20292E]/25 px-5 py-3 text-base font-semibold text-[#20292E] transition hover:border-[#20292E] hover:bg-[#20292E] hover:text-[#F6F7F4]">
          Ver todos los servicios
        </RouterLink>
      </div>

      <div class="grid gap-5 lg:grid-cols-3">
        <article v-for="service in services" :key="service.id" class="group overflow-hidden rounded-[1.5rem] border border-[#20292E]/12 bg-white shadow-[0_12px_40px_rgba(32,41,46,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(32,41,46,.12)]">
          <div v-if="service.id === 'web'" class="relative h-56 overflow-hidden bg-[#20292E]">
            <img :src="service.images[0]" alt="Vista de tienda online desarrollada para GOOD" class="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
            <div class="absolute inset-x-4 bottom-4 flex gap-2">
              <img v-for="(image, imageIndex) in service.images.slice(1)" :key="imageIndex" :src="image" :alt="imageIndex === 0 ? 'Catálogo online de Tortillas La 7' : 'Sistema de turnos para barberías'" class="h-16 w-24 rounded-lg border border-white/70 object-cover object-top shadow-lg" />
            </div>
            <span class="absolute right-4 top-4 rounded-full bg-[#C7F000] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#20292E]">Ejemplos reales</span>
          </div>

          <div v-else-if="service.id === 'automation'" class="relative flex h-56 items-center justify-center overflow-hidden bg-[#20292E] px-5">
            <svg aria-hidden="true" class="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 500 240" fill="none">
              <path d="M0 52h82l28 28h96m83 0h85l34-34h92M0 194h62l26-26h90m108 0h93l34 34h87" stroke="#34434A" stroke-width="2" />
              <circle cx="110" cy="80" r="5" fill="#C7F000"/><circle cx="289" cy="80" r="5" fill="#63C7E8"/><circle cx="408" cy="46" r="5" fill="#A477FF"/>
            </svg>
            <div class="relative grid w-full grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
              <div class="rounded-xl border border-[#C7F000]/40 bg-[#20292E] p-3 text-center">
                <span class="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#C7F000] text-sm font-bold text-[#20292E]">01</span>
                <p class="mt-2 text-xs font-semibold text-[#F6F7F4] sm:text-sm">Consulta</p>
              </div>
              <span class="h-px w-3 bg-[#63C7E8] sm:w-5" />
              <div class="rounded-xl border border-[#63C7E8]/40 bg-[#20292E] p-3 text-center">
                <span class="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#63C7E8] text-sm font-bold text-[#20292E]">02</span>
                <p class="mt-2 text-xs font-semibold text-[#F6F7F4] sm:text-sm">Registro</p>
              </div>
              <span class="h-px w-3 bg-[#A477FF] sm:w-5" />
              <div class="rounded-xl border border-[#A477FF]/40 bg-[#20292E] p-3 text-center">
                <span class="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#A477FF] text-sm font-bold text-[#20292E]">03</span>
                <p class="mt-2 text-xs font-semibold text-[#F6F7F4] sm:text-sm">Equipo</p>
              </div>
            </div>
          </div>

          <div v-else class="relative flex h-56 items-center justify-center overflow-hidden bg-[#20292E] p-5">
            <img src="/brand/reel-automatizacion-cover.png" alt="Portada de una pieza de comunicación de VibraniumCode sobre automatización" class="h-full w-auto rounded-xl object-contain shadow-xl" />
            <span class="absolute bottom-4 right-4 rounded-full bg-[#F6F7F4] px-3 py-1 text-xs font-semibold text-[#20292E]">Estilo de marca</span>
          </div>

          <div class="p-6 sm:p-7">
            <p class="text-xs font-bold uppercase tracking-[.18em] text-[#67479F]">{{ service.label }}</p>
            <h3 class="mt-3 text-2xl font-semibold tracking-[-.03em] text-[#20292E]">{{ service.title }}</h3>
            <p class="mt-3 text-base leading-relaxed text-[#20292E]/70">{{ service.description }}</p>
            <RouterLink :to="`/services#${service.id}`" class="mt-6 inline-flex min-h-11 items-center font-semibold text-[#20292E] underline decoration-[#C7F000] decoration-2 underline-offset-4 hover:text-[#67479F]">
              Conocer el servicio
            </RouterLink>
          </div>
        </article>
      </div>

      <div class="mt-6 flex flex-col gap-5 rounded-2xl border border-[#67479F]/20 bg-[#A477FF]/[.08] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div class="flex items-start gap-4">
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#A477FF] text-lg font-bold text-[#20292E]" aria-hidden="true">DB</span>
          <div>
            <p class="text-sm font-semibold uppercase tracking-[.15em] text-[#67479F]">Próximamente</p>
            <h3 class="mt-1 text-xl font-semibold text-[#20292E]">Cursos de bases de datos</h3>
            <p class="mt-1 text-base text-[#20292E]/70">Estamos preparando contenidos para aprender y practicar. Todavía no están disponibles.</p>
          </div>
        </div>
        <span class="w-fit rounded-full border border-[#67479F]/25 px-4 py-2 text-sm font-semibold text-[#67479F]">En preparación</span>
      </div>
    </div>
  </section>
</template>
