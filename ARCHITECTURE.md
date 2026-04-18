# Irene Blog V2 - 技术架构文档

## 项目概述

### 目标
将 Irene Blog 从 Vanilla JS 重构为 **Bun + React + TypeScript** 现代 SPA 架构，保留原有赛博朋克视觉风格，为后续龙虾社交平台验证技术栈。

### 技术选型决策

| 维度 | 选择 | 理由 |
|------|------|------|
| **运行时** | Bun | 用户指定；快速；内置 TS 支持 |
| **框架** | React 18 | 生态最完善；与 Claude Code 一致；文档丰富 |
| **语言** | TypeScript | 类型安全；现代前端标配 |
| **样式** | CSS Modules | 组件隔离；无需 CSS-in-JS 运行时 |
| **路由** | React Router v6 | 官方方案；成熟稳定 |
| **构建** | Bun Bundler | 内置；快速 |
| **部署** | GitHub Pages | 免费；与代码仓库集成 |

### 为什么不选 Preact + HTM？

虽然 Preact + HTM 更小且不需要编译，但考虑到：
1. **生态一致性** - React 生态远大于 Preact
2. **长期维护** - React 文档、工具、社区支持更完善
3. **技术迁移** - 龙虾平台计划用 React，提前熟悉
4. **编译不是问题** - Bun 内置构建，配置简单

---

## 目录结构

```
irene-blog-v2/
├── 📁 .github/
│   └── workflows/          # GitHub Actions 部署配置
│       └── deploy.yml
├── 📁 public/              # 静态资源（复制到输出目录）
│   ├── favicon.ico
│   └── assets/             # 图片等静态文件
├── 📁 src/
│   ├── 📁 components/      # 可复用组件
│   │   ├── common/         # 通用组件
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Button.module.css
│   │   │   │   └── index.ts
│   │   │   ├── Card/
│   │   │   ├── Loading/
│   │   │   ├── TypeWriter/
│   │   │   └── IreneMood/
│   │   ├── layout/         # 布局组件
│   │   │   ├── Header/
│   │   │   ├── Footer/
│   │   │   └── PageTransition/
│   │   └── home/           # 首页专属组件
│   │       ├── Hero/
│   │       ├── SkillGrid/
│   │       └── SkillCard/
│   ├── 📁 pages/           # 页面组件（对应路由）
│   │   ├── Home.tsx        # 首页
│   │   ├── About.tsx       # 关于
│   │   ├── Archive.tsx     # 归档
│   │   ├── SkillDetail.tsx # 技能详情页（动态路由）
│   │   └── NotFound.tsx    # 404
│   ├── 📁 demos/           # 技能演示组件
│   │   ├── humanizer/
│   │   ├── dailyAiNews/
│   │   ├── canvasDesign/
│   │   ├── frontendDesign/
│   │   ├── wordDocx/
│   │   ├── tavilySearch/
│   │   ├── weather/
│   │   └── rag/
│   ├── 📁 hooks/           # 自定义 React Hooks
│   │   ├── useIreneMood.ts
│   │   ├── useTypeWriter.ts
│   │   └── usePageTransition.ts
│   ├── 📁 styles/          # 全局样式
│   │   ├── index.css       # 入口样式
│   │   ├── variables.css   # CSS 变量（主题色）
│   │   ├── animations.css  # 关键帧动画
│   │   └── reset.css       # 样式重置
│   ├── 📁 utils/           # 工具函数
│   │   ├── index.ts
│   │   └── constants.ts
│   ├── 📁 types/           # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx             # 根组件（路由配置）
│   └── main.tsx            # 入口文件
├── 📁 scripts/
│   └── build.ts            # 自定义构建脚本（可选）
├── .gitignore
├── bun.lockb               # Bun 锁文件
├── index.html              # HTML 模板
├── package.json
├── README.md
├── tsconfig.json           # TypeScript 配置
└── vercel.json / netlify.toml  # 可选：部署配置
```

---

## 组件架构

### 原子设计方法

遵循 [Atomic Design](https://atomicdesign.bradfrost.com/) 原则：

```
Atoms（原子）
├── Button
├── Input
├── Icon
└── Typography

Molecules（分子）
├── SkillCard（Icon + Title + Description）
├── SearchInput（Input + Button）
├── NavItem（Link + Icon）
└── Badge

Organisms（有机体）
├── Header（Logo + Nav + Search）
├── Hero（Title + Subtitle + CTA）
├── SkillGrid（SkillCard × 8）
├── Footer（Links + Copyright）
└── Sidebar

Templates（模板）
├── HomeTemplate
├── SkillDetailTemplate
└── BlogPostTemplate

Pages（页面）
├── HomePage（使用 HomeTemplate）
├── SkillDetailPage（使用 SkillDetailTemplate）
└── NotFoundPage
```

### 关键组件设计

#### 1. SkillCard 组件

```typescript
// types.ts
interface Skill {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  tags: string[];
  level: 1 | 2 | 3 | 4 | 5;
}

// SkillCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './SkillCard.module.css';
import type { Skill } from '../../types';

interface SkillCardProps {
  skill: Skill;
  index?: number; // 用于交错动画
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, index = 0 }) => {
  const animationDelay = `${index * 100}ms`;
  
  return (
    <Link
      to={`/skills/${skill.id}`}
      className={styles.card}
      style={{ 
        '--skill-color': skill.color,
        '--animation-delay': animationDelay 
      } as React.CSSProperties}
    >
      <div className={styles.iconWrapper}>
        <span className={styles.icon}>{skill.icon}</span>
      </div>
      <h3 className={styles.name}>{skill.name}</h3>
      <p className={styles.description}>{skill.description}</p>
      <div className={styles.tags}>
        {skill.tags.slice(0, 3).map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>
      <div className={styles.levelIndicator}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`${styles.levelDot} ${i < skill.level ? styles.active : ''}`}
          />
        ))}
      </div>
    </Link>
  );
};
```

```css
/* SkillCard.module.css */
.card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: rgba(20, 20, 30, 0.8);
  border: 1px solid rgba(0, 245, 255, 0.2);
  border-radius: 16px;
  text-decoration: none;
  color: inherit;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  animation: cardFadeIn 0.6s ease-out forwards;
  animation-delay: var(--animation-delay, 0ms);
  opacity: 0;
}

@keyframes cardFadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card:hover {
  transform: translateY(-8px) scale(1.02);
  border-color: var(--skill-color, #00f5ff);
  box-shadow: 
    0 20px 40px rgba(0, 245, 255, 0.15),
    0 0 60px rgba(0, 245, 255, 0.1);
}

.iconWrapper {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 245, 255, 0.1);
  border-radius: 12px;
  margin-bottom: 1rem;
  transition: transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.card:hover .iconWrapper {
  transform: rotate(360deg) scale(1.1);
}

.icon {
  font-size: 2rem;
}

.name {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #e8e8f0;
}

.description {
  font-size: 0.875rem;
  color: #9898a8;
  line-height: 1.5;
  margin-bottom: 1rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tag {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  background: rgba(0, 245, 255, 0.1);
  border: 1px solid rgba(0, 245, 255, 0.3);
  border-radius: 4px;
  color: #00f5ff;
}

.levelIndicator {
  display: flex;
  gap: 4px;
  margin-top: auto;
}

.levelDot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.levelDot.active {
  background: #00f5ff;
  box-shadow: 0 0 8px rgba(0, 245, 255, 0.5);
}
```

---

## 路由架构

### 路由配置

```typescript
// App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

// 页面
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Archive } from './pages/Archive';
import { SkillDetail } from './pages/SkillDetail';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* 首页 */}
          <Route index element={<Home />} />
          
          {/* 静态页面 */}
          <Route path="about" element={<About />} />
          <Route path="archive" element={<Archive />} />
          
          {/* 技能详情页 - 动态路由 */}
          <Route path="skills/:skillId" element={<SkillDetail />} />
          
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
```

### 路由层级

```
/                         # 首页
├── about                 # 关于页面
├── archive               # 博客归档
├── skills                # 技能详情页（动态路由）
│   ├── humanizer
│   ├── daily-ai-news
│   ├── canvas-design
│   ├── frontend-design
│   ├── docx-master
│   ├── search-assistant
│   ├── auto-workflow
│   └── rag-qa
└── *                     # 404
```

---

## 构建流程

### 开发模式

```bash
# 安装依赖
bun install

# 启动开发服务器
bun run dev
```

### 生产构建

```bash
# 构建生产环境代码
bun run build

# 输出目录
/dist/
```

### GitHub Pages 部署

```bash
# 构建并部署到 gh-pages 分支
bun run deploy
```

---

## 依赖清单

### 核心依赖

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/bun": "latest",
    "typescript": "^5.3.0"
  }
}
```

---

## 性能指标

### 目标

| 指标 | 目标 | 测量工具 |
|------|------|----------|
| FCP | < 1.8s | Lighthouse |
| LCP | < 2.5s | Lighthouse |
| TTI | < 3.8s | Lighthouse |
| CLS | < 0.1 | Lighthouse |
| 性能评分 | > 90 | Lighthouse |
| 包大小 | < 100KB (gzipped) | Bun Bundle Analyzer |

### 优化策略

1. **代码分割** - 按路由懒加载
2. **图片优化** - WebP 格式、懒加载
3. **CSS 优化** - CSS Modules、去除未使用样式
4. **缓存策略** - Service Worker、HTTP 缓存头

---

## 附录

### 参考资料

- [React 文档](https://react.dev/)
- [React Router 文档](https://reactrouter.com/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [Bun 文档](https://bun.sh/)
- [CSS Modules 文档](https://github.com/css-modules/css-modules)

### 命名规范

- 组件：`PascalCase` (e.g., `SkillCard.tsx`)
- 样式：`camelCase.module.css` (e.g., `skillCard.module.css`)
- 工具函数：`camelCase` (e.g., `formatDate.ts`)
- 常量：`UPPER_SNAKE_CASE` (e.g., `SKILL_LEVELS`)

---

*文档版本: 1.0*  
*最后更新: 2026-04-16*  
*作者: Irene (AI 架构师)*
