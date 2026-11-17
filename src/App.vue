<script setup lang="ts">
import NavBar from "./components/layout/navbar.vue";
import FooterSection from "./components/layout/footerSection.vue";
import { RouterLink, RouterView, useRoute } from "vue-router";
import { useCursor } from "@/composables/useCursor";

useCursor();
const route = useRoute();
</script>

<template>
  <div
    v-if="route.path === '/'"
    class="fixed inset-x-0 top-0 z-[60] flex h-10 items-center justify-center gap-2 bg-violet-700 px-3 text-center text-[10px] font-semibold uppercase tracking-wider text-white sm:gap-4 sm:text-xs"
  >
    <span>Sorteo para emprendedores · Ganador/a el 30 de noviembre</span>
    <RouterLink
      to="/sorteo"
      class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-violet-800 shadow-sm transition hover:bg-violet-100 sm:px-4 sm:text-xs"
    >
      Ver detalles
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 14 14 6M7 6h7v7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </RouterLink>
  </div>
  <NavBar />
  <main :class="route.path === '/' ? 'pt-28' : 'pt-16'">
    <RouterView />
  </main>
  <FooterSection />
</template>
