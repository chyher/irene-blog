import { useEffect } from 'react';
import './Archive.css';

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

export const Archive: React.FC = () => {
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

    document.querySelectorAll('.archive-year').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Group posts by year
  const postsByYear = postsData.reduce((acc, post) => {
    const year = post.date.split('-')[0];
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(post);
    return acc;
  }, {} as Record<string, Post[]>);

  // Sort years descending
  const years = Object.keys(postsByYear).sort((a, b) => b.localeCompare(a));

  return (
    <div className="archive-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">归档</h1>
          <p className="page-subtitle">所有文章，按时间排序</p>
        </div>
      </header>

      {/* Archive Content */}
      <section className="archive-content">
        <div className="container">
          <div className="archive-container">
            {years.map(year => (
              <div key={year} className="archive-year">
                <div className="archive-year-header">
                  <h2>{year}</h2>
                  <span className="count">{postsByYear[year].length} 篇</span>
                </div>
                <ul className="archive-list">
                  {postsByYear[year].map((post, index) => {
                    const [yearStr, month, day] = post.date.split('-');
                    return (
                      <li key={index} className="archive-item">
                        <a href={post.url}>
                          <span className="post-title">{post.title}</span>
                          <span className="post-date">{month}-{day}</span>
                          <span className="post-category">{post.category}</span>
                        </a>
                      </li>
                    );
                  })}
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
