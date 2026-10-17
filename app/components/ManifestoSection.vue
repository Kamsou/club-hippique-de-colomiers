<script setup>
// Arguments tirés de la FAQ et des tarifs. Les formules (âges, jours, stages) sont détaillées
// dans Activités juste en dessous : ne pas les répéter ici
const reasons = [
  {
    icon: 'i-ph-certificate-duotone',
    title: 'Une équipe diplômée',
    text: 'Des moniteurs passionnés qui accompagnent chaque cavalier à son rythme.'
  },
  {
    icon: 'i-ph-package-duotone',
    title: 'Matériel fourni',
    text: 'Pas besoin d\'investir pour commencer, le club fournit le matériel.'
  },
  {
    icon: 'i-ph-users-three-duotone',
    title: 'Tarif famille',
    text: '20 % de réduction sur la cotisation pour les membres d\'une même famille.'
  }
]
</script>

<template>
  <!-- Remonte sur le bas du hero : son bord arrondi apparaît dès qu'on commence à défiler -->
  <section id="presentation" class="relative z-10 -mt-8 md:-mt-20 rounded-t-[2.5rem] md:rounded-t-[4rem] bg-sand-50 px-5 md:px-10 pt-16 md:pt-28 pb-4 md:pb-6">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <h2 v-reveal class="font-display text-4xl md:text-5xl tracking-[-0.03em] leading-[1.02] text-ink-900">
          Pourquoi monter <span class="text-brand-500">chez nous</span>&nbsp;?
        </h2>

        <div class="grid grid-cols-2 gap-x-6 lg:w-[22rem]">
          <StatCounter v-reveal="100" :value="15" suffix="+" label="Années d'expérience" />
          <StatCounter v-reveal="200" :value="200" suffix="+" label="Cavaliers formés" />
        </div>
      </div>

      <!-- Simples repères, volontairement pas en cartes : seules les activités en dessous sont cliquables -->
      <!-- Mobile : icône à gauche du texte pour garder la liste courte -->
      <ul class="mt-10 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-5 sm:gap-y-8">
        <li
          v-for="(reason, i) in reasons"
          :key="reason.title"
          v-reveal="(i + 1) * 80"
          class="flex gap-4 border-t border-ink-900/15 pt-4 sm:block sm:pt-5"
        >
          <UIcon :name="reason.icon" class="mt-0.5 size-6 shrink-0 text-brand-500 sm:mt-0 sm:size-7" aria-hidden="true" />
          <div>
            <h3 class="font-display text-lg sm:mt-4 sm:text-xl tracking-[-0.02em] text-ink-900">{{ reason.title }}</h3>
            <p class="mt-1 sm:mt-2 text-sm leading-relaxed text-ink-900/65">{{ reason.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
