<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import goodWebImg from "@/assets/projects/goodWeb.png";

const loaded = ref(false);
const scrollY = ref(0);

function onScroll() {
  scrollY.value = window.scrollY;
}

onMounted(() => {
  requestAnimationFrame(() => {
    loaded.value = true;
  });
  window.addEventListener("scroll", onScroll, { passive: true });
});

onUnmounted(() => window.removeEventListener("scroll", onScroll));

const stats = [
  { value: "7+", label: "Años de experiencia" },
  { value: "9", label: "Proyectos entregados" },
  { value: "3", label: "Clientes acompañados" },
];

const whatsappUrl = "https://wa.me/5491154251100";
</script>

<template>
  <section class="relative min-h-screen bg-black flex items-center overflow-hidden">
    <span
      aria-hidden="true"
      class="absolute text-[20vw] font-black tracking-tighter text-white/5 uppercase leading-none pointer-events-none select-none"
      :style="{
        top: '50%',
        left: '50%',
        transform: `translate(-50%, calc(-50% + ${scrollY * 0.4}px))`,
      }"
    >
      CODE
    </span>

    <div
      class="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
    >
      <div class="flex flex-col gap-7">
        <div
          :class="[
            'inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-700/40 text-violet-300 text-xs tracking-widest uppercase w-fit transition-all duration-700',
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          ]"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
          Desarrollo de software · Buenos Aires
        </div>

        <h1
          :class="[
            'text-6xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.92] text-white transition-all duration-700 delay-100',
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          ]"
        >
          Construimos<br />
          software que<br />
          <span class="text-violet-400">resuelve.</span>
        </h1>

        <p
          :class="[
            'text-white/60 text-lg leading-relaxed max-w-xl transition-all duration-700 delay-200',
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          ]"
        >
          Creamos sitios y sistemas a medida para que tu negocio trabaje mejor,
          venda online y atienda a sus clientes con menos fricción.
        </p>

        <div
          :class="[
            'flex flex-col sm:flex-row items-stretch sm:items-center gap-3 transition-all duration-700 delay-300',
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          ]"
        >
          <RouterLink
            to="/projects"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-violet-700 hover:bg-violet-600 text-white text-sm tracking-widest uppercase rounded-full transition-all duration-300"
          >
            Ver proyectos <span aria-hidden="true">→</span>
          </RouterLink>
          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/15 text-white/80 hover:border-green-500/60 hover:text-green-300 text-sm tracking-widest uppercase rounded-full transition-all duration-300"
          >
            Hablemos por WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div
          :class="[
            'flex items-start gap-4 md:gap-8 pt-5 border-t border-white/10 transition-all duration-700 delay-500',
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          ]"
        >
          <template v-for="(stat, index) in stats" :key="stat.label">
            <div class="flex flex-col">
              <span class="text-2xl md:text-3xl font-black tracking-tighter text-white">{{ stat.value }}</span>
              <span class="text-[9px] md:text-xs tracking-wider uppercase text-white/45 leading-tight">{{ stat.label }}</span>
            </div>
            <span v-if="index < stats.length - 1" class="h-8 w-px bg-white/10 mt-1" />
          </template>
        </div>
      </div>

      <a
        href="https://good-ashy-eta.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver GOOD, tienda online desarrollada por VibraniumCode"
        :class="[
          'group block transition-all duration-1000 delay-200',
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
        ]"
      >
        <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-2xl shadow-violet-950/30 transition-colors duration-500 group-hover:border-violet-500/40">
          <div class="flex items-center justify-between px-3 py-3">
            <div class="flex items-center gap-2" aria-hidden="true">
              <span class="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <span class="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
              <span class="w-2.5 h-2.5 rounded-full bg-green-400/70" />
            </div>
            <span class="text-[10px] tracking-widest uppercase text-white/35">Proyecto destacado · GOOD</span>
          </div>
          <div class="overflow-hidden rounded-xl border border-white/5 aspect-[16/10]">
            <img
              :src="goodWebImg"
              alt="Vista de la tienda online GOOD"
              fetchpriority="high"
              class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
          <div class="flex items-center justify-between gap-4 px-3 py-4">
            <div>
              <p class="text-lg font-bold text-white">GOOD</p>
              <p class="text-sm text-white/45">Tienda online de indumentaria</p>
            </div>
            <span class="text-sm font-semibold text-violet-300 group-hover:text-violet-200">Ver sitio ↗</span>
          </div>
        </div>
      </a>
    </div>
  </section>
</template>
