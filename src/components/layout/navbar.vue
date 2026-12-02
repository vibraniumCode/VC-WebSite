<script setup lang="ts">
import { ref, watch } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const menuOpen = ref(false);
const links = [
  { label: "Servicios", to: "/services" },
  { label: "Proyectos", to: "/projects" },
  { label: "Nosotros", to: "/about" },
  { label: "Blog", to: "/blog" },
];

watch(() => route.fullPath, () => { menuOpen.value = false; });
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#20292E]/95 shadow-[0_8px_30px_rgba(15,23,26,.08)] backdrop-blur-xl">
    <nav class="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10" aria-label="Navegación principal">
      <RouterLink to="/" class="flex min-h-11 items-center rounded-lg focus-visible:outline-offset-4" aria-label="VibraniumCode, inicio">
        <img src="/brand/vibraniumcode-nodo-blanco.png" alt="VibraniumCode" class="h-auto w-44 max-w-[42vw] object-contain sm:w-52" fetchpriority="high" />
      </RouterLink>

      <ul class="hidden items-center gap-7 lg:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink :to="link.to" :aria-current="route.path === link.to ? 'page' : undefined" class="rounded-md py-2 text-sm font-medium text-[#F6F7F4]/75 transition hover:text-[#C7F000] focus-visible:text-[#C7F000]">
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <RouterLink to="/contact" class="hidden min-h-11 items-center justify-center rounded-full bg-[#C7F000] px-5 text-sm font-semibold text-[#20292E] transition hover:bg-[#d6ff22] focus-visible:outline-offset-4 lg:inline-flex">
        Hablemos
      </RouterLink>

      <button type="button" class="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-[#F6F7F4] transition hover:border-[#63C7E8] hover:text-[#63C7E8] lg:hidden" :aria-expanded="menuOpen" aria-controls="mobile-menu" :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'" @click="menuOpen = !menuOpen">
        <svg v-if="!menuOpen" aria-hidden="true" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        <svg v-else aria-hidden="true" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
    </nav>

    <div v-if="menuOpen" id="mobile-menu" class="fixed inset-x-0 top-20 z-40 h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-[#20292E] lg:hidden">
      <div class="mx-auto flex min-h-full max-w-7xl flex-col px-5 pb-8 pt-4 sm:px-8">
        <nav class="flex flex-col gap-1" aria-label="Navegación móvil">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="rounded-lg px-4 py-4 text-lg font-medium text-[#F6F7F4]/80 transition hover:bg-white/[.06] hover:text-[#C7F000]" :aria-current="route.path === link.to ? 'page' : undefined">
          {{ link.label }}
        </RouterLink>
        </nav>
        <RouterLink to="/contact" class="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[#C7F000] px-5 py-3 text-base font-semibold text-[#20292E]">Contanos qué proceso querés ordenar</RouterLink>
      </div>
    </div>
  </header>
</template>
