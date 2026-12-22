<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Close, Menu as MenuIcon } from '@element-plus/icons-vue'

const route = useRoute()
const mobileOpen = ref(false)

const navItems = [
  { to: '/', label: '首页' },
  { to: '/mountains', label: '五岳览胜' },
  { to: '/culture', label: '文化脉络' },
  { to: '/message', label: '山水留言' },
]

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" aria-label="五岳文旅首页">
        <span class="brand-seal">岳</span>
        <span class="brand-copy">
          <strong>五岳文旅</strong>
          <small>WUYUE CULTURAL TOURISM</small>
        </span>
      </RouterLink>

      <nav class="desktop-nav" aria-label="主导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': item.to === '/' ? route.path === '/' : route.path.startsWith(item.to) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <RouterLink to="/mountains" class="header-cta">开始探索</RouterLink>
        <button
          class="mobile-toggle"
          type="button"
          :aria-expanded="mobileOpen"
          aria-label="打开导航菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <el-icon :size="22">
            <Close v-if="mobileOpen" />
            <MenuIcon v-else />
          </el-icon>
        </button>
      </div>
    </div>

    <transition name="mobile-menu">
      <nav v-if="mobileOpen" class="mobile-nav" aria-label="移动端导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="mobile-link"
          :class="{ 'is-active': item.to === '/' ? route.path === '/' : route.path.startsWith(item.to) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </transition>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  background: rgba(248, 244, 235, 0.9);
  border-bottom: 1px solid rgba(23, 39, 33, 0.1);
  backdrop-filter: blur(16px);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 76px;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--ink);
  text-decoration: none;
  flex-shrink: 0;
}

.brand-seal {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px 12px 12px 4px;
  background: var(--cinnabar);
  color: #fff8e9;
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 700;
  box-shadow: 0 8px 20px rgba(164, 62, 40, 0.24);
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-copy strong {
  font-family: var(--font-serif);
  font-size: 20px;
  letter-spacing: 0.16em;
}

.brand-copy small {
  margin-top: 5px;
  font-size: 9px;
  letter-spacing: 0.17em;
  color: var(--muted);
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  position: relative;
  padding: 10px 18px;
  border-radius: 999px;
  color: var(--ink-soft);
  font-size: 15px;
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.nav-link:hover {
  color: var(--ink);
  background: rgba(47, 107, 95, 0.08);
}

.nav-link.is-active {
  color: #fff;
  background: var(--jade);
  box-shadow: 0 10px 24px rgba(47, 107, 95, 0.22);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-cta {
  display: inline-flex;
  align-items: center;
  height: 42px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--ink);
  color: #f8f4ea;
  font-size: 14px;
  text-decoration: none;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.header-cta:hover {
  transform: translateY(-1px);
  background: var(--cinnabar);
}

.mobile-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: #fff;
  color: var(--ink);
  cursor: pointer;
}

.mobile-nav {
  display: none;
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 900px) {
  .desktop-nav,
  .header-cta {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }

  .mobile-nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 20px 18px;
    background: rgba(248, 244, 235, 0.98);
    border-bottom: 1px solid var(--line);
  }

  .mobile-link {
    padding: 12px 14px;
    border-radius: 12px;
    color: var(--ink-soft);
    text-decoration: none;
  }

  .mobile-link.is-active {
    background: rgba(47, 107, 95, 0.1);
    color: var(--jade);
    font-weight: 600;
  }
}
</style>