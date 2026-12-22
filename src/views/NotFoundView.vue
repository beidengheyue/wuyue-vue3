<template>
  <section class="not-found">
    <div class="container not-found-inner">
      <p class="code">404</p>
      <h1>山雾太浓，页面走丢了</h1>
      <p>你访问的页面不存在，或者已经被移到了别的山头。</p>
      <RouterLink to="/" class="home-link">返回五岳文旅首页</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  place-items: center;
  min-height: 78vh;
  padding-top: 100px;
  background:
    radial-gradient(circle at 70% 20%, rgba(200, 164, 92, 0.18), transparent 30%),
    #f7f3ea;
}

.not-found-inner {
  text-align: center;
}

.code {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(80px, 16vw, 160px);
  line-height: 1;
  color: rgba(47, 107, 95, 0.2);
}

h1 {
  margin: 12px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(28px, 4vw, 42px);
}

p {
  margin: 12px 0 28px;
  color: var(--muted);
}

.home-link {
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 0 24px;
  border-radius: 999px;
  background: var(--jade);
  color: #fff;
  text-decoration: none;
}
</style>