# time-is — 无广告时间网站

## 技术栈

- **Runtime**: Bun
- **Framework**: Hono + Vite (JSX)
- **部署**: Cloudflare Pages (Workers)
- **域名管理**: flarectl
- **样式**: 原生 CSS，深色主题

## 项目结构

```
src/
├── index.tsx              # 入口：middleware + 路由挂载
├── renderer.tsx           # HTML 布局模板
├── routes/
│   ├── api.ts             # API 路由注册
│   └── pages.tsx          # 页面路由注册
├── api/
│   ├── time.ts            # GET /api/time
│   ├── cities.ts          # GET /api/cities
│   └── sun.ts             # GET /api/sun
├── pages/
│   ├── home.tsx           # 首页（大号时钟 + 城市栏）
│   ├── cities.tsx         # 城市目录（A-Z 索引 + 搜索）
│   ├── city.tsx           # 单城市页
│   └── tools.tsx          # 工具页（倒计时/秒表/Unix/周数）
└── lib/
    ├── cities.ts          # 80+ 城市数据 & 工具函数
    └── sun.ts             # NOAA 日出日落算法
public/static/
├── style.css              # 全局样式
├── app.js                 # 首页时钟逻辑 + 服务器时间同步
├── citydir.js             # 城市目录：实时更新 + 搜索过滤
├── citypage.js            # 单城市页时钟
└── tools.js               # 工具页交互逻辑
```

## 路由

| 路径          | 说明                                   |
| ------------- | -------------------------------------- |
| `/`           | 首页：大号时钟 + 日出日落 + 城市快捷栏 |
| `/cities`     | 城市目录：A-Z 索引 + 搜索              |
| `/city/:slug` | 单城市页                               |
| `/tools`      | 时间工具（倒计时/秒表/Unix/周数）      |
| `/api/time`   | 服务端时间，可选 `?tz=`                |
| `/api/cities` | 所有城市列表 + 当前时间                |
| `/api/sun`    | 日出日落 `?lat=&lng=&tz=`              |

## 服务端时间同步

```
客户端                      服务端
  |-- GET /api/time (t0) -->|
  |<-- { utc, timestamp } --|
  |  (t1)                   |

  RTT = t1 - t0
  serverOffset = timestamp - (t0 + RTT/2)
  显示时间 = Date.now() + serverOffset
```

- 每 60 秒同步一次
- 断网降级为本地时间

## 已完成

- [x] 项目架构（Hono + Vite + Cloudflare Pages）
- [x] 服务端时间 API
- [x] 大号时钟 + 服务器同步
- [x] 日出日落（NOAA 算法 + 浏览器定位）
- [x] 80+ 城市世界时钟
- [x] 城市目录 + 搜索
- [x] 单城市页
- [x] 时间工具（倒计时/秒表/Unix/周数）
- [x] 部署到 Cloudflare Pages
- [x] 域名配置（flarectl）

## 待办

无

## 变更记录

- 2025-05-06: 项目启动, 搭建基础架构, 初版完成
