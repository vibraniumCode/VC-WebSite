<script setup lang="ts">
import { useScrollReveal } from "@/composables/useScrollReveal";

useScrollReveal();

const steps = [
  {
    number: "01",
    title: "Entendemos el problema",
    description:
      "Conversamos sobre tu negocio, tus usuarios y lo que hoy necesitás resolver.",
  },
  {
    number: "02",
    title: "Definimos el alcance",
    description:
      "Acordamos prioridades, funcionalidades y un plan claro antes de empezar a construir.",
  },
  {
    number: "03",
    title: "Construimos y revisamos",
    description:
      "Desarrollamos por etapas y compartimos avances para incorporar tu feedback.",
  },
  {
    number: "04",
    title: "Preparamos el lanzamiento",
    description:
      "Revisamos el producto y lo dejamos listo para que puedas empezar a usarlo.",
  },
];
</script>

<template>
  <section class="brand-dark relative overflow-hidden bg-black px-5 py-24 md:py-32 sm:px-8">
    <div class="max-w-7xl mx-auto">
      <div data-reveal class="mb-12 md:mb-16">
        <span class="text-sm tracking-widest uppercase text-violet-400">De la idea al producto</span>
        <h2 class="mt-4 text-5xl md:text-6xl font-black tracking-tighter text-white leading-none">
          Cómo trabajamos
        </h2>
        <p class="mt-5 max-w-2xl text-white/50 text-lg leading-relaxed">
          Un proceso claro para que sepas qué sigue, puedas dar tu opinión y lleguemos a una solución útil.
        </p>
      </div>

      <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
        <li
          v-for="step in steps"
          :key="step.number"
          data-reveal
          class="py-8 pr-6 border-b sm:border-b-0 border-white/10 lg:border-l lg:first:border-l-0 lg:pl-6 first:lg:pl-0"
        >
          <span class="text-sm font-mono text-violet-400">{{ step.number }}</span>
          <h3 class="mt-6 text-xl font-bold text-white">{{ step.title }}</h3>
          <p class="mt-3 text-base text-white/65 leading-relaxed">{{ step.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
