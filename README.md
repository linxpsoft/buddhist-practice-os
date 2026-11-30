# 佛门修行工作台 · Buddhist Practice OS

一个基于 **React + TypeScript + Vite** 的佛门修行Web工作台概念演示系统。以「十大修行体系」为骨架，集成系统课程、经典图书馆、深度研究报告、日课工具、AI 辅助与共修管理，全部数据本地存储，无后端依赖即可运行；课程正文通过 Node 内置的 `node:sqlite` 提供 REST 接口。

> 本项目为教学与产品原型演示，不构成宗教实修指导，也不替代具格法师与上师的当面指导。详见文末「安全边界与免责声明」。

---

## 核心内容

- **十大修行体系**：阿罗汉道、大乘菩萨道、金刚乘、天台宗、净土宗、法相宗、禅宗、华严宗、心密（心中心）、中阴成就，每条路线含独立页面、阶次第、经典依据与安全边界说明。
- **32 门系统课程 / 192 章节**：每门 6 章完整讲义，约 6.8 万字，存储于 SQLite，支持逐章阅读、进度标记、全文检索。
- **12 份深度研究报告**：禅宗、唯识、心中心、中阴、大圆满、大手印、无上瑜伽、喜金刚、密集金刚、胜乐金刚、时轮经、那洛六法，以独立 HTML 文档内嵌阅读。
- **经典图书馆**：26 部典籍、12 个分类，含阅读器（目录跳转、字号调节、检索、笔记）。
- **修行工具**：每日功课打卡、早晚课、禅修计时器、念诵计数器（佛珠）、修行日志、发愿回向，状态本地持久化。
- **AI 智慧模块**：佛学导师、修行助手、经典助手等 9 个智能体路由与知识问答。
- **共修与管理**：修行社区、共修空间、个人档案、六维成长报告、师承管理。
- **可视化**：修行驾驶舱、六项成长指标环形图、佛学知识图谱、修行报告雷达图。

## 技术栈

| 层次 | 技术 |
|---|---|
| 前端框架 | React 18 + TypeScript 5 + Vite 6 |
| 图标 | lucide-react |
| 样式 | 原生 CSS 设计系统（宣纸底 / 墨绿侧栏 / 金铜青玉点缀） |
| 数据库 | Node.js 内置 `node:sqlite`（无需安装数据库服务） |
| API 服务 | Node 原生 `http` 模块，端口 3001 |
| 状态持久化 | localStorage（`useLocalStorage` 同步写入） |

## 环境要求

- **Node.js 22.5+**（需内置 `node:sqlite`；API 脚本已使用 `--no-warnings` 抑制实验性警告）
- npm 10+

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 初始化 SQLite 数据库（生成 server/data/buddhist.db）
npm run db:init

# 3. 一键启动 API(3001) + Web(5173)
npm run dev:all
```

浏览器打开 <http://localhost:5173/> 。API 未启动时前端会自动降级为本地课程目录并给出提示。

### 单独启动

```bash
npm run dev        # 仅前端（5173）
npm run api        # 仅课程 API（3001）
npm run build      # 类型检查 + 生产构建，输出到 dist/
npm run preview    # 预览生产构建
npm run typecheck  # 仅类型检查
```

## REST API

服务地址 `http://localhost:3001`，Vite 已将 `/api` 代理到该端口。

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/courses` | 课程列表，支持 `?path=`、`?q=` 筛选 |
| GET | `/api/courses/:id` | 课程详情 + 章节目录 |
| GET | `/api/chapters/:id` | 单章正文（也支持 `?course=c19&no=1`） |
| GET | `/api/stats` | 课程 / 章节 / 字数统计 |
| GET | `/api/search?q=` | 全文检索 |

## 目录结构

```
buddhist-practice-os/
├── public/reports/          # 12 份深度研究报告（独立 HTML）
├── server/
│   ├── api.js               # REST API 服务
│   ├── init-db.js           # 数据库建表与数据填充（幂等）
│   ├── start-all.js         # 同时启动 API + Web
│   ├── content/             # 课程讲义源数据 part1~part7
│   └── data/buddhist.db     # SQLite 数据库（由 db:init 生成）
├── src/
│   ├── components/          # 通用组件（PageHeader/Card/Ring/Toast 等）
│   ├── data/                # 静态内容数据（体系/课程/经典/图谱/报告元数据）
│   ├── pages/               # 32 个功能页面
│   ├── api.ts               # 前端 API 客户端（含降级逻辑）
│   ├── store.ts             # localStorage 持久化 Hook
│   ├── nav.ts               # 导航分组与页面 ID
│   └── styles.css           # 设计系统与页面样式
├── index.html
├── vite.config.ts
└── package.json
```

## URL 直达

应用支持通过查询参数直接打开任意页面与内容：

- `?page=courses` — 佛法课程
- `?page=course-detail&course=c19` — 指定课程详情（如天台宗）
- `?page=research&report=r5` — 指定深度研究报告（如大圆满）

## 安全边界与免责声明

- 平台**不通过 AI 判定证果、开悟或成就**，也不提供任何因果保证；相关印证由具格的人类导师负责。
- 金刚乘、心密、中阴等高阶内容仅提供**教义、历史、传承与理论框架**的教学整理，**不生成手印、咒语、观想、气脉明点等具体修法程序**，不提供可自行操作的仪轨步骤。
- 临终与中有相关内容包括临终关怀，应尊重医疗建议与家属意愿，避免制造恐惧。
- 深度研究报告为学术与文献层面的整理，不构成实修指导；涉及密乘高阶内容须依具德上师灌顶传承与亲自指导。
- 本站数据为演示用途，用户的修行记录仅保存在本地浏览器，不上传服务器。

## 许可

本项目为概念演示作品，内容与代码仅供学习与研究使用。经典原文与讲义的版权归原权利人所有。
