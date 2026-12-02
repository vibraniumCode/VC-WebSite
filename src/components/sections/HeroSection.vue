<script setup lang="ts">
const nodoColor = "/brand/nodo-color.png";
</script>

<template>
  <section class="brand-dark relative isolate overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:pt-24">
    <svg aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-50" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
      <path d="M-80 210h210l76 76h230m74 0h155l74-74h183m0 0h165l70 70h165" stroke="#36434a" stroke-width="2" />
      <path d="M-40 690h220l70-70h148m110 0h170l82 82h210m0 0h155l72-72h270" stroke="#36434a" stroke-width="2" />
      <path d="M987 0v130l-58 58v80m-534 632v-94l88-88" stroke="#36434a" stroke-width="2" />
      <circle cx="206" cy="286" r="7" fill="#C7F000"/><circle cx="573" cy="286" r="7" fill="#63C7E8"/>
      <circle cx="1080" cy="212" r="7" fill="#A477FF"/><circle cx="250" cy="620" r="7" fill="#A477FF"/>
      <circle cx="910" cy="702" r="7" fill="#C7F000"/><circle cx="139" cy="210" r="6" fill="#63C7E8"/>
    </svg>
    <div aria-hidden="true" class="pointer-events-none absolute -right-32 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#63C7E8]/[0.07] blur-[110px]" />

    <div class="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.04fr_.96fr] lg:gap-16">
      <div class="flex flex-col items-start">
        <p class="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[.18em] text-[#C7F000]">
          <img :src="nodoColor" alt="" class="h-7 w-7 object-contain" />
          Tecnología con sentido para tu negocio
        </p>
        <h1 class="max-w-3xl text-[clamp(2.8rem,7vw,5.7rem)] font-semibold leading-[.98] tracking-[-.055em] text-[#F6F7F4]">
          Menos tareas repetidas.<br />
          <span class="text-[#C7F000]">Más tiempo para avanzar.</span>
        </h1>
        <p class="mt-7 max-w-2xl text-lg leading-relaxed text-[#F6F7F4]/75 sm:text-xl">
          Diseñamos webs, tiendas y sistemas a medida. También conectamos herramientas y ordenamos procesos para que tu negocio funcione con más claridad.
        </p>
        <div class="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <RouterLink to="/services" class="inline-flex min-h-13 items-center justify-center rounded-full bg-[#C7F000] px-7 py-3.5 text-base font-semibold text-[#20292E] transition hover:bg-[#d6ff22]">
            Ver servicios
          </RouterLink>
          <RouterLink to="/contact" class="inline-flex min-h-13 items-center justify-center rounded-full border border-[#F6F7F4]/35 px-7 py-3.5 text-base font-medium text-[#F6F7F4] transition hover:border-[#63C7E8] hover:text-[#63C7E8]">
            Contanos qué proceso querés ordenar
          </RouterLink>
        </div>
        <div class="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#F6F7F4]/15 pt-5 text-sm text-[#F6F7F4]/70">
          <span><strong class="text-[#F6F7F4]">7+ años</strong> creando software</span>
          <span><strong class="text-[#F6F7F4]">9 proyectos</strong> en el portfolio</span>
          <span>Buenos Aires · Argentina</span>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-[36rem]" aria-label="Ejemplo visual de un proceso conectado">
        <div class="absolute -inset-5 rounded-[2rem] bg-[#A477FF]/10 blur-2xl" aria-hidden="true" />
        <div class="relative overflow-hidden rounded-[1.75rem] border border-[#F6F7F4]/15 bg-[#182126]/95 p-5 shadow-2xl sm:p-7">
          <div class="flex items-center justify-between gap-3 border-b border-[#F6F7F4]/10 pb-5">
            <div class="flex items-center gap-3">
              <img :src="nodoColor" alt="" class="h-9 w-9 object-contain" />
              <div>
                <p class="text-sm font-semibold text-[#F6F7F4]">Procesos conectados</p>
                <p class="text-sm text-[#F6F7F4]/55">Automatización · integración</p>
              </div>
            </div>
            <span class="rounded-full border border-[#A477FF]/45 px-3 py-1 text-xs font-medium text-[#d7c4ff]">Ejemplo</span>
          </div>

          <div class="relative mt-7 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
            <div class="rounded-2xl border border-[#C7F000]/35 bg-[#C7F000]/[0.07] p-3 text-center sm:p-4">
              <span class="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[#C7F000] text-lg font-bold text-[#20292E]">01</span>
              <p class="mt-3 text-sm font-semibold text-[#F6F7F4]">Formulario</p>
              <p class="mt-1 hidden text-xs text-[#F6F7F4]/60 sm:block">Entra una consulta</p>
            </div>
            <span aria-hidden="true" class="h-px w-3 bg-[#63C7E8] sm:w-6" />
            <div class="rounded-2xl border border-[#63C7E8]/35 bg-[#63C7E8]/[0.07] p-3 text-center sm:p-4">
              <span class="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[#63C7E8] text-lg font-bold text-[#20292E]">02</span>
              <p class="mt-3 text-sm font-semibold text-[#F6F7F4]">Registro</p>
              <p class="mt-1 hidden text-xs text-[#F6F7F4]/60 sm:block">Queda ordenada</p>
            </div>
            <span aria-hidden="true" class="h-px w-3 bg-[#A477FF] sm:w-6" />
            <div class="rounded-2xl border border-[#A477FF]/40 bg-[#A477FF]/[0.08] p-3 text-center sm:p-4">
              <span class="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[#A477FF] text-lg font-bold text-[#20292E]">03</span>
              <p class="mt-3 text-sm font-semibold text-[#F6F7F4]">Equipo</p>
              <p class="mt-1 hidden text-xs text-[#F6F7F4]/60 sm:block">Sigue el proceso</p>
            </div>
          </div>

          <div class="mt-7 flex items-center gap-3 rounded-xl bg-[#F6F7F4]/[0.05] px-4 py-3">
            <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#C7F000]" />
            <p class="text-sm leading-relaxed text-[#F6F7F4]/75">Un recorrido simple, pensado alrededor de cómo trabaja tu negocio.</p>
          </div>
          <div class="mt-5 flex items-center justify-between border-t border-[#F6F7F4]/10 pt-4 text-xs uppercase tracking-[.15em] text-[#F6F7F4]/50">
            <span>Formulario</span><span class="text-[#C7F000]">Conexión</span><span>Próximo paso</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
