<script setup>
import { ArrowRight, Location } from '@element-plus/icons-vue'

defineProps({
  mountain: { type: Object, required: true },
})
</script>

<template>
  <article class="mountain-card">
    <RouterLink :to="`/mountains/${mountain.id}`" class="card-link" :aria-label="`查看${mountain.name}详情`">
      <div class="card-media">
        <img :src="mountain.image" :alt="`${mountain.name}风光`" loading="lazy" />
        <span class="card-badge">{{ mountain.badge }}</span>
        <span class="card-elevation">{{ mountain.elevationText }}</span>
      </div>

      <div class="card-body">
        <div class="card-meta">
          <span>{{ mountain.title }}</span>
          <span class="card-city">
            <el-icon :size="13"><Location /></el-icon>
            {{ mountain.city }}
          </span>
        </div>
        <h3>{{ mountain.name }}</h3>
        <p class="card-tagline">{{ mountain.tagline }}</p>
        <p class="card-summary">{{ mountain.summary }}</p>
        <div class="card-footer">
          <span>查看详情</span>
          <el-icon><ArrowRight /></el-icon>
        </div>
      </div>
    </RouterLink>
  </article>
</template>

<style scoped>
.mountain-card {
  height: 100%;
  border: 1px solid rgba(23, 39, 33, 0.1);
  border-radius: 22px;
  background: #fffdf8;
  overflow: hidden;
  box-shadow: 0 16px 44px rgba(29, 45, 38, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.mountain-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 26px 60px rgba(29, 45, 38, 0.15);
}

.card-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
  text-decoration: none;
}

.card-media {
  position: relative;
  height: 230px;
  overflow: hidden;
}

.card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.mountain-card:hover .card-media img {
  transform: scale(1.06);
}

.card-media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 27, 23, 0.04) 20%, rgba(15, 27, 23, 0.58) 100%);
}

.card-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 1;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(248, 244, 235, 0.9);
  color: var(--ink);
  font-size: 11px;
  backdrop-filter: blur(8px);
}

.card-elevation {
  position: absolute;
  right: 16px;
  bottom: 12px;
  z-index: 1;
  color: #fff;
  font-family: var(--font-serif);
  font-size: 18px;
  letter-spacing: 0.04em;
}

.card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 20px 20px 16px;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: 0.06em;
}

.card-city {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

h3 {
  margin: 10px 0 0;
  font-family: var(--font-serif);
  font-size: 28px;
  letter-spacing: 0.08em;
}

.card-tagline {
  margin: 6px 0 0;
  color: var(--cinnabar);
  font-size: 14px;
}

.card-summary {
  display: -webkit-box;
  margin: 12px 0 16px;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.8;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--line);
  color: var(--jade);
  font-size: 13px;
  font-weight: 600;
}

@media (max-width: 640px) {
  .card-media {
    height: 200px;
  }
}
</style>