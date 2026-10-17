<script setup>
// Tout replié au départ : la liste tient sur un écran mobile, et rien ne bouge au chargement
const open = ref(-1)

// Si la réponse s'ouvre sous le bas de l'écran, on la fait apparaître (après l'animation d'ouverture)
const toggle = (i) => {
  open.value = open.value === i ? -1 : i
  if (open.value !== i) return
  setTimeout(() => bringIntoView(document.getElementById(`faq-item-${i}`)), 320)
}
</script>

<template>
  <section id="faq" class="px-5 md:px-10 pt-16 md:pt-28 pb-24 md:pb-36">
    <!-- Ordinateur : titre et aide à gauche, questions à droite. Mobile : titre, questions, puis aide -->
    <div class="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] lg:grid-rows-[auto_1fr] gap-x-16 gap-y-8 lg:gap-y-5">
      <h2 v-reveal="80" class="font-display text-4xl md:text-5xl tracking-[-0.03em] leading-[1.02] text-ink-900 lg:col-start-1 lg:row-start-1">
        Questions <span class="text-brand-500">fréquentes</span>
      </h2>

      <div v-reveal="150" class="flex flex-col gap-2 lg:col-start-2 lg:row-start-1 lg:row-span-2">
        <div
          v-for="(item, i) in faqItems"
          :id="`faq-item-${i}`"
          :key="item.q"
          class="rounded-2xl bg-white ring-1 ring-ink-900/5 transition-shadow duration-300"
          :class="{ 'shadow-[0_20px_40px_-24px_rgba(6,20,27,0.3)]': open === i }"
        >
          <h3>
            <button
              :id="`faq-q-${i}`"
              type="button"
              class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink-900 cursor-pointer"
              :aria-expanded="open === i"
              :aria-controls="`faq-a-${i}`"
              @click="toggle(i)"
            >
              {{ item.q }}
              <span
                class="size-8 shrink-0 rounded-full flex items-center justify-center transition-all duration-300"
                :class="open === i ? 'bg-brand-500 text-white rotate-45' : 'bg-brand-50 text-brand-600'"
              >
                <UIcon name="i-ph-plus-bold" class="size-4" />
              </span>
            </button>
          </h3>
          <!-- Réponse toujours présente dans le HTML pour le référencement -->
          <div
            :id="`faq-a-${i}`"
            role="region"
            :aria-labelledby="`faq-q-${i}`"
            class="grid transition-[grid-template-rows] duration-300 ease-out"
            :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
          >
            <p class="overflow-hidden px-5 text-ink-900/70 leading-relaxed" :class="open === i ? 'pb-5' : ''">
              {{ item.a }}
            </p>
          </div>
        </div>
      </div>

      <div class="lg:col-start-1 lg:row-start-2 lg:self-start">
        <p v-reveal="120" class="text-ink-900/65 max-w-sm">
          Pas trouvé votre réponse&nbsp;? On vous répond avec plaisir.
        </p>
        <div v-reveal="140" class="mt-5 lg:mt-8 flex flex-wrap gap-3">
          <a
            href="tel:0684809703"
            class="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
          >
            <UIcon name="i-ph-phone-duotone" class="size-5" />
            06 84 80 97 03
          </a>
          <a
            href="#contact"
            class="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ink-900 ring-1 ring-ink-900/15 transition-colors hover:bg-ink-900/5"
            @click="scrollToSection('contact', $event)"
          >
            Écrire un message
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
