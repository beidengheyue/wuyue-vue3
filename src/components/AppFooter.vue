<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <RouterLink to="/" class="footer-logo">
          <span class="brand-seal">岳</span>
          <span>
            <strong>五岳文旅</strong>
            <small>WUYUE CULTURAL TOURISM</small>
          </span>
        </RouterLink>
        <p>以五岳为线索，把山川地理、历史文脉与旅行体验装进同一个数字空间。</p>
      </div>

      <div class="footer-links">
        <h3>快速导航</h3>
        <RouterLink to="/mountains">五岳览胜</RouterLink>
        <RouterLink to="/culture">文化脉络</RouterLink>
        <RouterLink to="/message">山水留言</RouterLink>
      </div>

      <div class="footer-links">
        <h3>技术栈</h3>
        <span>Vue 3 · Vite · Vue Router</span>
        <span>Pinia · Axios · Element Plus</span>
        <span>RESTful API · 响应式布局</span>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© 2026 五岳文旅 · 个人学习项目</span>
      <span>门票、交通与开放信息仅供学习演示，请以景区官方公告为准</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 96px;
  background: #172720;
  color: rgba(248, 244, 235, 0.76);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 1fr;
  gap: 48px;
  padding-top: 64px;
  padding-bottom: 44px;
}

.footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  text-decoration: none;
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
}

.footer-logo strong,
.footer-logo small {
  display: block;
}

.footer-logo strong {
  font-family: var(--font-serif);
  font-size: 19px;
  letter-spacing: 0.12em;
}

.footer-logo small {
  margin-top: 4px;
  color: rgba(248, 244, 235, 0.45);
  font-size: 9px;
  letter-spacing: 0.15em;
}

.footer-brand p {
  max-width: 360px;
  margin: 20px 0 0;
  line-height: 1.9;
  font-size: 14px;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 14px;
}

.footer-links h3 {
  margin: 0 0 6px;
  color: #fff;
  font-family: var(--font-serif);
  font-size: 16px;
  letter-spacing: 0.08em;
}

.footer-links a {
  width: fit-content;
  color: rgba(248, 244, 235, 0.68);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: #fff;
}

.footer-links span {
  color: rgba(248, 244, 235, 0.6);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-top: 22px;
  padding-bottom: 28px;
  border-top: 1px solid rgba(248, 244, 235, 0.12);
  color: rgba(248, 244, 235, 0.45);
  font-size: 12px;
}

@media (max-width: 800px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
    padding-top: 48px;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 8px;
  }
}
</style>