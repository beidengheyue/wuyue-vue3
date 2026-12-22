<script setup>
import { computed } from 'vue'

const props = defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  compact: { type: Boolean, default: false },
})

const imageUrl = computed(() => props.image || `${import.meta.env.BASE_URL}images/taishan.jpg`)
</script>

<template>
  <section class="page-hero" :class="{ compact }" :style="{ backgroundImage: `url(${imageUrl})` }">
    <div class="page-hero-mask"></div>
    <div class="container page-hero-inner">
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
      <p v-if="description" class="page-hero-desc">{{ description }}</p>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 420px;
  padding-top: 140px;
  padding-bottom: 72px;
  background-size: cover;
  background-position: center;
  color: #fff;
  overflow: hidden;
}

.page-hero.compact {
  min-height: 320px;
  padding-bottom: 52px;
}

.page-hero-mask {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(15, 27, 23, 0.88) 0%, rgba(15, 27, 23, 0.5) 55%, rgba(15, 27, 23, 0.2) 100%),
    linear-gradient(0deg, rgba(15, 27, 23, 0.7) 0%, transparent 55%);
}

.page-hero-inner {
  position: relative;
  z-index: 1;
}

.eyebrow {
  margin: 0 0 14px;
  color: #e7cf9d;
  font-size: 12px;
  letter-spacing: 0.26em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(40px, 5.6vw, 68px);
  font-weight: 700;
  letter-spacing: 0.05em;
}

.page-hero-desc {
  max-width: 680px;
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
  line-height: 1.9;
}

@media (max-width: 640px) {
  .page-hero {
    min-height: 360px;
    padding-bottom: 48px;
  }
}
</style>