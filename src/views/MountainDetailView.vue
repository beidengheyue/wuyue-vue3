<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Location,
  Star,
  Ticket,
} from '@element-plus/icons-vue'
import { mountains } from '../data/mountains'
import { useMountainStore } from '../stores/mountain'

const route = useRoute()
const store = useMountainStore()

const current = computed(() => store.current)
const currentIndex = computed(() => mountains.findIndex((item) => item.id === current.value?.id))
const nextMountain = computed(() => {
  if (currentIndex.value < 0) return null
  return mountains[(currentIndex.value + 1) % mountains.length]
})

function load() {
  store.loadMountainDetail(route.params.id)
}

watch(
  () => route.params.id,
  () => load(),
  { immediate: true },
)

watch(
  current,
  (value) => {
    if (value) document.title = `${value.name} · ${value.title}｜五岳文旅`
  },
  { immediate: true },
)
</script>

<template>
  <div class="detail-page">
    <section v-if="store.detailLoading" class="loading-hero">
      <div class="container">
        <el-skeleton animated :rows="6" />
      </div>
    </section>

    <section v-else-if="store.detailError || !current" class="empty-state container">
      <el-empty :description="store.detailError || '未找到这座山。'">
        <RouterLink to="/mountains">
          <el-button type="primary">返回五岳览胜</el-button>
        </RouterLink>
      </el-empty>
    </section>

    <template v-else>
      <section class="detail-hero" :style="{ backgroundImage: `url(${current.image})` }">
        <div class="detail-hero-mask"></div>
        <div class="container detail-hero-inner">
          <RouterLink to="/mountains" class="back-link">
            <el-icon><ArrowLeft /></el-icon>
            返回五岳览胜
          </RouterLink>
          <p class="eyebrow">{{ current.en }} · {{ current.title }}</p>
          <h1>{{ current.name }}</h1>
          <p class="hero-tagline">{{ current.tagline }}</p>
          <div class="hero-tags">
            <span>{{ current.badge }}</span>
            <span><el-icon><Location /></el-icon>{{ current.location }}</span>
            <span>{{ current.elevationText }}</span>
          </div>
        </div>
      </section>

      <section class="container detail-layout">
        <main class="detail-main">
          <article class="prose-card">
            <p class="section-label">山岳印象</p>
            <h2>{{ current.tagline }}</h2>
            <p class="lead">{{ current.summary }}</p>

            <div class="quote-box">
              <p>“{{ current.quote }}”</p>
              <span>—— {{ current.quoteAuthor }}</span>
            </div>

            <p class="section-label">文化脉络</p>
            <p class="body-text">{{ current.culture }}</p>

            <p class="section-label">不可错过</p>
            <div class="highlight-grid">
              <div v-for="(spot, index) in current.highlights" :key="spot" class="highlight-item">
                <span>{{ String(index + 1).padStart(2, '0') }}</span>
                <strong>{{ spot }}</strong>
              </div>
            </div>
          </article>

          <div class="next-card">
            <div>
              <p class="section-label">继续探索</p>
              <h3 v-if="nextMountain">下一座：{{ nextMountain.name }} · {{ nextMountain.tagline }}</h3>
            </div>
            <RouterLink v-if="nextMountain" :to="`/mountains/${nextMountain.id}`" class="next-link">
              查看详情
              <el-icon><ArrowRight /></el-icon>
            </RouterLink>
          </div>
        </main>

        <aside class="detail-aside">
          <div class="info-card">
            <p class="section-label">出行信息</p>
            <ul class="info-list">
              <li>
                <span class="info-icon"><el-icon><Location /></el-icon></span>
                <div>
                  <small>位置</small>
                  <strong>{{ current.location }}</strong>
                </div>
              </li>
              <li>
                <span class="info-icon"><el-icon><Calendar /></el-icon></span>
                <div>
                  <small>最佳季节</small>
                  <strong>{{ current.bestSeason }}</strong>
                </div>
              </li>
              <li>
                <span class="info-icon"><el-icon><Clock /></el-icon></span>
                <div>
                  <small>建议时长</small>
                  <strong>{{ current.duration }}</strong>
                </div>
              </li>
              <li>
                <span class="info-icon"><el-icon><Ticket /></el-icon></span>
                <div>
                  <small>参考门票</small>
                  <strong>{{ current.ticket }}</strong>
                </div>
              </li>
              <li>
                <span class="info-icon"><el-icon><Star /></el-icon></span>
                <div>
                  <small>综合评分</small>
                  <strong>{{ current.rating.toFixed(1) }} / 5.0</strong>
                </div>
              </li>
            </ul>
            <p class="info-note">门票与开放信息仅供学习演示，出行前请以景区官方公告为准。</p>
          </div>
        </aside>
      </section>
    </template>
  </div>
</template>

<style scoped>
.loading-hero {
  padding: 150px 0 80px;
  background: #f8f4ea;
}

.empty-state {
  padding: 170px 20px 80px;
}

.detail-hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 560px;
  padding-top: 150px;
  padding-bottom: 64px;
  background-size: cover;
  background-position: center;
  color: #fff;
}

.detail-hero-mask {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(12, 24, 20, 0.88) 0%, rgba(12, 24, 20, 0.54) 55%, rgba(12, 24, 20, 0.16) 100%),
    linear-gradient(0deg, rgba(12, 24, 20, 0.78) 0%, transparent 55%);
}

.detail-hero-inner {
  position: relative;
  z-index: 1;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 36px;
  color: rgba(255, 255, 255, 0.82);
  font-size: 14px;
  text-decoration: none;
}

.back-link:hover {
  color: #fff;
}

.eyebrow {
  margin: 0 0 12px;
  color: #e7cf9d;
  font-size: 12px;
  letter-spacing: 0.24em;
}

h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(54px, 7vw, 92px);
  line-height: 1.1;
  letter-spacing: 0.08em;
}

.hero-tagline {
  margin: 14px 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 18px;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.hero-tags span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  font-size: 13px;
  backdrop-filter: blur(8px);
}

.detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(280px, 0.7fr);
  gap: 28px;
  align-items: start;
  padding-top: 44px;
}

.detail-main {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.prose-card,
.info-card,
.next-card {
  border: 1px solid var(--line);
  border-radius: 22px;
  background: #fffdf8;
  box-shadow: 0 14px 40px rgba(29, 45, 38, 0.06);
}

.prose-card {
  padding: 36px;
}

.section-label {
  margin: 0 0 12px;
  color: var(--cinnabar);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.prose-card h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 32px;
  letter-spacing: 0.04em;
}

.lead {
  margin: 18px 0 0;
  color: var(--ink-soft);
  font-size: 16px;
  line-height: 2;
}

.quote-box {
  margin: 26px 0;
  padding: 20px 24px;
  border-left: 3px solid var(--gold);
  border-radius: 0 14px 14px 0;
  background: #f7f0e1;
}

.quote-box p {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  color: var(--ink);
}

.quote-box span {
  display: block;
  margin-top: 8px;
  color: var(--muted);
  font-size: 12px;
}

.body-text {
  margin: 0 0 28px;
  color: var(--ink-soft);
  font-size: 15px;
  line-height: 2;
}

.highlight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}

.highlight-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #faf6ec;
}

.highlight-item span {
  color: var(--cinnabar);
  font-family: var(--font-serif);
  font-size: 13px;
}

.highlight-item strong {
  font-size: 15px;
}

.next-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 28px;
}

.next-card h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
}

.next-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  color: var(--jade);
  font-weight: 600;
  text-decoration: none;
}

.info-card {
  position: sticky;
  top: 100px;
  padding: 28px;
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.info-list li {
  display: flex;
  gap: 12px;
}

.info-icon {
  display: grid;
  place-items: center;
  flex: 0 0 38px;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: rgba(47, 107, 95, 0.1);
  color: var(--jade);
}

.info-list small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}

.info-list strong {
  display: block;
  margin-top: 3px;
  font-size: 14px;
  line-height: 1.5;
}

.info-note {
  margin: 22px 0 0;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

@media (max-width: 900px) {
  .detail-layout {
    grid-template-columns: 1fr;
  }

  .info-card {
    position: static;
  }
}

@media (max-width: 640px) {
  .detail-hero {
    min-height: 460px;
    padding-bottom: 44px;
  }

  .prose-card {
    padding: 24px 20px;
  }

  .next-card {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>