<script setup lang="ts">
import { onMounted } from "vue";

const instagramProfile = "https://www.instagram.com/vibraniumcode/";
const winnerAnnouncement = "30 de noviembre de 2026";
const contestEnded = Date.now() >= Date.parse("2026-11-29T23:59:00-03:00");
const contestTerms = [
  {
    title: "Organizador y vigencia",
    detail:
      "Organiza VibraniumCode. Participación desde la publicación oficial del 17/11/2026 hasta el 29/11/2026 a las 23:59 (hora de Argentina).",
  },
  {
    title: "Quiénes pueden participar",
    detail:
      "Pueden participar personas mayores de 18 años residentes en cualquier país, siempre que las normas locales permitan participar en promociones de este tipo. No pueden participar quienes formen parte de la organización del sorteo.",
  },
  {
    title: "Cómo participar",
    detail:
      "Seguir @vibraniumcode, dar like a la publicación oficial y comentar qué emprendimiento tenés y qué te gustaría mostrar en tu web. Sin obligación de compra. Una participación por persona; no hace falta etiquetar amistades ni compartir la historia.",
  },
  {
    title: "Premio",
    detail:
      "Una landing page de una sección, adaptable a celulares, para presentar un emprendimiento y facilitar el contacto. Incluye diseño y desarrollo; no incluye dominio, hosting, servicios pagos, producción de textos o fotos ni mantenimiento. La persona ganadora aporta la información y los materiales de su marca. La entrega será online.",
  },
  {
    title: "Selección y contacto",
    detail:
      "El 30/11/2026 se elegirá al azar una participación válida entre todas las recibidas durante la vigencia. Se anunciará en las historias de @vibraniumcode y se contactará a la persona ganadora por mensaje directo. Si no responde dentro de las 72 horas, se seleccionará otra participación válida.",
  },
  {
    title: "Entrega y datos",
    detail:
      "El premio no se cambia por dinero ni se transfiere. Los datos del perfil y del comentario se usarán para administrar el sorteo y contactar a la persona ganadora.",
  },
];

const participationSteps = [
  {
    number: "01",
    title: "Seguí a @vibraniumcode",
    detail: "Así vas a poder enterarte de las novedades del sorteo.",
  },
  {
    number: "02",
    title: "Dale like al post",
    detail: "La publicación oficial va a estar en nuestro Instagram.",
  },
  {
    number: "03",
    title: "Contanos sobre tu emprendimiento",
    detail: "Comentá qué hacés y qué te gustaría mostrar en tu web.",
  },
];

const projectSteps = [
  "Revisamos que la participación cumpla las bases.",
  "Elegimos a la persona ganadora según el mecanismo publicado.",
  "Anunciamos el resultado en Instagram y contactamos a quien ganó.",
];

onMounted(() => {
  document.title = "Sorteo para emprendedores — VibraniumCode";
  const description = document.querySelector('meta[name="description"]');
  description?.setAttribute(
    "content",
    "Conocé el sorteo de VibraniumCode: una landing page para emprendedores, cómo participar y dónde consultar las bases.",
  );
});
</script>

<template>
  <div class="brand-dark min-h-screen overflow-hidden bg-black text-white">
    <section class="relative px-5 pb-24 pt-32 sm:px-8 md:pb-32 md:pt-36">
      <div
        class="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-violet-700/15 blur-[110px]"
        aria-hidden="true"
      />
      <div class="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p class="mb-7 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C7F000]">
            <span class="h-px w-9 bg-violet-400" />
            {{ contestEnded ? "Convocatoria finalizada" : "Sorteo para emprendedores" }}
          </p>
          <h1 class="max-w-3xl text-5xl font-black leading-[0.98] tracking-tighter sm:text-6xl md:text-7xl">
            <template v-if="contestEnded">Gracias por ser parte del sorteo.</template>
            <template v-else>Tu negocio puede tener <span class="text-violet-300">su propia web.</span></template>
          </h1>
          <p class="mt-8 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl">
            {{ contestEnded ? `La convocatoria cerró el 29 de noviembre de 2026. Para consultar novedades sobre el resultado, visitá nuestro Instagram.` : "Vamos a sortear una landing page para ayudar a un emprendimiento a mostrar lo que hace y facilitar el contacto con sus futuros clientes." }}
          </p>
          <div class="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              :href="instagramProfile"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-3 rounded-full bg-violet-500 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-violet-400"
            >
              {{ contestEnded ? "Consultar novedades" : "Ver Instagram" }}
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 14 14 6M7 6h7v7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <a v-if="!contestEnded"
              href="#como-participar"
              class="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white/75 transition hover:border-white/40 hover:text-white"
            >
              Cómo participar
            </a>
            <a v-else href="#bases" class="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-4 text-base font-semibold text-white/75 transition hover:border-white/40 hover:text-white">Ver las bases</a>
          </div>
          <p class="mt-5 text-sm leading-relaxed text-white/55">
            {{ contestEnded ? `El sorteo estaba previsto para anunciarse el ${winnerAnnouncement}.` : "Consultá las condiciones completas antes de participar." }}
          </p>
        </div>

        <div class="relative mx-auto w-full max-w-xl">
          <div class="absolute -inset-5 rounded-[2rem] bg-violet-600/15 blur-2xl" aria-hidden="true" />
          <div class="relative rounded-[1.75rem] border border-white/10 bg-[#111014] p-5 shadow-2xl shadow-violet-950/30 sm:p-8">
            <div class="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
              <div class="flex items-center gap-3">
                <img src="/VC_icon.png" alt="" class="h-10 w-10 rounded-lg" />
                <div>
                  <p class="text-sm font-bold tracking-tight">VibraniumCode</p>
                  <p class="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/35">Premio</p>
                </div>
              </div>
              <span class="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-violet-200">
                1 ganador/a
              </span>
            </div>

            <div class="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-950/70 via-[#17121d] to-black p-6 sm:p-8">
              <p class="text-xs uppercase tracking-[0.24em] text-violet-300">Una landing page</p>
              <h2 class="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                Un lugar propio para tu emprendimiento.
              </h2>
              <p class="mt-4 text-sm leading-relaxed text-white/55">
                Una página de una sola sección para presentar tu propuesta, tus productos
                o servicios y una forma clara de contactarte.
              </p>
              <div class="mt-8 grid grid-cols-2 gap-3 text-xs text-white/70">
                <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span class="mb-2 block text-violet-300">01</span>Tu propuesta
                </div>
                <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span class="mb-2 block text-violet-300">02</span>Tu identidad
                </div>
                <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span class="mb-2 block text-violet-300">03</span>Contacto directo
                </div>
                <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span class="mb-2 block text-violet-300">04</span>Diseño adaptable
                </div>
              </div>
            </div>

            <div class="mt-5 flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-xs">
              <span class="text-white/45">Estado de la convocatoria</span>
                <span class="flex items-center gap-2 font-medium text-[#C7F000]">
                <span class="h-2 w-2 rounded-full bg-[#C7F000]" />
                {{ contestEnded ? "Convocatoria cerrada" : "Anuncio 30/11" }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="como-participar" class="border-y border-white/10 bg-[#182126] px-6 py-24 md:py-32">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-[0.26em] text-violet-300">El recorrido</p>
          <h2 class="mt-5 text-4xl font-black tracking-tighter sm:text-5xl">{{ contestEnded ? "Así fue la participación" : "¿Cómo participar?" }}</h2>
          <p class="mt-5 text-base leading-relaxed text-white/50">
            {{ contestEnded ? "La participación se realizó desde la publicación oficial en Instagram, dentro del período indicado en estas bases." : "Participá desde la publicación oficial del sorteo en Instagram, durante las fechas indicadas en estas bases." }}
          </p>
        </div>

        <div class="mt-12 grid gap-4 md:grid-cols-3">
          <article
            v-for="step in participationSteps"
            :key="step.number"
            class="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-violet-400/35 md:p-8"
          >
            <p class="font-mono text-sm text-violet-300">{{ step.number }}</p>
            <h3 class="mt-8 text-xl font-bold tracking-tight">{{ step.title }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-white/45">{{ step.detail }}</p>
          </article>
        </div>

        <div class="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-violet-300/15 bg-violet-500/[0.07] p-6 sm:flex-row sm:items-center md:p-8">
          <div>
            <p class="text-sm font-semibold text-violet-200">Una respuesta que nos ayuda a conocerte</p>
            <p class="mt-2 max-w-2xl text-sm leading-relaxed text-white/50">
              En el comentario contanos qué emprendimiento tenés y qué te gustaría mostrar en tu web.
            </p>
          </div>
          <a :href="instagramProfile" target="_blank" rel="noopener noreferrer" class="shrink-0 text-sm font-semibold text-white transition hover:text-violet-200">
            Ir a Instagram
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="ml-1 inline-block h-4 w-4" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 14 14 6M7 6h7v7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>

    <section class="px-6 py-24 md:py-32">
      <div class="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.26em] text-violet-300">Después de participar</p>
          <h2 class="mt-5 text-4xl font-black tracking-tighter sm:text-5xl">También te contamos cómo sigue.</h2>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-white/65">
            La participación cerró el 29 de noviembre de 2026 a las 23:59 (hora de Argentina). La fecha prevista de anuncio fue el {{ winnerAnnouncement }}.
          </p>
        </div>
        <ol class="space-y-0">
          <li v-for="(step, index) in projectSteps" :key="step" class="flex gap-5 border-b border-white/10 py-6 first:pt-0 last:border-0">
            <span class="font-mono text-sm text-violet-300">0{{ index + 1 }}</span>
            <p class="text-base leading-relaxed text-white/70">{{ step }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="bases" class="px-6 pb-24 md:pb-32">
      <div class="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-[#101012] p-7 sm:p-10 md:p-12">
        <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.26em] text-violet-300">Transparencia</p>
            <h2 class="mt-5 text-3xl font-black tracking-tighter sm:text-4xl">Fechas y condiciones</h2>
            <p class="mt-4 text-sm leading-relaxed text-white/45">
              Condiciones de participación del sorteo internacional de VibraniumCode.
            </p>
          </div>
          <div class="grid w-full gap-3 text-sm sm:grid-cols-3 lg:max-w-2xl">
            <div class="rounded-xl border border-white/10 p-4"><p class="text-xs text-white/35">Inicio</p><p class="mt-2 text-white/75">17 de noviembre de 2026 · desde la publicación</p></div>
            <div class="rounded-xl border border-white/10 p-4"><p class="text-xs text-white/35">Cierre</p><p class="mt-2 text-white/75">29 de noviembre de 2026 · 23:59 h (Argentina)</p></div>
            <div class="rounded-xl border border-white/10 p-4"><p class="text-xs text-white/35">Anuncio</p><p class="mt-2 text-white/75">30 de noviembre de 2026</p></div>
          </div>
        </div>
        <div class="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>Sin obligación de compra. Bases completas disponibles en esta página y desde la publicación oficial.</p>
          <p>Instagram no patrocina, avala ni administra este sorteo.</p>
        </div>
        <div class="mt-10 border-t border-white/10 pt-8">
          <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.26em] text-violet-300">Bases del sorteo</p>
              <h3 class="mt-3 text-2xl font-black tracking-tight">Condiciones de participación</h3>
            </div>
            <p class="max-w-md text-xs leading-relaxed text-white/40">Vigentes para las participaciones realizadas durante el período indicado arriba.</p>
          </div>
          <dl class="grid gap-3 md:grid-cols-2">
            <div v-for="term in contestTerms" :key="term.title" class="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <dt class="text-sm font-semibold text-white/85">{{ term.title }}</dt>
              <dd class="mt-2 text-sm leading-relaxed text-white/50">{{ term.detail }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  </div>
</template>
