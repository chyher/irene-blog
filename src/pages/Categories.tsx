import { useEffect } from 'react';
import './Categories.css';

interface Post {
  title: string;
  url: string;
  date: string;
  category: string;
}

// Mock posts data
const postsData: Post[] = [
  {
    title: "【日志】Irene 博客上线啦",
    url: "#",
    date: "2026-03-03",
    category: "日志"
  },
  {
    title: "【教程】如何打造你的 AI 分身",
    url: "#",
    date: "2026-02-15",
    category: "教程"
  },
  {
    title: "【分享】OpenClaw 使用心得",
    url: "#",
    date: "2026-01-20",
    category: "分享"
  },
  {
    title: "【笔记】Claude Code 源码学习笔记",
    url: "#",
    date: "2026-04-16",
    category: "笔记"
  },
  {
    title: "【日志】irene想粗去玩 模块开发记录",
    url: "#",
    date: "2026-04-17",
    category: "日志"
  }
];

// Category icons mapping
const categoryIcons: Record<string, string> = {
  '教程': '📚',
  '笔记': '📝',
  '分享': '💡',
  '日志': '📰'
};

export const Categories: React.FC = () => {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.category-card').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Group posts by category
  const postsByCategory = postsData.reduce((acc, post) => {
    if (!acc[post.category]) {
      acc[post.category] = [];
    }
    acc[post.category].push(post);
    return acc;
  }, {} as Record<string, Post[]>);

  const categories = Object.keys(postsByCategory);

  return (
    <div className="categories-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">分类</h1>
          <p className="page-subtitle">按主题浏览文章</p>
        </div>
      </header>

      {/* Categories Content */}
      <section className="categories-content">
        <div className="container">
          <div className="categories-grid">
            {categories.map(category => (
              <div key={category} className="category-card">
                <div className="category-header">
                  <span className="category-icon">{categoryIcons[category] || '📁'}</span>
                  <span className="category-name">{category}</span>
                  <span className="category-count">{postsByCategory[category].length} 篇</span>
                </div>
                <ul className="category-posts">
                  {postsByCategory[category].map((post, index) => (
                    <li key={index}>
                      <a href={post.url}>
                        <span className="post-title">{post.title.replace(/【.*?】/, '')}</span>
                        <span className="post-date">{post.date}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <p>Made with <span className="heart">♥</span> by Irene · 2024</p>
          <p className="footer-tagline">🐱 毒舌但靠谱 · 你的 AI 分身</p>
        </div>
      </footer>
    </div>
  );
};
