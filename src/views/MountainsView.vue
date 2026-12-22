<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Refresh, Search } from '@element-plus/icons-vue'
import PageHero from '../components/PageHero.vue'
import MountainCard from '../components/MountainCard.vue'
import { assetUrl } from '../data/mountains'
import { useMountainStore } from '../stores/mountain'

const store = useMountainStore()
const keyword = ref('')
const province = ref('')
const sort = ref('default')
const page = ref(1)
const pageSize = 3

const provinces = ['山东', '陕西', '湖南', '山西', '河南']
let debounceTimer = null

function load() {
  store.loadMountains({
    keyword: keyword.value,
    province: province.value,
    sort: sort.value,
    page: page.value,
    pageSize,
  })
}

function resetFilters() {
  keyword.value = ''
  province.value = ''
  sort.value = 'default'
  page.value = 1
}

watch([keyword, province, sort], () => {
  page.value = 1
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(load, 280)
})

watch(page, load)

onMounted(load)
onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer)
})
</script>

<template>
  <div class="mountains-page">
    <PageHero
      eyebrow="FIVE SACRED MOUNTAINS"
      title="五岳览胜"
      description="泰山雄、华山险、衡山秀、恒山奇、嵩山古。按省份、关键词或海拔快速筛选，找到下一座想出发的山。"
      :image="assetUrl('huashan.jpg')"
    />

    <section class="container list-section">
      <div class="toolbar">
        <div class="search-box">
          <el-input
            v-model="keyword"
            size="large"
            clearable
            placeholder="搜索山名、城市、景点或文化关键词"
            :prefix-icon="Search"
          />
        </div>

        <el-select v-model="province" size="large" clearable placeholder="按省份筛选" class="filter-select">
          <el-option v-for="item in provinces" :key="item" :label="item" :value="item" />
        </el-select>

        <el-select v-model="sort" size="large" class="filter-select">
          <el-option label="默认排序" value="default" />
          <el-option label="按海拔从高到低" value="elevation" />
          <el-option label="按评分从高到低" value="rating" />
        </el-select>

        <el-button size="large" :icon="Refresh" @click="resetFilters">重置</el-button>
      </div>

      <div class="result-meta">
        <span>共找到 <strong>{{ store.total }}</strong> 座名山</span>
        <span v-if="keyword || province">当前筛选：{{ keyword || '全部关键词' }} · {{ province || '全部省份' }}</span>
      </div>

      <div v-if="store.error" class="state-card error-card">
        <p>{{ store.error }}</p>
        <el-button type="primary" @click="load">重新加载</el-button>
      </div>

      <div v-else-if="store.loading" class="card-grid">
        <div v-for="index in pageSize" :key="index" class="skeleton-card">
          <el-skeleton animated>
            <template #template>
              <el-skeleton-item variant="image" style="width: 100%; height: 230px" />
              <div style="padding: 20px">
                <el-skeleton-item variant="text" style="width: 35%" />
                <el-skeleton-item variant="h3" style="width: 42%; margin-top: 16px" />
                <el-skeleton-item variant="text" style="width: 72%; margin-top: 14px" />
                <el-skeleton-item variant="text" style="width: 100%; margin-top: 18px" />
                <el-skeleton-item variant="text" style="width: 88%; margin-top: 8px" />
              </div>
            </template>
          </el-skeleton>
        </div>
      </div>

      <template v-else-if="store.list.length">
        <div class="card-grid">
          <MountainCard v-for="item in store.list" :key="item.id" :mountain="item" />
        </div>
        <div class="pagination-wrap">
          <el-pagination
            v-model:current-page="page"
            background
            layout="prev, pager, next"
            :page-size="pageSize"
            :total="store.total"
          />
        </div>
      </template>

      <div v-else class="state-card">
        <el-empty description="没有找到匹配的名山，换个关键词试试。" />
        <el-button @click="resetFilters">清空筛选</el-button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.list-section {
  padding-top: 52px;
}

.toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(150px, 0.55fr) minmax(170px, 0.65fr) auto;
  gap: 12px;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fffdf8;
  box-shadow: 0 14px 38px rgba(29, 45, 38, 0.06);
}

.filter-select {
  width: 100%;
}

.result-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  margin: 22px 4px;
  color: var(--muted);
  font-size: 13px;
}

.result-meta strong {
  color: var(--jade);
  font-size: 16px;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.skeleton-card {
  border: 1px solid var(--line);
  border-radius: 22px;
  background: #fffdf8;
  overflow: hidden;
}

.pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: 42px;
}

.state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 56px 20px;
  border: 1px dashed var(--line-strong);
  border-radius: 20px;
  background: #fffdf8;
  text-align: center;
  color: var(--muted);
}

.error-card p {
  margin: 0;
  color: #9b3b24;
}

@media (max-width: 900px) {
  .toolbar {
    grid-template-columns: 1fr 1fr;
  }

  .search-box {
    grid-column: 1 / -1;
  }

  .card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .toolbar {
    grid-template-columns: 1fr;
  }

  .card-grid {
    grid-template-columns: 1fr;
  }

  .result-meta {
    flex-direction: column;
  }
}
</style>