<script setup lang="ts">
import { ref } from "vue";
import { useScrollReveal } from "@/composables/useScrollReveal";

useScrollReveal();
const form = ref({
  name: "",
  email: "",
  message: "",
});

const sending = ref(false);
const sent = ref(false);
const errorMessage = ref("");

async function handleSubmit() {
  sending.value = true;
  sent.value = false;
  errorMessage.value = "";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
      }),
    });

    if (response.ok) {
      sent.value = true;
      form.value = { name: "", email: "", message: "" };

      setTimeout(() => {
        sent.value = false;
      }, 3000);
    } else {
      errorMessage.value = "No se pudo enviar el mensaje. Intentá de nuevo.";
    }
  } catch {
    errorMessage.value = "Hubo un error de conexión. Revisá tu internet e intentá de nuevo.";
  } finally {
    sending.value = false;
  }
}

const contactInfo = [
  {
    label: "Email",
    value: "vibraniumcode@gmail.com",
    url: "mailto:vibraniumcode@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "+54 11 5425 1100",
    url: "https://wa.me/5491154251100",
  },
  {
    label: "Instagram",
    value: "@vibraniumcode",
    url: "https://www.instagram.com/vibraniumcode/",
  },
];
</script>

<template>
  <section id="contact-form" class="brand-dark relative bg-black px-5 py-20 sm:px-8 md:py-28">
    <div
      class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start"
    >
      <!-- COLUMNA IZQUIERDA — Info -->
      <div data-reveal class="flex flex-col gap-8">
        <!-- Badge -->
        <span class="text-xs tracking-widest uppercase text-violet-400">
          Contacto
        </span>

        <!-- Título -->
        <h2
          class="text-5xl md:text-6xl font-black tracking-tighter text-white leading-none"
        >
          ¿Tenés un<br />
          proyecto<br />
          <span class="text-violet-400">en mente?</span>
        </h2>

        <!-- Descripción -->
        <p class="text-white/50 text-lg leading-relaxed">
          Contanos tu idea y te respondemos a la brevedad. Sin vueltas, sin
          formularios infinitos.
        </p>

        <a
          href="https://wa.me/5491154251100"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex w-fit items-center gap-3 px-6 py-3 rounded-full border border-[#C7F000]/45 text-[#C7F000] hover:bg-[#C7F000]/[.08] transition-colors"
        >
          Escribinos por WhatsApp
        </a>

        <!-- Info de contacto -->
        <div class="flex flex-col gap-4">
          <a
            v-for="item in contactInfo"
            :key="item.label"
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-4 py-4 border-b border-white/5 group transition-all duration-300"
          >
            <span
              class="text-sm tracking-widest uppercase text-white/45 w-24 shrink-0"
            >
              {{ item.label }}
            </span>
            <span
              class="text-white/60 group-hover:text-violet-300 transition-colors duration-300"
            >
              {{ item.value }}
            </span>
          </a>
        </div>
      </div>

      <!-- COLUMNA DERECHA — Formulario -->
      <form data-reveal class="flex flex-col gap-6" @submit.prevent="handleSubmit">
        <!-- Name -->
        <div class="flex flex-col gap-2">
          <label for="contact-name" class="text-sm tracking-widest uppercase text-white/70">
            Nombre
          </label>
          <input
            id="contact-name"
            v-model="form.name"
            type="text"
            name="name"
            autocomplete="name"
            required
            placeholder="Tu nombre"
            class="bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 text-base focus:outline-none focus:border-[#63C7E8] focus:bg-violet-950/10 transition-all duration-300"
          />
        </div>

        <!-- Email -->
        <div class="flex flex-col gap-2">
          <label for="contact-email" class="text-sm tracking-widest uppercase text-white/70">
            Email
          </label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            name="email"
            autocomplete="email"
            required
            placeholder="tu@email.com"
            class="bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 text-base focus:outline-none focus:border-[#63C7E8] focus:bg-violet-950/10 transition-all duration-300"
          />
        </div>

        <!-- Mensaje -->
        <div class="flex flex-col gap-2">
          <label for="contact-message" class="text-sm tracking-widest uppercase text-white/70">
            Mensaje
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            required
            placeholder="Contanos tu proyecto..."
            rows="5"
            class="bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 text-base focus:outline-none focus:border-[#63C7E8] focus:bg-violet-950/10 transition-all duration-300 resize-y"
          />
        </div>

        <!-- Botón -->
        <button
          type="submit"
          :disabled="sending || sent"
          class="inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 rounded-full text-base tracking-wide uppercase transition-all duration-300 font-semibold"
          :class="
            sent
              ? 'bg-[#C7F000] text-[#20292E] border border-[#C7F000]'
              : 'bg-[#C7F000] hover:bg-[#d6ff22] text-[#20292E]'
          "
        >
          <span v-if="sending">Enviando...</span>
          <span v-else-if="sent">Mensaje enviado ✓</span>
          <span v-else>Enviar mensaje</span>
        </button>
        <p v-if="sent" role="status" aria-live="polite" class="text-sm text-green-300">
          Mensaje enviado. Gracias por escribirnos.
        </p>
        <p v-if="errorMessage" role="alert" class="text-sm text-red-300">
          {{ errorMessage }}
        </p>
      </form>
    </div>
  </section>
</template>
