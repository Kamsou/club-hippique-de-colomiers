<script setup>
const props = defineProps({
  image: { type: Object, required: true }
})

const status = useOpenStatus()

// Repères pratiques en bas du hero, sur grand écran uniquement
const facts = [
  { label: 'Horaires', value: HOURS_LABEL },
  { label: 'Adresse', value: 'Chemin de Saint Jean, Colomiers', href: MAPS_URL }
]
const parallax = ref(0)

const onScroll = () => {
  // Parallaxe uniquement sur grand écran : sur mobile la photo est un bloc à part
  if (window.innerWidth >= 768 && window.scrollY < window.innerHeight) parallax.value = window.scrollY
}

// Le point bleu est calé sur le i de Syne : on ne l'affiche qu'une fois la police chargée,
// sinon il tomberait à côté du i de la police de secours
const fontReady = ref(false)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.fonts.load('400 1em Syne')
    .then(() => { fontReady.value = document.fonts.check('400 1em Syne') })
    .catch(() => {})
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <!-- Mobile : photo en haut, texte dessous. Ordinateur : texte posé à gauche de la photo -->
  <!-- Ordinateur : le hero dépasse l'écran de 5rem, la courbe de la section suivante reste sous la ligne de flottaison -->
  <section id="top" class="relative flex flex-col overflow-hidden bg-ink-950 text-white md:block md:h-[calc(100svh+5rem)] md:min-h-[calc(640px+5rem)]">
    <!-- Photo retournée : le poney se place à droite et regarde vers le titre -->
    <div
      class="relative h-[50svh] min-h-[320px] overflow-hidden will-change-transform md:overflow-visible md:absolute md:inset-0 md:bottom-20 md:left-[22%] md:h-auto md:min-h-0 md:[mask-image:linear-gradient(to_right,transparent,black_40%)]"
      :style="{ transform: `translate3d(0, ${parallax * 0.35}px, 0)` }"
    >
      <div class="absolute inset-0 -scale-x-100">
        <img
          :src="props.image.src"
          :srcset="props.image.srcset"
          :sizes="props.image.sizes"
          :alt="props.image.alt"
          width="2400"
          height="1600"
          fetchpriority="high"
          decoding="async"
          class="absolute inset-0 size-full object-cover object-[72%_15%] md:object-[50%_12%] hero-zoom"
        >
      </div>
      <!-- Mobile : haut assombri pour le logo, bas fondu dans le bleu nuit -->
      <div class="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-transparent to-ink-950 md:hidden" />
    </div>
    <div class="absolute inset-0 bottom-20 hidden md:block bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950/80" />
    <div class="absolute inset-y-0 left-0 hidden md:block w-[60%] bg-gradient-to-r from-ink-950 via-ink-950/85 to-transparent" />

    <!-- Même gabarit que l'en-tête (max-w-6xl) pour que le texte s'aligne sur le logo -->
    <div class="relative z-10 -mt-8 flex flex-col px-5 pb-14 md:mt-0 md:h-full md:px-6 md:pt-28 md:pb-[7rem]">
      <div class="flex flex-col md:mx-auto md:w-full md:max-w-6xl md:flex-1 md:px-2">
        <div class="flex flex-col md:my-auto">
          <!-- Statut d'ouverture en direct : sous les boutons sur mobile, au-dessus du titre sur ordinateur -->
          <ClientOnly>
            <div
              v-if="status"
              class="hero-in [animation-delay:150ms] order-last mt-6 md:order-none md:mt-0 md:mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/20 px-3.5 py-1.5 text-xs font-semibold"
            >
              <span class="relative flex size-2">
                <span v-if="status.open" class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span class="relative inline-flex size-2 rounded-full" :class="status.open ? 'bg-emerald-400' : 'bg-white/40'" />
              </span>
              {{ status.label }}
            </div>
          </ClientOnly>

          <!-- Titre en bloc justifié : « Club Hippique de » est dimensionné pour faire
               exactement la largeur de « Colomiers » (rapport mesuré sur Syne : 0,577) -->
          <h1 class="hero-title w-fit font-display leading-none">
            <span class="hero-in [animation-delay:250ms] block hero-title-prefix text-brand-200">
              Club Hippique de
            </span>
            <span class="hero-in [animation-delay:400ms] block hero-title-main">
              Colom<span class="relative">i<span class="hero-dot" :class="{ 'is-ready': fontReady }" aria-hidden="true" /></span>ers
            </span>
          </h1>

          <div class="mt-6 md:mt-8 flex flex-col gap-6 md:gap-8">
            <p class="hero-in [animation-delay:600ms] max-w-md text-base md:text-lg text-white/80 leading-relaxed text-pretty">
              Un centre équestre familial à 15 minutes de Toulouse, pour progresser
              à cheval du premier galop aux concours.
            </p>

            <div class="hero-in [animation-delay:750ms] flex flex-col gap-3">
              <div class="flex items-center gap-3">
                <button
                  type="button"
                  class="group inline-flex items-center gap-3 rounded-full bg-brand-500 pl-6 pr-2 py-2 text-sm font-bold text-white transition-colors duration-300 hover:bg-brand-400 cursor-pointer"
                  @click="scrollToSection('formule', $event)"
                >
                  Trouver ma formule
                  <span class="size-9 rounded-full bg-white text-brand-600 flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <UIcon name="i-ph-arrow-right-bold" class="size-4" />
                  </span>
                </button>
                <!-- Mobile : simple bouton rond à côté du principal -->
                <a
                  href="tel:0684809703"
                  aria-label="Appeler le club"
                  class="inline-flex size-[52px] items-center justify-center gap-2 rounded-full text-sm font-semibold ring-1 ring-white/30 hover:bg-white/10 transition-colors md:size-auto md:px-6 md:py-4"
                >
                  <UIcon name="i-ph-phone-duotone" class="size-5" />
                  <span class="hidden md:inline">Appeler le club</span>
                </a>
              </div>
              <p class="text-sm text-white/60">Une seule question pour trouver le cours adapté.</p>
            </div>
          </div>
        </div>

        <div class="hero-in [animation-delay:900ms] hidden md:flex items-center gap-10 border-t border-white/15 pt-5">
          <!-- Repères masqués sur les écrans trop bas pour ne pas écraser le titre -->
          <ul class="hero-facts flex-1 grid-cols-2 gap-8">
            <li v-for="fact in facts" :key="fact.label">
              <component
                :is="fact.href ? 'a' : 'div'"
                :href="fact.href"
                :target="fact.href ? '_blank' : undefined"
                :rel="fact.href ? 'noopener noreferrer' : undefined"
                class="group flex"
              >
                <span class="flex flex-col gap-0.5">
                  <span class="text-xs text-white/50">{{ fact.label }}</span>
                  <span
                    class="text-sm font-semibold text-white/90"
                    :class="fact.href && 'underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-white'"
                  >{{ fact.value }}</span>
                </span>
              </component>
            </li>
          </ul>

          <button
            type="button"
            class="group ml-auto inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-white/90 transition-colors hover:text-white cursor-pointer"
            @click="scrollToSection('presentation', $event)"
          >
            Découvrir le club
            <span class="flex size-11 items-center justify-center rounded-full ring-1 ring-white/30 transition-colors group-hover:bg-white group-hover:text-ink-950">
              <UIcon name="i-ph-arrow-down-bold" class="size-4 scroll-cue" />
            </span>
          </button>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
@keyframes hero-in {
  from {
    opacity: 0;
    transform: translateY(40px);
    filter: blur(8px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

.hero-in {
  opacity: 0;
  animation: hero-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes hero-zoom {
  from { transform: scale(1.15); }
  to { transform: scale(1.02); }
}

.hero-zoom {
  animation: hero-zoom 10s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Titre : une seule taille de référence, la première ligne en découle */
.hero-title {
  --title: clamp(3rem, 15vw, 5rem);
}

@media (min-width: 768px) {
  .hero-title {
    --title: clamp(4.5rem, 7.5vw, 7.5rem);
  }
}

.hero-title-prefix {
  font-size: calc(var(--title) * 0.577);
  letter-spacing: -0.02em;
  margin-left: -0.04em;
  margin-bottom: calc(var(--title) * 0.08);
}

.hero-title-main {
  font-size: var(--title);
  letter-spacing: -0.03em;
  line-height: 0.9;
  margin-left: -0.04em;
}

/* Le point du i devient un rond bleu qui tombe en place, comme un petit galop */
.hero-dot {
  /* Centré sur le point carré du i de Syne (mesuré : 0,11em du bord, 0,27em du haut, 0,105em de côté)
     et assez grand pour le recouvrir entièrement */
  position: absolute;
  left: 0.11em;
  top: 0.27em;
  width: 0.17em;
  height: 0.17em;
  border-radius: 9999px;
  background: var(--color-brand-400);
  translate: -50% -50%;
  opacity: 0;
}

.hero-dot.is-ready {
  animation: hero-dot 1s cubic-bezier(0.3, 0, 0.3, 1) 1.1s forwards;
}

@keyframes hero-dot {
  0% { opacity: 0; transform: translateY(-1.2em); }
  45% { opacity: 1; transform: none; }
  65% { transform: translateY(-0.18em); }
  82% { transform: none; }
  91% { transform: translateY(-0.05em); }
  100% { opacity: 1; transform: none; }
}

/* Flèche qui invite à faire défiler */
@keyframes scroll-cue {
  0%, 100% { transform: translateY(-2px); }
  50% { transform: translateY(3px); }
}

.scroll-cue {
  animation: scroll-cue 1.8s ease-in-out infinite;
}

/* Repères affichés seulement sur un écran assez large et assez haut */
.hero-facts {
  display: none;
}

@media (min-width: 768px) and (min-height: 720px) {
  .hero-facts {
    display: grid;
  }
}

/* Assez de place : chaque repère tient sur une ligne */
@media (min-width: 1280px) and (min-height: 720px) {
  .hero-facts {
    display: flex;
    gap: 3rem;
  }

  .hero-facts li {
    white-space: nowrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-in,
  .hero-zoom,
  .scroll-cue,
  .hero-dot {
    animation: none;
    opacity: 1;
  }
}
</style>
