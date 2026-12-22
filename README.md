# 五岳文旅 · Vue 3 单页应用

把原来的「五岳文化旅游网站」从单页静态 HTML 重构为 **Vue 3 + Vite** 单页应用，用于前端实习 / 初级前端岗位作品展示。

## 技术栈

- Vue 3 `<script setup>`、Vite
- Vue Router 4（5 个路由页面 + 404）
- Pinia（名山列表 / 详情、留言列表状态管理）
- Axios（统一 API 层、拦截器、错误处理）
- Element Plus（表单校验、分页、表格、骨架屏、消息提示）
- Express REST API（开发环境真实接口，JSON 持久化留言）
- axios-mock-adapter（生产静态构建时模拟 RESTful 接口，方便 Vercel / GitHub Pages 演示）
- 响应式布局（桌面端 / 移动端）

## 功能

- 首页：五岳轮播 Hero、数据概览、五岳卡片、文化预览、平台特性
- 五岳览胜：关键词搜索、省份筛选、排序、分页、Loading / 空状态 / 错误重试
- 名山详情：动态路由、文化介绍、核心景点、出行信息、下一座山推荐
- 文化脉络：五岳文化时间线、五岳对比表格
- 山水留言：表单校验、评分、留言发布、分页、删除确认、错误提示
- 移动端：折叠导航、响应式卡片与表单

## 本地运行

```bash
npm install

# 同时启动 Vite 前端(5173) + Express API(3001)
npm run dev
```

浏览器打开 http://localhost:5173

### 生产构建

```bash
npm run build
npm run preview     # 预览 dist，生产构建使用 Mock Adapter 模拟接口
```

`.env.production` 中默认 `VITE_USE_MOCK=true`，所以构建产物可以直接静态部署，不需要后端。

### 使用真实 Express API 运行构建产物

```bash
# 先构建，再启动 Express（默认 3001 端口，同时托管 dist）
npm run build
npm run start
```

## 目录结构

```
src/
  api/            Axios 实例、REST API 封装、Mock 适配器
  components/     页头、页脚、PageHero、MountainCard、SectionHeading
  data/           五岳数据、文化时间线
  router/         Vue Router 路由配置
  stores/         Pinia：mountain / message
  styles/         全局样式与主题变量
  views/          Home / Mountains / MountainDetail / Culture / Message / NotFound
server/
  index.js        Express REST API + dist 托管
  messages.json   留言持久化数据
scripts/
  check.mjs              页面渲染检查
  test-interactions.mjs  搜索、分页、留言发布删除、移动端菜单测试
  check-prod.mjs         生产构建 Mock 接口检查
```

## REST API

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/mountains?keyword=&province=&sort=&page=&pageSize=` | 五岳列表、搜索、筛选、排序、分页 |
| GET | `/api/mountains/:id` | 名山详情 |
| GET | `/api/messages?page=&pageSize=` | 留言分页 |
| POST | `/api/messages` | 发布留言 |
| DELETE | `/api/messages/:id` | 删除留言 |

## 部署

### 在线演示（GitHub Pages）

- 演示地址：https://beidengheyue.github.io/wuyue-vue3/
- 仓库地址：https://github.com/beidengheyue/wuyue-vue3

GitHub Pages 使用子路径部署，构建前设置 `VITE_BASE=/wuyue-vue3/`；构建脚本会同时生成 `dist/404.html` 作为 SPA 路由回退，`dist/` 内容发布在 `gh-pages` 分支。

### Vercel

仓库内已包含 `vercel.json`，在 Vercel 导入项目后使用默认构建命令即可：

- Build Command: `npm run build`
- Output Directory: `dist`

静态部署时 `.env.production` 会启用 Mock Adapter，演示页面可以正常搜索、分页和留言。

## 简历写法（可直接改用）

**五岳文旅 Vue 3 单页应用**｜前端项目｜2026.12

- 使用 Vue 3 + Vite + Vue Router + Pinia 重构原五岳文旅站，拆分首页、五岳览胜、名山详情、文化脉络、山水留言 5 个路由页面，封装名山卡片、页头页脚等可复用组件。
- 基于 Axios 封装 RESTful API 层与响应拦截器，实现关键词搜索、省份筛选、排序、分页、表单校验、Loading / 空状态 / 错误重试；使用 Element Plus 完成表单、分页、表格与骨架屏。
- 使用 Express 搭建本地 REST API 并持久化留言数据；生产构建通过 axios-mock-adapter 支持静态演示，适配 Vercel 部署与移动端响应式布局。