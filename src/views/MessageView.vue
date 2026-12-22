<script setup>
import { onMounted, reactive, ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Delete, Location } from '@element-plus/icons-vue'
import PageHero from '../components/PageHero.vue'
import { assetUrl } from '../data/mountains'
import { useMessageStore } from '../stores/message'

const store = useMessageStore()
const formRef = ref(null)
const page = ref(1)
const pageSize = 3
const form = reactive({
  name: '',
  city: '',
  rating: 5,
  content: '',
})

const rules = {
  name: [
    { required: true, message: '请填写昵称', trigger: 'blur' },
    { min: 2, max: 16, message: '昵称长度为 2—16 个字', trigger: 'blur' },
  ],
  content: [
    { required: true, message: '请写下你的留言', trigger: 'blur' },
    { min: 6, max: 200, message: '留言长度为 6—200 个字', trigger: 'blur' },
  ],
}

function loadMessages() {
  store.loadMessages({ page: page.value, pageSize })
}

function formatDate(value) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

async function submit() {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
  } catch {
    return
  }

  try {
    await store.addMessage({ ...form })
    ElMessage.success('留言已发布')
    formRef.value.resetFields()
    form.rating = 5
    page.value = 1
    await loadMessages()
  } catch (error) {
    ElMessage.error(error.message || '发布失败，请稍后再试。')
  }
}

async function handleDelete(item) {
  try {
    await ElMessageBox.confirm(`确定删除“${item.name}”的这条留言吗？`, '删除留言', {
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      type: 'warning',
    })
  } catch {
    return
  }

  try {
    await store.deleteMessage(item.id)
    ElMessage.success('留言已删除')
    if (store.list.length === 1 && page.value > 1) page.value -= 1
    else await loadMessages()
  } catch (error) {
    ElMessage.error(error.message || '删除失败，请稍后再试。')
  }
}

watch(page, loadMessages)
onMounted(loadMessages)
</script>

<template>
  <div class="message-page">
    <PageHero
      eyebrow="LEAVE A NOTE"
      title="山水留言"
      description="写下你走过的山、想去的山，或者一条给后来者的路线建议。留言通过 RESTful 接口读写，支持表单校验、分页与删除。"
      :image="assetUrl('hengshan.jpg')"
    />

    <section class="container message-layout">
      <div class="form-card">
        <p class="section-label">写一条留言</p>
        <h2>把山风留在字里</h2>

        <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="message-form">
          <div class="form-row">
            <el-form-item label="昵称" prop="name">
              <el-input v-model="form.name" maxlength="16" placeholder="怎么称呼你" />
            </el-form-item>
            <el-form-item label="所在城市" prop="city">
              <el-input v-model="form.city" maxlength="16" placeholder="选填，例如：太原" />
            </el-form-item>
          </div>

          <el-form-item label="推荐指数">
            <el-rate v-model="form.rating" show-text :texts="['不推荐', '一般', '值得一去', '很推荐', '此生必去']" />
          </el-form-item>

          <el-form-item label="留言内容" prop="content">
            <el-input
              v-model="form.content"
              type="textarea"
              :rows="5"
              maxlength="200"
              show-word-limit
              resize="none"
              placeholder="写下你的登山体验、路线建议，或最想对下一座山说的话……"
            />
          </el-form-item>

          <el-button type="primary" size="large" :loading="store.submitting" class="submit-btn" @click="submit">
            发布留言
          </el-button>
        </el-form>
      </div>

      <div class="message-panel">
        <div class="panel-head">
          <div>
            <p class="section-label">最新留言</p>
            <h2>山友说</h2>
          </div>
          <span class="count">共 {{ store.total }} 条</span>
        </div>

        <div v-if="store.error" class="state-box">
          <p>{{ store.error }}</p>
          <el-button type="primary" plain @click="loadMessages">重新加载</el-button>
        </div>

        <div v-else-if="store.loading" class="skeleton-list">
          <el-skeleton v-for="index in pageSize" :key="index" animated :rows="3" />
        </div>

        <template v-else-if="store.list.length">
          <div class="message-list">
            <article v-for="item in store.list" :key="item.id" class="message-item">
              <div class="avatar">{{ item.name.slice(0, 1) }}</div>
              <div class="message-content">
                <div class="message-meta">
                  <div>
                    <strong>{{ item.name }}</strong>
                    <span v-if="item.city" class="city">
                      <el-icon :size="12"><Location /></el-icon>{{ item.city }}
                    </span>
                  </div>
                  <el-button text size="small" :icon="Delete" class="delete-btn" @click="handleDelete(item)">
                    删除
                  </el-button>
                </div>
                <el-rate :model-value="item.rating" disabled size="small" />
                <p>{{ item.content }}</p>
                <time>{{ formatDate(item.createdAt) }}</time>
              </div>
            </article>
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

        <el-empty v-else description="还没有留言，来写第一条吧。" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.message-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 28px;
  align-items: start;
  padding-top: 48px;
}

.form-card,
.message-panel {
  border: 1px solid var(--line);
  border-radius: 22px;
  background: #fffdf8;
  box-shadow: 0 16px 44px rgba(29, 45, 38, 0.07);
}

.form-card {
  position: sticky;
  top: 100px;
  padding: 32px;
}

.section-label {
  margin: 0 0 8px;
  color: var(--cinnabar);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 28px;
  letter-spacing: 0.04em;
}

.message-form {
  margin-top: 24px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.message-form :deep(.el-form-item__label) {
  color: var(--ink-soft);
  font-size: 13px;
}

.submit-btn {
  width: 100%;
  height: 46px;
}

.message-panel {
  padding: 32px;
}

.panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.count {
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(47, 107, 95, 0.1);
  color: var(--jade);
  font-size: 12px;
  white-space: nowrap;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.message-item {
  display: flex;
  gap: 14px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #fbf8f0;
}

.avatar {
  display: grid;
  place-items: center;
  flex: 0 0 42px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--jade);
  color: #fff;
  font-family: var(--font-serif);
  font-size: 18px;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.message-meta strong {
  font-size: 14px;
}

.city {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: 8px;
  color: var(--muted);
  font-size: 12px;
}

.delete-btn {
  color: var(--muted);
}

.delete-btn:hover {
  color: var(--cinnabar);
}

.message-content p {
  margin: 10px 0 8px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 1.8;
  word-break: break-word;
}

.message-content time {
  color: var(--muted);
  font-size: 11px;
}

.pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: 26px;
}

.skeleton-list {
  display: grid;
  gap: 18px;
}

.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 16px;
  color: #9b3b24;
  text-align: center;
}

@media (max-width: 1024px) {
  .message-layout {
    grid-template-columns: 1fr;
  }

  .form-card {
    position: static;
  }
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .form-card,
  .message-panel {
    padding: 24px 20px;
  }
}
</style>