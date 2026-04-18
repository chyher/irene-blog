/**
 * Irene Blog V2 - 全局类型定义
 */

// 技能数据
export interface Skill {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  tags: string[];
  level: 1 | 2 | 3 | 4 | 5;
  features: string[];
  demoType: 'text' | 'code' | 'canvas' | 'api' | 'form';
}

// 博客文章
export interface Post {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  tags: string[];
}

// 导航项
export interface NavItem {
  label: string;
  path: string;
  icon?: string;
}

// Irene 表情状态
export type IreneMood = 'idle' | 'happy' | 'thinking' | 'excited' | 'sleepy';

// 组件 Props 类型
export interface ComponentProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

// 动画配置
export interface AnimationConfig {
  duration?: number;
  delay?: number;
  easing?: string;
}

// 演示数据
export interface DemoData {
  type: string;
  config: Record<string, unknown>;
}
