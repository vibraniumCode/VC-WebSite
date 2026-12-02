<script setup lang="ts">
import { ref, onMounted } from "vue";
import { parseFrontmatter } from "@/utils/parseFrontmatter";

interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  description: string;
}

const posts = ref<Post[]>([]);
const modules = import.meta.glob("@/posts/*.md", {
  query: "?raw",
  import: "default",
});

function formatDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

onMounted(async () => {
  const loadedPosts: Post[] = [];

  for (const path in modules) {
    const raw = (await modules[path]()) as string;
    const { data } = parseFrontmatter(raw);
    const slug = path.split("/").pop()?.replace(".md", "") as string;

    loadedPosts.push({
      slug,
      title: data.title,
      date: data.date,
      category: data.category,
      description: data.description,
    });
  }

  posts.value = loadedPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
});
</script>

<template>
  <div class="brand-light min-h-screen">
    <section class="px-5 pb-12 pt-32 sm:px-8 sm:pb-16 md:pt-36">
      <div class="mx-auto max-w-7xl">
        <p class="text-sm font-semibold uppercase tracking-[.18em] text-[#67479F]">Ideas · procesos · tecnología</p>
        <div class="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl">
            <h1 class="text-5xl font-semibold leading-[1.02] tracking-[-.055em] text-[#20292E] sm:text-6xl md:text-7xl">Pensar mejor también es avanzar.</h1>
            <p class="mt-5 max-w-2xl text-lg leading-relaxed text-[#20292E]/70">Casos de estudio y notas para entender cuándo una herramienta ayuda a ordenar el trabajo de un negocio.</p>
          </div>
          <p class="shrink-0 border-l-2 border-[#C7F000] pl-4 text-sm font-medium text-[#20292E]/65">{{ posts.length }} {{ posts.length === 1 ? 'artículo' : 'artículos' }}<br />en el blog</p>
        </div>
      </div>
    </section>

    <section class="px-5 pb-24 sm:px-8 md:pb-32" aria-label="Artículos del blog">
      <div class="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
        <RouterLink v-for="post in posts" :key="post.slug" :to="`/blog/${post.slug}`" class="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#20292E]/10 bg-white shadow-[0_8px_30px_rgba(32,41,46,.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,41,46,.12)] focus-visible:outline-offset-4">
          <div v-if="post.category.toLowerCase().includes('caso')" class="relative flex aspect-[16/9] items-center overflow-hidden bg-[#20292E] px-6 sm:px-8" aria-hidden="true">
            <svg class="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 720 400" fill="none">
              <path d="M-20 90h110l45 45h95m65 0h100l40-40h115m30 0h155M-30 322h185l45-45h95m90 0h80l46 46h210" stroke="#43525A" stroke-width="2" />
              <circle cx="135" cy="135" r="7" fill="#A477FF"/><circle cx="360" cy="135" r="7" fill="#63C7E8"/><circle cx="550" cy="95" r="7" fill="#C7F000"/>
            </svg>
            <div class="relative w-full">
              <p class="text-xs font-semibold uppercase tracking-[.2em] text-[#63C7E8]">Modernización de sistemas</p>
              <div class="mt-5 flex items-center gap-3 sm:gap-5">
                <span class="rounded-xl border border-white/15 bg-white/[.06] px-4 py-3 text-sm font-medium text-[#F6F7F4] sm:px-5 sm:text-base">Visual Basic 6</span>
                <span class="h-px flex-1 bg-[#C7F000]/70" />
                <span class="rounded-xl border border-[#C7F000]/35 bg-[#C7F000]/[.08] px-4 py-3 text-sm font-medium text-[#F6F7F4] sm:px-5 sm:text-base">Vue 3</span>
              </div>
              <p class="mt-4 text-sm text-[#F6F7F4]/55">Un sistema interno, una nueva forma de acceder.</p>
            </div>
          </div>
          <div v-else-if="post.category.toLowerCase().includes('datos')" class="relative flex aspect-[16/9] items-center overflow-hidden bg-[#20292E] px-6 sm:px-8" aria-hidden="true">
            <svg class="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 720 400" fill="none">
              <path d="M-20 100h130l46 46h110m110 0h92l48-48h220M-20 308h185l46-46h117m98 0h92l45 46h180" stroke="#43525A" stroke-width="2" />
              <circle cx="156" cy="146" r="7" fill="#63C7E8"/><circle cx="382" cy="146" r="7" fill="#C7F000"/><circle cx="522" cy="98" r="7" fill="#A477FF"/>
            </svg>
            <div class="relative w-full rounded-xl border border-white/10 bg-white/[.04] p-4 sm:p-6">
              <div class="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <span class="text-xs font-semibold uppercase tracking-[.15em] text-[#F6F7F4]/70">Administración de datos</span>
                <span class="rounded-full border border-[#C7F000]/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#C7F000]">DBA</span>
              </div>
              <div class="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                <span class="rounded-lg border border-white/10 bg-white/[.04] px-2 py-3 text-center text-xs font-medium text-[#F6F7F4]/80 sm:text-sm">Accesos</span>
                <span class="rounded-lg border border-[#63C7E8]/25 bg-[#63C7E8]/[.08] px-2 py-3 text-center text-xs font-medium text-[#F6F7F4]/80 sm:text-sm">Respaldo</span>
                <span class="rounded-lg border border-[#A477FF]/25 bg-[#A477FF]/[.08] px-2 py-3 text-center text-xs font-medium text-[#F6F7F4]/80 sm:text-sm">Rendimiento</span>
              </div>
            </div>
          </div>
          <div v-else class="relative flex aspect-[16/9] items-center overflow-hidden bg-[#eef0e8] px-6 sm:px-8" aria-hidden="true">
            <div class="absolute inset-0 opacity-50" style="background-image:linear-gradient(rgba(32,41,46,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(32,41,46,.08) 1px,transparent 1px);background-size:32px 32px" />
            <div class="relative w-full rounded-xl border border-[#20292E]/10 bg-[#F6F7F4]/95 p-4 shadow-xl sm:p-5">
              <div class="flex items-center justify-between border-b border-[#20292E]/10 pb-3">
                <span class="text-xs font-semibold uppercase tracking-[.15em] text-[#20292E]/60">Información del negocio</span>
                <span class="h-2.5 w-2.5 rounded-full bg-[#C7F000]" />
              </div>
              <div class="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-medium text-[#20292E]/70 sm:gap-3 sm:text-sm">
                <span class="rounded-lg bg-white px-2 py-3">Registros</span>
                <span class="rounded-lg bg-[#C7F000]/25 px-2 py-3">Proceso</span>
                <span class="rounded-lg bg-white px-2 py-3">Decisiones</span>
              </div>
              <div class="mt-3 h-2 rounded-full bg-[#20292E]/[.08]"><div class="h-full w-2/3 rounded-full bg-[#A477FF]/60" /></div>
            </div>
          </div>

          <div class="flex flex-1 flex-col p-6 sm:p-7">
            <div class="flex flex-wrap items-center gap-3">
              <span class="rounded-full bg-[#A477FF]/[.12] px-3 py-1 text-xs font-semibold text-[#67479F]">{{ post.category }}</span>
              <time :datetime="post.date" class="text-sm text-[#20292E]/55">{{ formatDate(post.date) }}</time>
            </div>
            <h2 class="mt-4 text-2xl font-semibold leading-snug tracking-[-.03em] text-[#20292E] transition group-hover:text-[#67479F] sm:text-3xl">{{ post.title }}</h2>
            <p class="mt-3 flex-1 text-base leading-relaxed text-[#20292E]/70">{{ post.description }}</p>
            <span class="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#20292E]/15 px-5 py-2.5 text-sm font-semibold text-[#20292E] transition group-hover:border-[#20292E] group-hover:bg-[#20292E] group-hover:text-[#F6F7F4]">
              Leer artículo
              <svg aria-hidden="true" viewBox="0 0 20 20" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 10h11m-4-4 4 4-4 4" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </span>
          </div>
        </RouterLink>
      </div>

      <div v-if="posts.length === 0" class="mx-auto max-w-7xl rounded-2xl border border-[#20292E]/10 bg-white px-6 py-16 text-center">
        <h2 class="text-xl font-semibold text-[#20292E]">Próximamente, nuevas notas.</h2>
        <p class="mt-2 text-base text-[#20292E]/65">Estamos preparando contenido sobre desarrollo, automatización y sistemas.</p>
      </div>
    </section>
  </div>
</template>
