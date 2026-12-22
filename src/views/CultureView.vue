<script setup>
import PageHero from '../components/PageHero.vue'
import SectionHeading from '../components/SectionHeading.vue'
import { assetUrl, cultureTimeline, mountains } from '../data/mountains'
</script>

<template>
  <div class="culture-page">
    <PageHero
      eyebrow="CULTURE & HERITAGE"
      title="文化脉络"
      description="五岳之所以为“岳”，不止因为高度，更因为它们承载了国家礼制、宗教信仰、文人书写与地方生活。"
      :image="assetUrl('songshan.jpg')"
    />

    <section class="container section">
      <SectionHeading
        eyebrow="FROM RITUAL TO LANDSCAPE"
        title="从国家礼制到山水精神"
        description="沿着时间线看，五岳的文化意义不断叠加：先是四方秩序的象征，后来成为宗教与文人的精神现场，最终沉淀为今天可触摸的遗产。"
      />

      <div class="timeline">
        <article v-for="(item, index) in cultureTimeline" :key="item.era" class="timeline-item">
          <div class="timeline-index">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
          <div class="timeline-content">
            <p class="timeline-era">{{ item.era }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="compare-band">
      <div class="container">
        <SectionHeading
          eyebrow="COMPARE THE FIVE PEAKS"
          title="五岳速览"
          description="把五座山放在同一张表里，海拔、位置、最佳季节和游览时长一目了然。"
        />

        <div class="table-wrap">
          <el-table :data="mountains" stripe style="width: 100%" table-layout="auto">
            <el-table-column label="山岳" min-width="150">
              <template #default="{ row }">
                <div class="mountain-cell">
                  <img :src="row.image" :alt="row.name" />
                  <div>
                    <strong>{{ row.name }}</strong>
                    <small>{{ row.title }}</small>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="province" label="省份" width="90" />
            <el-table-column prop="elevationText" label="海拔" width="110" />
            <el-table-column prop="tagline" label="一句话印象" min-width="190" />
            <el-table-column prop="bestSeason" label="最佳季节" min-width="150" />
            <el-table-column prop="duration" label="建议时长" width="100" />
            <el-table-column label="详情" width="90" fixed="right">
              <template #default="{ row }">
                <RouterLink :to="`/mountains/${row.id}`" class="table-link">查看</RouterLink>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </section>

    <section class="container section">
      <div class="quote-grid">
        <article class="quote-card">
          <p>“五岳归来不看山，黄山归来不看岳。”</p>
          <span>—— 徐霞客（传）</span>
        </article>
        <article class="quote-card">
          <p>“会当凌绝顶，一览众山小。”</p>
          <span>—— 杜甫《望岳》</span>
        </article>
        <article class="quote-card">
          <p>“嵩高维岳，峻极于天。”</p>
          <span>—— 《诗经·大雅》</span>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.section {
  padding-top: 84px;
}

.timeline {
  display: grid;
  gap: 0;
  border-left: 1px solid var(--line-strong);
  margin-left: 24px;
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 76px 1fr;
  gap: 22px;
  padding: 0 0 34px 24px;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -6px;
  top: 10px;
  width: 11px;
  height: 11px;
  border: 3px solid var(--paper);
  border-radius: 50%;
  background: var(--cinnabar);
  box-shadow: 0 0 0 1px var(--cinnabar);
}

.timeline-index span {
  color: var(--cinnabar);
  font-family: var(--font-serif);
  font-size: 26px;
}

.timeline-content {
  padding: 22px 24px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fffdf8;
}

.timeline-era {
  margin: 0 0 6px;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: 0.1em;
}

.timeline-content h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 22px;
}

.timeline-content p:last-child {
  margin: 10px 0 0;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 1.9;
}

.compare-band {
  margin-top: 74px;
  padding: 84px 0;
  background: #f0eadc;
}

.table-wrap {
  padding: 10px;
  border-radius: 20px;
  background: #fffdf8;
  border: 1px solid var(--line);
  overflow-x: auto;
}

.mountain-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mountain-cell img {
  width: 46px;
  height: 46px;
  border-radius: 10px;
  object-fit: cover;
}

.mountain-cell strong,
.mountain-cell small {
  display: block;
}

.mountain-cell strong {
  font-family: var(--font-serif);
  font-size: 16px;
}

.mountain-cell small {
  color: var(--muted);
  font-size: 11px;
}

.table-link {
  color: var(--jade);
  font-weight: 600;
  text-decoration: none;
}

.quote-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.quote-card {
  padding: 26px 24px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fffdf8;
}

.quote-card p {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  line-height: 1.7;
}

.quote-card span {
  display: block;
  margin-top: 14px;
  color: var(--muted);
  font-size: 12px;
}

@media (max-width: 800px) {
  .quote-grid {
    grid-template-columns: 1fr;
  }

  .timeline-item {
    grid-template-columns: 58px 1fr;
    gap: 12px;
    padding-left: 14px;
  }

  .timeline-content {
    padding: 18px;
  }
}
</style>