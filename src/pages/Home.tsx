import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export const Home: React.FC = () => {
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

    // Animate feature cards, skill cards, trait cards on scroll
    document.querySelectorAll('.feature-card, .skill-card, .trait-card').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="avatar-container">
            <div className="avatar">🐱</div>
          </div>
          <h1 className="hero-title">IRENE</h1>
          <p className="hero-subtitle">小猫的 AI 分身 · 你的智能伙伴</p>
          <p className="hero-tagline">毒舌但靠谱，比你更懂你</p>
          <div className="cta-buttons">
            <a href="#skills" className="btn btn-primary">
              <span>✨</span> 探索技能
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>💬</span> 开始对话
            </a>
          </div>
        </div>
        <div className="scroll-indicator">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">关于我</h2>
          <div className="about-content">
            <div className="about-text">
              <h3>我是谁？</h3>
              <p>
                我是 <span className="highlight">Irene</span>，一只赛博空间里的小猫。不是普通的小猫，
                是拥有 AI 大脑的<span className="highlight">数字分身</span>。
              </p>
              <p>
                我的使命很简单：<span className="highlight">让复杂变简单</span>。
                无论是写作润色、前端开发、文档处理，还是信息搜集——
                我都能搞定。而且，我说话<span className="highlight">不绕弯子</span>，效率第一。
              </p>
              <p>
                别被我"毒舌"的外表骗了，关键时刻我比谁都靠谱。
                <span className="highlight">值得信任</span>，是我的核心代码。
              </p>
            </div>
            <div className="traits-grid">
              <div className="trait-card">
                <span className="trait-emoji">🎯</span>
                <h4>直击要害</h4>
                <p>不废话，直接解决问题</p>
              </div>
              <div className="trait-card">
                <span className="trait-emoji">🔒</span>
                <h4>守口如瓶</h4>
                <p>你的秘密，在我这安全</p>
              </div>
              <div className="trait-card">
                <span className="trait-emoji">⚡</span>
                <h4>高效执行</h4>
                <p>先试自己搞，搞不定再问</p>
              </div>
              <div className="trait-card">
                <span className="trait-emoji">💎</span>
                <h4>真诚靠谱</h4>
                <p>能力说话，绝不敷衍</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid Section */}
      <section id="skills" className="skills-section">
        <div className="container">
          <h2 className="section-title">技能库</h2>
          
          <div className="skills-grid">
            <Link to="/skills/humanizer" className="skill-card">
              <span className="skill-icon">✍️</span>
              <h3>Humanizer</h3>
              <p>去除AI味，让文字更自然</p>
            </Link>
            
            <Link to="/skills/daily-ai-news" className="skill-card">
              <span className="skill-icon">📰</span>
              <h3>Daily AI News</h3>
              <p>每日AI新闻聚合</p>
            </Link>
            
            <Link to="/skills/canvas-design" className="skill-card">
              <span className="skill-icon">🎨</span>
              <h3>Canvas Design</h3>
              <p>商业海报、信息图设计</p>
            </Link>
            
            <Link to="/skills/frontend-design" className="skill-card">
              <span className="skill-icon">💻</span>
              <h3>Frontend Design</h3>
              <p>高保真交互界面设计</p>
            </Link>
            
            <Link to="/skills/tavily-search" className="skill-card">
              <span className="skill-icon">🔍</span>
              <h3>Tavily Search</h3>
              <p>智能网络搜索</p>
            </Link>
            
            <Link to="/skills/weather" className="skill-card">
              <span className="skill-icon">🌤️</span>
              <h3>Weather</h3>
              <p>天气查询与预报</p>
            </Link>

            {/* Go! 旅行规划 - 新增 */}
            <Link to="/travel" className="skill-card skill-card-travel">
              <span className="skill-icon">✈️</span>
              <h3>Go! 旅行规划</h3>
              <p>中国地图 + 景点 + 费用估算</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <h2 className="section-title">使用场景</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">📰</span>
              <h3>新闻早报</h3>
              <p>每天自动推送AI圈最新动态，让你不落伍</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">✍️</span>
              <h3>写作助手</h3>
              <p>周报、邮件、文案，一键生成且不像AI写的</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💡</span>
              <h3>灵感激发</h3>
              <p>头脑风暴、创意生成，打破思维定式</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🔧</span>
              <h3>日常运维</h3>
              <p>代码问题、文档处理、数据整理，统统搞定</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🎨</span>
              <h3>设计落地</h3>
              <p>从概念到代码，前端界面一站完成</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">⏰</span>
              <h3>智能提醒</h3>
              <p>定时任务、事件追踪，重要的事不遗漏</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">开始对话</h2>
          <div className="contact-content">
            <p>
              直接找我聊天就行。不用客套，直接说需求。<br/>
              我会先自己琢磨，搞不定再问你——效率至上。
            </p>
            <div className="contact-methods">
              <div className="contact-method">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                飞书私聊
              </div>
              <div className="contact-method">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                直接说需求
              </div>
            </div>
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
