<script setup>
// Frise des horaires : la semaine en pastilles, puis la journée de 9h à 19h avec l'heure actuelle
const status = useOpenStatus()

// day : numérotation de Date (0 = dimanche)
const DAYS = [
  { label: 'Lun', day: 1 },
  { label: 'Mar', day: 2 },
  { label: 'Mer', day: 3 },
  { label: 'Jeu', day: 4 },
  { label: 'Ven', day: 5 },
  { label: 'Sam', day: 6 },
  { label: 'Dim', day: 0, closed: true }
]

const pillClass = (d) => {
  const today = status.value?.day === d.day
  if (d.closed) return today ? 'text-white/60 ring-1 ring-white/30' : 'text-white/30 ring-1 ring-white/10'
  return today ? 'bg-brand-500 text-white' : 'bg-white/10 text-white/80'
}
</script>

<template>
  <!-- v-reveal ajoute is-revealed à l'arrivée à l'écran : la barre se remplit à ce moment-là -->
  <div v-reveal class="opening-hours" :style="{ '--progress': status?.progress ?? 0 }">
    <p class="sr-only">{{ HOURS_LABEL }}. Fermé le dimanche.</p>

    <ol class="grid max-w-md grid-cols-7 gap-1.5" aria-hidden="true">
      <li
        v-for="d in DAYS"
        :key="d.label"
        class="rounded-full py-1.5 text-center text-xs font-semibold transition-colors duration-500"
        :class="pillClass(d)"
      >
        {{ d.label }}
      </li>
    </ol>

    <div class="mt-5 max-w-md" aria-hidden="true">
      <div class="relative h-1.5 rounded-full bg-white/10">
        <div class="opening-hours-fill absolute inset-y-0 left-0 rounded-full bg-brand-400" />
        <!-- L'heure actuelle, seulement pendant l'ouverture -->
        <span
          v-if="status?.open"
          class="opening-hours-now absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-4 ring-brand-400/40"
        />
      </div>
      <div class="mt-2 flex justify-between text-xs font-medium text-white/50">
        <span>{{ OPEN_HOUR }}h</span>
        <span>{{ CLOSE_HOUR }}h</span>
      </div>
    </div>

    <p
      v-if="status"
      class="mt-3 inline-flex items-center gap-2 text-sm font-semibold"
      :class="status.open ? 'text-emerald-400' : 'text-white/60'"
    >
      <span class="size-2 rounded-full" :class="status.open ? 'bg-emerald-400' : 'bg-white/40'" />
      {{ status.label }}
    </p>
  </div>
</template>

<style scoped>
.opening-hours-fill,
.opening-hours-now {
  transition: width 1.4s cubic-bezier(0.16, 1, 0.3, 1), left 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.opening-hours-fill {
  width: 0;
}

.opening-hours-now {
  left: 0;
}

.opening-hours.is-revealed .opening-hours-fill {
  width: calc(var(--progress) * 100%);
}

.opening-hours.is-revealed .opening-hours-now {
  left: calc(var(--progress) * 100%);
}

@media (prefers-reduced-motion: reduce) {
  .opening-hours-fill,
  .opening-hours-now {
    transition: none;
  }
}
</style>
