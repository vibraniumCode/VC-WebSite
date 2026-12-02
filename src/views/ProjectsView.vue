<script setup lang="ts">
import { ref, computed } from "vue";
import byAmelieImg from "@/assets/projects/byAmelie.png";
import portfolioImg from "@/assets/projects/portfolioImg.png";
import portfolioImg_3 from "@/assets/projects/portfolioImg_3.png";
import nexusImg from "@/assets/projects/nexusImg.png";
import sianImg from "@/assets/projects/sianImg.jpeg";
import sappImg from "@/assets/projects/sappImg.png";
import barberImg from "@/assets/projects/barberImg.png";
import goodWebImg from "@/assets/projects/goodWeb.png";
import tortillasWebImg from "@/assets/projects/tortillasWeb.png";

interface Project {
  id: number;
  number: string;
  name: string;
  version: string;
  year: string;
  description: string;
  tags: string[];
  category: string; // "web" | "desktop" | "mobile" | etc.
  image: string | null;
  link: string | null;
  featured: boolean;
  status: "en uso" | "en desarrollo" | "finalizado";
}

// ── Agregá todos tus proyectos acá ──
const allProjects: Project[] = [
  {
    id: 1,
    number: "01",
    name: "ByAmelie",
    version: "v1.0",
    year: "2025",
    description:
      "E-commerce completo para tienda de electrodomésticos, blanquería y bazar. Catálogo con 270+ productos, carrito, wishlist, panel admin con dashboard de ventas en tiempo real, gestión de pedidos y notificaciones por email.",
    tags: [
      "Vue",
      "TypeScript",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Socket.io",
      "Cloudinary",
      "JWT",
      "Nodemailer",
      "Multer",
      "Axios",
    ],
    category: "web",
    image: byAmelieImg,
    link: "https://by-amelie.vercel.app/",
    featured: true,
    status: "en uso",
  },
  {
    id: 2,
    number: "02",
    name: "Sistema de Gestión para Barberías",
    version: "v1.0",
    year: "2026",
    description:
      "Desarrollo de una aplicación web completa para la administración y gestión de barberías, diseñada para optimizar la reserva de turnos y la organización del negocio.",
    tags: [
      "Vue",
      "JavaScript",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Socket.io",
      "Cloudinary",
      "JWT",
      "Nodemailer",
      "Multer",
      "Axios",
    ],
    category: "web",
    image: barberImg,
    link: "https://barber-frontend-gray.vercel.app/",
    featured: false,
    status: "en uso",
  },
  {
    id: 3,
    number: "03",
    name: "SIAN",
    version: "v1.0",
    year: "2023",
    description:
      "Sistema de gestión para hamburguesería. Control de pedidos, cierre de caja y reportes diarios, semanales y mensuales. Acceso restringido — sistema interno de uso exclusivo del cliente.",
    tags: ["Visual Basic 6", "SQL Server"],
    category: "desktop",
    image: sianImg,
    link: null,
    featured: false,
    status: "en uso",
  },
  {
    id: 4,
    number: "04",
    name: "System App",
    version: "v1.0",
    year: "2023",
    description:
      "Generador de comprobantes personalizados multi-negocio. Desarrollado en entorno desktop. Acceso restringido — sistema interno de uso exclusivo del cliente.",
    tags: ["Visual Basic 6", "SQL Server"],
    category: "desktop",
    image: sappImg,
    link: null,
    featured: false,
    status: "en uso",
  },
  {
    id: 5,
    number: "05",
    name: "Portfolio",
    version: "v2.0",
    year: "2024",
    description:
      "Portfolio personal desarrollado con tecnologías modernas. Diseño responsive con modo oscuro/claro.",
    tags: ["Vue", "TypeScript", "Tailwind"],
    category: "web",
    image: portfolioImg,
    link: "https://portafolio-dev-2x2w.vercel.app",
    featured: false,
    status: "finalizado",
  },
  {
    id: 6,
    number: "06",
    name: "Portfolio",
    version: "v3.0",
    year: "2026",
    description:
      "Portfolio personal desarrollado con tecnologías modernas. Diseño responsive.",
    tags: ["Vue", "TypeScript", "Tailwind"],
    category: "web",
    image: portfolioImg_3,
    link: "https://portfolio-mlopez.vercel.app/",
    featured: false,
    status: "en uso",
  },
  {
    id: 7,
    number: "07",
    name: "Nexus",
    version: "v2.0",
    year: "2024",
    description:
      "Sistema web de comprobantes para estaciones de servicio. Migrado desde Visual Basic 6 a plataforma moderna con generación masiva de documentos. Acceso restringido — sistema interno de uso exclusivo del cliente.",
    tags: ["Vue", "TypeScript", "Node.js", "SQL"],
    category: "web",
    image: nexusImg,
    link: null,
    featured: false,
    status: "en uso",
  },
  {
    id: 8,
    number: "08",
    name: "GOOD",
    version: "v1.0",
    year: "2026",
    description:
      "Tienda online de indumentaria con colecciones seleccionadas, catálogo, búsqueda y bolsa de compras. Una experiencia de compra enfocada en diseño consciente y prendas para usar todos los días.",
    tags: ["Vue", "TypeScript", "E-commerce", "Diseño responsive"],
    category: "web",
    image: goodWebImg,
    link: "https://good-ashy-eta.vercel.app/",
    featured: false,
    status: "en uso",
  },
  {
    id: 9,
    number: "09",
    name: "Tortillas La 7",
    version: "v1.0",
    year: "2026",
    description:
      "Menú online para consultar variedades y precios de tortillas, armar un pedido y conocer horarios de envío y puntos de retiro.",
    tags: ["Vue", "JavaScript", "Catálogo online", "Pedidos"],
    category: "web",
    image: tortillasWebImg,
    link: "https://tortilla-la7-frontend.vercel.app/",
    featured: false,
    status: "en uso",
  },
];
//portfolioImg_3
// ── Filtros ──
const activeFilter = ref<string>("todos");

const categories = computed(() => {
  const cats = new Set(allProjects.map((p) => p.category));
  return ["todos", ...Array.from(cats)];
});

const filtered = computed(() =>
  activeFilter.value === "todos"
    ? allProjects
    : allProjects.filter((p) => p.category === activeFilter.value),
);

const categoryLabel: Record<string, string> = {
  todos: "Todos",
  web: "Web",
  desktop: "Desktop",
  mobile: "Mobile",
};
</script>

<template>
  <div class="brand-light min-h-screen">
    <section class="px-5 pb-12 pt-32 sm:px-8 sm:pb-16 md:pt-36">
      <div class="mx-auto max-w-7xl">
        <p class="text-sm font-semibold uppercase tracking-[.18em] text-[#67479F]">Portfolio · VibraniumCode</p>
        <div class="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl">
            <h1 class="text-5xl font-semibold leading-[1.02] tracking-[-.055em] text-[#20292E] sm:text-6xl md:text-7xl">Proyectos que resuelven trabajo real.</h1>
            <p class="mt-5 max-w-2xl text-lg leading-relaxed text-[#20292E]/70">Una selección de sitios, tiendas y sistemas desarrollados para distintos negocios y equipos.</p>
          </div>
          <p class="shrink-0 border-l-2 border-[#C7F000] pl-4 text-sm font-medium text-[#20292E]/70">{{ allProjects.length }} proyectos<br />en distintas etapas y formatos</p>
        </div>
      </div>
    </section>

    <section class="px-5 pb-8 sm:px-8" aria-label="Filtrar proyectos">
      <div class="mx-auto flex max-w-7xl flex-wrap gap-2 border-b border-[#20292E]/12 pb-7" role="group" aria-label="Categoría de proyecto">
        <button v-for="cat in categories" :key="cat" type="button" @click="activeFilter = cat" :aria-pressed="activeFilter === cat" class="min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-offset-4" :class="activeFilter === cat ? 'border-[#20292E] bg-[#20292E] text-[#F6F7F4]' : 'border-[#20292E]/15 bg-white text-[#20292E]/75 hover:border-[#20292E]/45 hover:text-[#20292E]'">
          {{ categoryLabel[cat] ?? cat }}
        </button>
      </div>
    </section>

    <section class="px-5 pb-24 pt-4 sm:px-8 md:pb-32">
      <div class="mx-auto max-w-7xl">
        <p class="mb-6 text-sm text-[#20292E]/55" aria-live="polite">{{ filtered.length }} {{ filtered.length === 1 ? 'proyecto' : 'proyectos' }}</p>
        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <article v-for="project in filtered" :key="project.id" class="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#20292E]/10 bg-white shadow-[0_8px_30px_rgba(32,41,46,.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,41,46,.11)]">
            <div class="relative aspect-[16/10] overflow-hidden bg-[#e9ece8]">
              <img v-if="project.image" :src="project.image" :alt="`Vista de ${project.name}`" loading="lazy" class="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]" />
              <div v-else class="grid h-full place-items-center bg-[#20292E] text-center">
                <span class="text-5xl font-semibold tracking-tight text-[#F6F7F4]/80">{{ project.name }}</span>
              </div>
              <span v-if="project.featured" class="absolute left-4 top-4 rounded-full bg-[#C7F000] px-3 py-1.5 text-xs font-semibold text-[#20292E]">Destacado</span>
              <span class="absolute bottom-4 left-4 rounded-full border border-white/30 bg-[#20292E]/90 px-3 py-1.5 text-xs font-medium text-[#F6F7F4] backdrop-blur">{{ project.status }}</span>
              <span v-if="!project.link" class="absolute bottom-4 right-4 rounded-full bg-[#F6F7F4] px-3 py-1.5 text-xs font-medium text-[#20292E]">Uso interno</span>
            </div>
            <div class="flex flex-1 flex-col p-6 sm:p-7">
              <div class="flex items-center gap-2 text-xs text-[#20292E]/55">
                <span>{{ project.number }}</span><span aria-hidden="true">·</span><span>{{ project.year }}</span><span aria-hidden="true">·</span><span>{{ project.version }}</span>
              </div>
              <h2 class="mt-3 text-2xl font-semibold tracking-[-.03em] text-[#20292E]">{{ project.name }}</h2>
              <p class="mt-3 flex-1 text-base leading-relaxed text-[#20292E]/70">{{ project.description }}</p>
              <ul class="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías del proyecto">
                <li v-for="tag in project.tags.slice(0, 5)" :key="tag" class="rounded-full bg-[#20292E]/[.055] px-3 py-1 text-xs font-medium text-[#20292E]/75">{{ tag }}</li>
                <li v-if="project.tags.length > 5" class="rounded-full bg-[#20292E]/[.055] px-3 py-1 text-xs font-medium text-[#20292E]/65">+{{ project.tags.length - 5 }}</li>
              </ul>
              <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer" class="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#C7F000] px-5 py-2.5 text-sm font-semibold text-[#20292E] transition hover:bg-[#d6ff22] focus-visible:outline-offset-4">
                Visitar proyecto
                <svg aria-hidden="true" viewBox="0 0 20 20" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 15 15 5M6 5h9v9" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </a>
              <span v-else class="mt-6 inline-flex min-h-11 w-fit items-center rounded-full border border-[#20292E]/15 px-5 py-2.5 text-sm font-medium text-[#20292E]/65">Acceso restringido</span>
            </div>
          </article>
        </div>
        <div v-if="filtered.length === 0" class="rounded-2xl border border-[#20292E]/10 bg-white px-6 py-16 text-center text-base text-[#20292E]/65">No hay proyectos en esta categoría.</div>
      </div>
    </section>
  </div>
</template>
