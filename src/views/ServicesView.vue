<script setup lang="ts">
import byAmelieImg from "@/assets/projects/byAmelie.png";
import goodImg from "@/assets/projects/goodWeb.png";
import tortillaImg from "@/assets/projects/tortillasWeb.png";
import barberImg from "@/assets/projects/barberImg.png";
import nexusImg from "@/assets/projects/nexusImg.png";

const webExamples = [
  { name: "ByAmelie", type: "Tienda online", image: byAmelieImg },
  { name: "GOOD", type: "E-commerce", image: goodImg },
  { name: "Tortillas La 7", type: "Catálogo y pedidos", image: tortillaImg },
];

const systemExamples = [
  { name: "Turnos para barberías", type: "Aplicación web", image: barberImg },
  { name: "Nexus", type: "Sistema de gestión", image: nexusImg },
];
</script>

<template>
  <div class="bg-[#F6F7F4]">
    <section class="relative overflow-hidden bg-[#20292E] px-5 pb-16 pt-32 text-[#F6F7F4] sm:px-8 md:pb-20 md:pt-36">
      <svg aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full opacity-40" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none">
        <path d="M-60 112h210l60 60h182m152 0h142l80-80h200m110 0h171l63 63h180M-30 510h238l58-58h192m156 0h128l70 70h220m112 0h180" stroke="#38464C" stroke-width="2" />
        <circle cx="210" cy="172" r="7" fill="#C7F000"/><circle cx="595" cy="172" r="7" fill="#63C7E8"/><circle cx="936" cy="92" r="7" fill="#A477FF"/><circle cx="1060" cy="522" r="7" fill="#C7F000"/>
      </svg>
      <div class="relative mx-auto max-w-7xl">
        <p class="flex items-center gap-3 text-sm font-semibold uppercase tracking-[.18em] text-[#C7F000]"><img src="/brand/nodo-color.png" alt="" class="h-8 w-8" />Servicios VibraniumCode</p>
        <h1 class="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-.05em] text-[#F6F7F4] sm:text-6xl md:text-7xl">Herramientas digitales para que tu negocio avance.</h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-[#F6F7F4]/75 sm:text-xl">Desde una web o un sistema a medida hasta automatizar tareas y comunicar con más claridad lo que ofrecés.</p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#web" class="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C7F000] px-6 py-3 text-base font-semibold text-[#20292E] transition hover:bg-[#d6ff22]">Explorar servicios</a>
          <RouterLink to="/contact" class="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-[#F6F7F4] transition hover:border-[#63C7E8] hover:text-[#63C7E8]">Contanos qué proceso querés ordenar</RouterLink>
        </div>
      </div>
    </section>

    <section id="web" class="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
      <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-start">
        <div class="lg:sticky lg:top-28">
          <p class="text-sm font-semibold uppercase tracking-[.16em] text-[#67479F]">01 · Presencia y operación digital</p>
          <h2 class="mt-4 text-4xl font-semibold leading-tight tracking-[-.04em] text-[#20292E] sm:text-5xl">Webs, tiendas y sistemas a medida.</h2>
          <p class="mt-5 text-lg leading-relaxed text-[#20292E]/72">Creamos experiencias web para mostrar lo que hacés, vender online y resolver tareas de gestión con herramientas adaptadas a tu forma de trabajar.</p>
          <ul class="mt-6 space-y-3 text-base text-[#20292E]/80">
            <li class="flex gap-3"><span class="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#C7F000]"/>Páginas web y sitios institucionales</li>
            <li class="flex gap-3"><span class="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#63C7E8]"/>Tiendas online, catálogos e integración de pagos</li>
            <li class="flex gap-3"><span class="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#A477FF]"/>Sistemas de gestión y aplicaciones web</li>
          </ul>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <a v-for="(example, index) in webExamples" :key="example.name" :href="index === 0 ? 'https://by-amelie.vercel.app/' : index === 1 ? 'https://good-ashy-eta.vercel.app/' : 'https://tortilla-la7-frontend.vercel.app/'" target="_blank" rel="noopener noreferrer" class="group overflow-hidden rounded-2xl border border-[#20292E]/12 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-offset-4" :class="index === 0 ? 'sm:col-span-2' : ''">
            <div class="h-52 overflow-hidden bg-[#20292E] sm:h-60" :class="index === 0 ? 'sm:h-72' : ''">
              <img :src="example.image" :alt="`Captura de ${example.name}`" class="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]" loading="lazy" />
            </div>
            <div class="flex items-center justify-between gap-3 px-5 py-4">
              <div><h3 class="text-lg font-semibold text-[#20292E]">{{ example.name }}</h3><p class="mt-1 text-base text-[#20292E]/60">{{ example.type }}</p></div>
              <span class="text-sm font-semibold text-[#67479F]">Ver ejemplo</span>
            </div>
          </a>
        </div>
      </div>

      <div class="mx-auto mt-14 max-w-7xl border-t border-[#20292E]/12 pt-14">
        <div class="grid gap-8 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[.16em] text-[#67479F]">Software para tu operación</p>
            <h3 class="mt-3 text-3xl font-semibold tracking-[-.03em] text-[#20292E]">Cuando una planilla ya no alcanza.</h3>
            <p class="mt-4 text-lg leading-relaxed text-[#20292E]/72">Analizamos requerimientos, datos e integraciones para construir herramientas para las tareas que necesitás organizar: turnos, ventas, comprobantes, pedidos o gestión.</p>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <a v-for="example in systemExamples" :key="example.name" :href="example.name.includes('barberías') ? 'https://barber-frontend-gray.vercel.app/' : '/projects'" target="_blank" rel="noopener noreferrer" class="group overflow-hidden rounded-2xl border border-[#20292E]/12 bg-white transition hover:shadow-lg">
              <img :src="example.image" :alt="`Captura de ${example.name}`" class="h-48 w-full bg-[#20292E] object-cover object-top" loading="lazy" />
              <div class="p-4"><h4 class="font-semibold text-[#20292E]">{{ example.name }}</h4><p class="mt-1 text-base text-[#20292E]/60">{{ example.type }}</p></div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section id="automation" class="brand-dark scroll-mt-24 relative overflow-hidden px-5 py-16 sm:px-8 md:py-24">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[.16em] text-[#63C7E8]">02 · Sistemas conectados</p>
          <h2 class="mt-4 text-4xl font-semibold leading-tight tracking-[-.04em] text-[#F6F7F4] sm:text-5xl">Automatizaciones e integración de herramientas.</h2>
          <p class="mt-5 text-lg leading-relaxed text-[#F6F7F4]/75">Revisamos cómo se mueve hoy la información y conectamos los pasos posibles para reducir tareas repetidas, evitar carga duplicada y darle continuidad al trabajo.</p>
          <p class="mt-5 text-base leading-relaxed text-[#F6F7F4]/65">Cada flujo se define con vos según las herramientas y reglas de tu negocio.</p>
          <RouterLink to="/contact" class="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#C7F000] px-6 py-3 text-base font-semibold text-[#20292E] transition hover:bg-[#d6ff22]">Contanos qué proceso querés ordenar</RouterLink>
        </div>
        <div class="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#182126] p-5 sm:p-8">
          <div class="flex items-center justify-between gap-4"><div><p class="text-sm font-semibold text-[#F6F7F4]">Un proceso, varios pasos conectados</p><p class="mt-1 text-base text-[#F6F7F4]/60">Ejemplo visual de automatización</p></div><img src="/brand/nodo-color.png" alt="" class="h-12 w-12" /></div>
          <div class="mt-9 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
            <div class="rounded-2xl border border-[#C7F000]/35 bg-[#C7F000]/[.07] p-3 text-center sm:p-5"><span class="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-[#C7F000] text-lg font-bold text-[#20292E]">A</span><p class="mt-3 text-sm font-semibold text-[#F6F7F4] sm:text-base">Formulario</p></div>
            <span class="h-px w-3 bg-[#63C7E8] sm:w-6" aria-hidden="true" />
            <div class="rounded-2xl border border-[#63C7E8]/35 bg-[#63C7E8]/[.07] p-3 text-center sm:p-5"><span class="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-[#63C7E8] text-lg font-bold text-[#20292E]">B</span><p class="mt-3 text-sm font-semibold text-[#F6F7F4] sm:text-base">Registro</p></div>
            <span class="h-px w-3 bg-[#A477FF] sm:w-6" aria-hidden="true" />
            <div class="rounded-2xl border border-[#A477FF]/35 bg-[#A477FF]/[.07] p-3 text-center sm:p-5"><span class="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-[#A477FF] text-lg font-bold text-[#20292E]">C</span><p class="mt-3 text-sm font-semibold text-[#F6F7F4] sm:text-base">Equipo</p></div>
          </div>
          <div class="mt-8 flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3"><span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#C7F000]"/><p class="text-base text-[#F6F7F4]/75">Una consulta puede iniciar un recorrido claro hasta el próximo paso.</p></div>
        </div>
      </div>
    </section>

    <section id="communication" class="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
      <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_.72fr] lg:items-center">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[.16em] text-[#67479F]">03 · Mensajes que representan tu trabajo</p>
          <h2 class="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-.04em] text-[#20292E] sm:text-5xl">Acompañamiento para comunicar tus servicios en redes.</h2>
          <p class="mt-5 max-w-2xl text-lg leading-relaxed text-[#20292E]/72">Ordenamos la idea central, el mensaje y la presentación visual para que sea más fácil explicar qué ofrecés y cómo ayudás.</p>
          <div class="mt-7 grid gap-3 sm:grid-cols-3">
            <div class="rounded-xl border border-[#20292E]/12 bg-white p-4"><span class="text-sm font-semibold text-[#67479F]">01</span><p class="mt-2 text-base font-semibold text-[#20292E]">Qué ofrecés</p></div>
            <div class="rounded-xl border border-[#20292E]/12 bg-white p-4"><span class="text-sm font-semibold text-[#1684A5]">02</span><p class="mt-2 text-base font-semibold text-[#20292E]">Cómo lo explicás</p></div>
            <div class="rounded-xl border border-[#20292E]/12 bg-white p-4"><span class="text-sm font-semibold text-[#719000]">03</span><p class="mt-2 text-base font-semibold text-[#20292E]">Cómo se ve</p></div>
          </div>
          <RouterLink to="/contact" class="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-[#20292E]/25 px-6 py-3 text-base font-semibold text-[#20292E] transition hover:border-[#20292E] hover:bg-[#20292E] hover:text-[#F6F7F4]">Hablemos de tu comunicación</RouterLink>
        </div>
        <figure class="mx-auto w-full max-w-sm overflow-hidden rounded-[1.75rem] bg-[#20292E] p-4 shadow-xl shadow-[#20292E]/10">
          <img src="/brand/reel-automatizacion-cover.png" alt="Portada de reel de VibraniumCode sobre automatización de procesos" class="mx-auto max-h-[38rem] w-auto rounded-xl object-contain" loading="lazy" />
          <figcaption class="px-2 pb-2 pt-4 text-base leading-relaxed text-[#F6F7F4]/75">Una pieza propia como ejemplo de cómo una idea de servicio puede convertirse en una historia visual.</figcaption>
        </figure>
      </div>
    </section>

    <section id="courses" class="border-y border-[#20292E]/10 bg-[#20292E]/[.035] px-5 py-14 sm:px-8 md:py-16">
      <div class="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-start gap-4"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#A477FF] text-sm font-bold text-[#20292E]">DB</span><div><p class="text-sm font-semibold uppercase tracking-[.16em] text-[#67479F]">Próximamente · En preparación</p><h2 class="mt-2 text-2xl font-semibold text-[#20292E]">Cursos de bases de datos</h2><p class="mt-2 max-w-2xl text-base leading-relaxed text-[#20292E]/70">Estamos preparando nuevos contenidos. Los cursos todavía no están disponibles.</p></div></div>
        <span class="w-fit rounded-full border border-[#67479F]/25 px-4 py-2 text-sm font-semibold text-[#67479F]">Próximamente</span>
      </div>
    </section>

    <section class="bg-[#20292E] px-5 py-16 text-[#F6F7F4] sm:px-8 md:py-20">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div><p class="text-sm font-semibold uppercase tracking-[.16em] text-[#63C7E8]">Siguiente paso</p><h2 class="mt-3 text-3xl font-semibold tracking-[-.03em] sm:text-4xl">Empecemos por entender tu proceso.</h2><p class="mt-3 max-w-2xl text-lg leading-relaxed text-[#F6F7F4]/70">Contanos qué querés mostrar, vender o resolver.</p></div>
        <RouterLink to="/contact" class="inline-flex min-h-13 shrink-0 items-center justify-center rounded-full bg-[#C7F000] px-7 py-3.5 text-base font-semibold text-[#20292E] transition hover:bg-[#d6ff22]">Hablemos</RouterLink>
      </div>
    </section>
  </div>
</template>
