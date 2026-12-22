<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRight, ChatDotRound, Compass, Location, Monitor, Reading, Star } from '@element-plus/icons-vue'
import { mountains as fallbackMountains } from '../data/mountains'
import { useMountainStore } from '../stores/mountain'
import MountainCard from '../components/MountainCard.vue'
import SectionHeading from '../components/SectionHeading.vue'

const store = useMountainStore()
const activeSlide = ref(0)
let timer = null

const displayMountains = computed(() => (store.list.length ? store.list : fallbackMountains))
const currentHero = computed(() => displayMountains.value[activeSlide.value] || displayMountains.value[0])

const features = [
  {
    icon: Compass,
    title: '五岳导览',
    text: '五座名山的基础信息、核心景点与路线建议集中呈现，快速建立整体认知。',
  },
  {
    icon: Reading,
    title: '文化脉络',
    text: '从封禅祭祀到书院碑刻，用时间线串起五岳背后的礼制、宗教与文脉。',
  },
  {
    icon: ChatDotRound,
    title: '山水留言',
    text: '留言表单支持校验、分页、Loading 与错误处理，数据通过 RESTful 接口读写。',
  },
  {
    icon: Monitor,
    title: '响应式体验',
    text: '桌面端与移动端自适应布局，导航、卡片与表单在小屏下依然清晰易用。',
  },
]

const stats = [
  { value: '5', label: '座文化名山' },
  { value: '2000+', label: '年祭祀与游览史' },
  { value: '25+', label: '核心景点与古迹' },
  { value: '4.8', label: '综合游览评分' },
]

function goSlide(index) {
  activeSlide.value = index
  restartTimer()
}

function nextSlide() {
  activeSlide.value = (activeSlide.value + 1) % displayMountains.value.length
}

function restartTimer() {
  if (timer) clearInterval(timer)
  timer = setInterval(nextSlide, 5600)
}

onMounted(async () => {
  await store.loadMountains({ page: 1, pageSize: 10 })
  restartTimer()
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="home-page">
    <section class="hero">
      <div
        v-for="(item, index) in displayMountains"
        :key="item.id"
        class="hero-bg"
        :class="{ 'is-active': index === activeSlide }"
        :style="{ backgroundImage: `url(${item.image})` }"
      ></div>
      <div class="hero-mask"></div>

      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="hero-eyebrow">FIVE SACRED MOUNTAINS · CHINA</p>
          <h1>五岳归来<br /><em>不看山</em></h1>
          <p class="hero-desc">
            从东岳泰山的旭日，到西岳华山的险峰；从南岳衡山的烟云，到北岳恒山的悬空古寺，再到中岳嵩山的禅武文脉。
          </p>
          <div class="hero-actions">
            <RouterLink to="/mountains" class="btn btn-primary">
              探索五岳
              <el-icon><ArrowRight /></el-icon>
            </RouterLink>
            <RouterLink to="/culture" class="btn btn-ghost">读文化脉络</RouterLink>
          </div>
        </div>

        <aside class="hero-feature-card">
          <p class="feature-kicker">正在浏览 · {{ String(activeSlide + 1).padStart(2, '0') }} / {{ String(displayMountains.length).padStart(2, '0') }}</p>
          <h2>{{ currentHero.title }}</h2>
          <p class="feature-tagline">{{ currentHero.tagline }}</p>
          <div class="feature-meta">
            <span><el-icon><Location /></el-icon>{{ currentHero.city }}</span>
            <span>{{ currentHero.elevationText }}</span>
          </div>
          <RouterLink :to="`/mountains/${currentHero.id}`" class="feature-link">
            查看 {{ currentHero.name }} 详情
            <el-icon><ArrowRight /></el-icon>
          </RouterLink>
        </aside>
      </div>

      <div class="container hero-bottom">
        <div class="hero-dots" role="tablist" aria-label="五岳轮播">
          <button
            v-for="(item, index) in displayMountains"
            :key="item.id"
            type="button"
            class="hero-dot"
            :class="{ 'is-active': index === activeSlide }"
            :aria-label="`切换到${item.name}`"
            @click="goSlide(index)"
          >
            <span>{{ item.name }}</span>
          </button>
        </div>
        <span class="hero-scroll">SCROLL TO EXPLORE</span>
      </div>
    </section>

    <section class="container stats-strip">
      <div v-for="item in stats" :key="item.label" class="stat-item">
        <strong>{{ item.value }}</strong>
        <span>{{ item.label }}</span>
      </div>
    </section>

    <section class="section container">
      <SectionHeading
        eyebrow="EXPLORE THE FIVE PEAKS"
        title="五岳览胜"
        description="每一座山都有自己的性格：泰山雄、华山险、衡山秀、恒山奇、嵩山古。先认识它们，再决定从哪里出发。"
      />
      <div v-if="store.error" class="inline-error">
        {{ store.error }}
        <button type="button" @click="store.loadMountains({ page: 1, pageSize: 10 })">重新加载</button>
      </div>
      <div v-else class="mountain-grid">
        <MountainCard v-for="item in displayMountains" :key="item.id" :mountain="item" />
      </div>
    </section>

    <section class="culture-band">
      <div class="container culture-grid">
        <div class="culture-copy">
          <SectionHeading
            eyebrow="CULTURAL TIMELINE"
            title="一条山路，半部中国史"
            description="五岳不只是五座山，更是国家礼制、宗教传播、文人书写与地方生活的交汇点。"
          />
          <RouterLink to="/culture" class="btn btn-light">
            进入文化脉络
            <el-icon><ArrowRight /></el-icon>
          </RouterLink>
        </div>
        <div class="culture-cards">
          <div class="culture-card">
            <span>01</span>
            <h3>礼制</h3>
            <p>封禅祭祀与五岳制度，让山岳成为国家秩序的一部分。</p>
          </div>
          <div class="culture-card">
            <span>02</span>
            <h3>文脉</h3>
            <p>书院、碑刻与诗词，把登临体验沉淀为可读的文化文本。</p>
          </div>
          <div class="culture-card">
            <span>03</span>
            <h3>山居</h3>
            <p>古建、寺院与道观依山就势，形成独特的山地营造智慧。</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section container">
      <SectionHeading
        eyebrow="PLATFORM FEATURES"
        title="这个项目做了什么"
        description="基于 Vue 3 单页应用架构，把静态文旅站点升级为可路由、可交互、可维护的前端应用。"
        align="center"
      />
      <div class="feature-grid">
        <div v-for="item in features" :key="item.title" class="feature-item">
          <span class="feature-icon"><el-icon :size="22"><component :is="item.icon" /></el-icon></span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </div>
      </div>
    </section>

    <section class="container cta-band">
      <div>
        <p class="eyebrow">YOUR NEXT JOURNEY</p>
        <h2>下一站，从哪一座山开始？</h2>
      </div>
      <RouterLink to="/mountains" class="btn btn-primary">
        查看全部五岳
        <el-icon><ArrowRight /></el-icon>
      </RouterLink>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  overflow: hidden;
}

.hero {
  position: relative;
  min-height: 94vh;
  padding-top: 160px;
  padding-bottom: 70px;
  color: #fff;
  overflow: hidden;
  background: #12201a;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transform: scale(1.04);
  transition: opacity 1.2s ease, transform 6s ease;
}

.hero-bg.is-active {
  opacity: 1;
  transform: scale(1);
}

.hero-mask {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(12, 24, 20, 0.9) 0%, rgba(12, 24, 20, 0.58) 48%, rgba(12, 24, 20, 0.18) 100%),
    linear-gradient(0deg, rgba(12, 24, 20, 0.72) 0%, transparent 48%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) 360px;
  gap: 48px;
  align-items: end;
  min-height: 60vh;
}

.hero-eyebrow {
  margin: 0 0 18px;
  color: #e7cf9d;
  font-size: 12px;
  letter-spacing: 0.3em;
}

.hero-copy h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(58px, 8vw, 104px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: 0.04em;
  text-shadow: 0 10px 36px rgba(0, 0, 0, 0.25);
}

.hero-copy h1 em {
  color: #e7cf9d;
  font-style: normal;
}

.hero-desc {
  max-width: 620px;
  margin: 24px 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 16px;
  line-height: 1.95;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 24px;
  border-radius: 999px;
  font-size: 15px;
  text-decoration: none;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: var(--cinnabar);
  color: #fff;
  box-shadow: 0 14px 30px rgba(151, 55, 34, 0.32);
}

.btn-primary:hover {
  background: #b84c31;
}

.btn-ghost {
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: #fff;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(8px);
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.16);
}

.btn-light {
  background: #f8f4ea;
  color: var(--ink);
}

.btn-light:hover {
  background: #fff;
}

.hero-feature-card {
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 22px;
  background: rgba(18, 34, 27, 0.52);
  backdrop-filter: blur(14px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.26);
}

.feature-kicker {
  margin: 0 0 14px;
  color: #e7cf9d;
  font-size: 11px;
  letter-spacing: 0.12em;
}

.hero-feature-card h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 34px;
  letter-spacing: 0.08em;
}

.feature-tagline {
  margin: 8px 0 20px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 14px;
}

.feature-meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
}

.feature-meta span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.feature-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18px;
  color: #fff;
  font-size: 14px;
  text-decoration: none;
}

.feature-link:hover {
  color: #e7cf9d;
}

.hero-bottom {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 78px;
}

.hero-dots {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.hero-dot {
  padding: 8px 14px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.hero-dot:hover {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.6);
}

.hero-dot.is-active {
  background: #f8f4ea;
  color: var(--ink);
  border-color: transparent;
}

.hero-scroll {
  color: rgba(255, 255, 255, 0.5);
  font-size: 10px;
  letter-spacing: 0.24em;
}

.stats-strip {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: -34px;
  border-radius: 22px;
  background: #fffdf8;
  box-shadow: 0 18px 50px rgba(30, 45, 37, 0.12);
  overflow: hidden;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 24px 28px;
  border-right: 1px solid var(--line);
}

.stat-item:last-child {
  border-right: 0;
}

.stat-item strong {
  font-family: var(--font-serif);
  font-size: 30px;
  color: var(--jade);
}

.stat-item span {
  color: var(--muted);
  font-size: 13px;
}

.section {
  padding-top: 88px;
  padding-bottom: 12px;
}

.mountain-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.mountain-grid > :nth-child(4),
.mountain-grid > :nth-child(5) {
  transform: translateY(0);
}

.inline-error {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  border: 1px solid #e9c4b8;
  border-radius: 14px;
  background: #fff4ef;
  color: #9b3b24;
}

.inline-error button {
  border: 0;
  background: transparent;
  color: #9b3b24;
  font-weight: 600;
  cursor: pointer;
}

.culture-band {
  margin-top: 96px;
  padding: 88px 0;
  background:
    radial-gradient(circle at 80% 16%, rgba(200, 164, 92, 0.18), transparent 34%),
    #1a2f27;
  color: #fff;
}

.culture-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 60px;
  align-items: center;
}

.culture-band :deep(.section-heading h2) {
  color: #fff;
}

.culture-band :deep(.section-heading .description) {
  color: rgba(255, 255, 255, 0.7);
}

.culture-band :deep(.section-heading .eyebrow) {
  color: #e7cf9d;
}

.culture-cards {
  display: grid;
  gap: 14px;
}

.culture-card {
  display: grid;
  grid-template-columns: 48px 1fr;
  column-gap: 16px;
  padding: 20px 22px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.04);
}

.culture-card span {
  grid-row: span 2;
  color: #e7cf9d;
  font-family: var(--font-serif);
  font-size: 22px;
}

.culture-card h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  letter-spacing: 0.08em;
}

.culture-card p {
  margin: 5px 0 0;
  color: rgba(255, 255, 255, 0.65);
  font-size: 13px;
  line-height: 1.7;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.feature-item {
  padding: 26px 22px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fffdf8;
}

.feature-icon {
  display: inline-grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: rgba(47, 107, 95, 0.1);
  color: var(--jade);
}

.feature-item h3 {
  margin: 18px 0 8px;
  font-family: var(--font-serif);
  font-size: 19px;
}

.feature-item p {
  margin: 0;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.8;
}

.cta-band {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  margin-top: 88px;
  padding: 42px 48px;
  border-radius: 24px;
  background: linear-gradient(120deg, #f1e8d8, #fbf7ef);
  border: 1px solid rgba(200, 164, 92, 0.3);
}

.cta-band .eyebrow {
  margin: 0 0 8px;
  color: var(--cinnabar);
  font-size: 11px;
  letter-spacing: 0.2em;
}

.cta-band h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(24px, 3.4vw, 36px);
}

@media (max-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1fr;
  }

  .hero-feature-card {
    max-width: 420px;
  }

  .mountain-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .culture-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 720px) {
  .hero {
    min-height: auto;
    padding-top: 132px;
    padding-bottom: 80px;
  }

  .hero-inner {
    min-height: auto;
  }

  .hero-feature-card {
    display: none;
  }

  .hero-bottom {
    margin-top: 48px;
  }

  .hero-scroll {
    display: none;
  }

  .stats-strip {
    grid-template-columns: repeat(2, 1fr);
    margin-top: -28px;
  }

  .stat-item {
    padding: 18px;
  }

  .stat-item:nth-child(2) {
    border-right: 0;
  }

  .stat-item:nth-child(1),
  .stat-item:nth-child(2) {
    border-bottom: 1px solid var(--line);
  }

  .mountain-grid,
  .feature-grid {
    grid-template-columns: 1fr;
  }

  .cta-band {
    flex-direction: column;
    align-items: flex-start;
    padding: 30px 24px;
  }
}
</style>