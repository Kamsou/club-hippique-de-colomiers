<script setup>
// Plan stylisé autour du club, à partir des vraies coordonnées (projection simple, à l'échelle)
const props = defineProps({
  href: { type: String, required: true }
})

const W = 300
const H = 120
const BOUNDS = { west: 1.2, east: 1.47, north: 43.655, south: 43.575 }

const project = (lat, lon) => ({
  x: Math.round(((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * W),
  y: Math.round(((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * H)
})

const CLUB = project(43.6125, 1.3372)
const TOULOUSE = project(43.604, 1.444)

// dx, dy : position de l'étiquette par rapport au point, anchor : alignement du texte
const towns = [
  { name: 'Blagnac', ...project(43.637, 1.39), dx: 0, dy: -7, anchor: 'middle' },
  { name: 'Pibrac', ...project(43.62, 1.285), dx: 0, dy: -7, anchor: 'middle' },
  { name: 'Léguevin', ...project(43.6, 1.233), dx: 0, dy: 15, anchor: 'middle' },
  { name: 'Tournefeuille', ...project(43.585, 1.345), dx: 6, dy: 3, anchor: 'start' }
]

const ROUTE = `M ${CLUB.x} ${CLUB.y} Q ${(CLUB.x + TOULOUSE.x) / 2} ${CLUB.y - 22} ${TOULOUSE.x} ${TOULOUSE.y}`
const LABEL = { x: (CLUB.x + TOULOUSE.x) / 2, y: CLUB.y - 14 }
</script>

<template>
  <a
    :href="props.href"
    target="_blank"
    rel="noopener noreferrer"
    class="club-map group block rounded-2xl bg-white/[0.03] ring-1 ring-white/10 transition-colors hover:bg-white/[0.06]"
    v-reveal
    aria-label="Ouvrir l'itinéraire : le club est à Colomiers, à 15 minutes de Toulouse, près de Blagnac, Pibrac, Léguevin et Tournefeuille"
  >
    <svg :viewBox="`0 0 ${W} ${H}`" class="block w-full h-auto" aria-hidden="true">
      <!-- Communes voisines -->
      <g v-for="t in towns" :key="t.name">
        <circle :cx="t.x" :cy="t.y" r="2.5" class="fill-white/35" />
        <text :x="t.x + t.dx" :y="t.y + t.dy" :text-anchor="t.anchor" class="fill-white/50 text-[10px] font-medium">{{ t.name }}</text>
      </g>

      <!-- Trajet jusqu'à Toulouse, tracé à l'arrivée à l'écran -->
      <path :d="ROUTE" pathLength="1" class="club-map-route fill-none stroke-brand-300" stroke-width="1.5" stroke-linecap="round" />
      <text :x="LABEL.x" :y="LABEL.y - 4" text-anchor="middle" class="club-map-label fill-brand-200 text-[10px] font-semibold">15 min</text>

      <circle :cx="TOULOUSE.x" :cy="TOULOUSE.y" r="4" class="fill-white/70" />
      <text :x="TOULOUSE.x" :y="TOULOUSE.y + 16" text-anchor="middle" class="fill-white/70 text-[11px] font-semibold">Toulouse</text>

      <!-- Le club : point bleu avec une onde -->
      <circle :cx="CLUB.x" :cy="CLUB.y" r="5" class="club-map-pulse fill-brand-400" />
      <circle :cx="CLUB.x" :cy="CLUB.y" r="5" class="fill-brand-400 stroke-ink-950" stroke-width="2" />
      <text :x="CLUB.x - 8" :y="CLUB.y + 4" text-anchor="end" class="fill-white text-[11px] font-semibold">Le club</text>
    </svg>
  </a>
</template>

<style scoped>
.club-map-route {
  stroke-dasharray: 0.02 0.03;
  stroke-dashoffset: 0;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.club-map-label {
  opacity: 0;
  transition: opacity 0.6s 1s;
}

.club-map.is-revealed .club-map-route {
  clip-path: inset(0 0 0 0);
}

.club-map.is-revealed .club-map-label {
  opacity: 1;
}

.club-map-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: club-pulse 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes club-pulse {
  from { transform: scale(1); opacity: 0.6; }
  to { transform: scale(3.2); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .club-map-route,
  .club-map-label {
    transition: none;
  }
  .club-map-pulse {
    animation: none;
    opacity: 0;
  }
}
</style>
