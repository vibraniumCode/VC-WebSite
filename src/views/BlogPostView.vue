<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { marked } from "marked";
import { parseFrontmatter } from "@/utils/parseFrontmatter";

const route = useRoute();
const router = useRouter();

interface Frontmatter {
  title: string;
  date: string;
  category: string;
  description: string;
}

const frontmatter = ref<Frontmatter>({
  title: "",
  date: "",
  category: "",
  description: "",
});

const postContent = ref("");

const posts: Record<string, () => Promise<{ default: string }>> = {
  "nexus-caso-de-estudio": () => import("@/posts/nexus-caso-de-estudio.md?raw"),
  "nexus-caso-de-estudio-copy": () =>
    import("@/posts/nexus-caso-de-estudio-copy.md?raw"),
  "que-hace-un-dba": () => import("@/posts/que-hace-un-dba.md?raw"),
};

const htmlContent = computed(() => marked(postContent.value) as string);

watch(() => route.params.slug, async (slugValue) => {
  const slug = slugValue as string;
  if (!posts[slug]) {
    router.push("/blog");
    return;
  }

  const raw = await posts[slug]();
  const { data, content } = parseFrontmatter(raw.default);

  frontmatter.value = data as unknown as Frontmatter;
  postContent.value = content;
}, { immediate: true });

function formatDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
</script>
<template>
  <article class="brand-light bg-black min-h-screen">
    <!-- Hero del post -->
    <section class="border-b border-white/5 px-5 pb-16 pt-32 sm:px-8 md:pt-36">
      <div class="max-w-3xl mx-auto flex flex-col gap-6">
        <!-- Volver -->
        <RouterLink
          to="/blog"
          class="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-white/30 hover:text-violet-400 transition-colors duration-300 w-fit"
        >
          Volver al blog
        </RouterLink>

        <!-- Categoría -->
        <span class="w-fit rounded-full border border-violet-700/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-violet-400">
          {{ frontmatter.category }}
        </span>

        <!-- Título -->
        <h1
          class="text-4xl font-semibold leading-[1.08] tracking-[-.045em] text-white sm:text-5xl md:text-6xl"
        >
          {{ frontmatter.title }}
        </h1>

        <!-- Descripción -->
        <p class="text-white/50 text-lg leading-relaxed">
          {{ frontmatter.description }}
        </p>

        <!-- Fecha -->
        <span class="text-sm text-white/60">
          {{ formatDate(frontmatter.date) }}
        </span>
      </div>
    </section>

    <!-- Contenido del post -->
    <section class="px-5 py-14 sm:px-8 md:py-20">
      <div
        class="prose max-w-3xl mx-auto prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[#20292E] prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-[#20292E]/75 prose-p:text-lg prose-p:leading-[1.8] prose-p:mb-6 prose-li:text-[#20292E]/75 prose-li:text-base prose-li:leading-relaxed prose-strong:text-[#20292E] prose-a:text-[#67479F] prose-code:text-[#67479F] prose-code:bg-[#A477FF]/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-[#20292E] prose-pre:text-[#F6F7F4] prose-pre:rounded-xl prose-hr:border-[#20292E]/15"
        v-html="htmlContent"
      />
    </section>

    <!-- CTA al final -->
    <section class="py-16 px-6 border-t border-white/5">
      <div
        class="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div class="flex flex-col gap-2">
          <span class="text-xs tracking-widest uppercase text-violet-400">
            ¿Te resultó útil?
          </span>
          <h2 class="text-3xl font-black tracking-tighter text-white">
            Hablemos de tu proyecto.
          </h2>
        </div>
        <RouterLink
          to="/contact"
          class="inline-flex items-center gap-2 px-6 py-3 bg-violet-700 hover:bg-violet-600 text-white text-sm tracking-widest uppercase rounded-full transition-all duration-300 whitespace-nowrap"
        >
          Contactanos
        </RouterLink>
      </div>
    </section>
  </article>
</template>
