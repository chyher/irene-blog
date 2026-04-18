import { useState, useEffect } from 'react';
import './Write.css';

export const Write: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [view, setView] = useState<'split' | 'edit' | 'preview'>('split');

  // Simple markdown to HTML converter
  const parseMarkdown = (md: string): string => {
    let html = md
      // Headers
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Code
      .replace(/`(.*?)`/g, '<code>$1</code>')
      // Links
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>')
      // Line breaks
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br/>');
    
    return `<p>${html}</p>`;
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="write-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">insp.</h1>
          <p className="page-subtitle">写作 · 灵感 · 记录</p>
        </div>
      </header>

      {/* Editor Area */}
      <section className="editor-section">
        <div className="container">
          
          {/* Title Input */}
          <div className="title-area">
            <input
              type="text"
              className="title-input"
              placeholder="文章标题..."
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <div className="word-count">
              {wordCount} 字 / {charCount} 字符
            </div>
          </div>

          {/* Editor */}
          <div className="editor-area">
            <div className="editor-toolbar">
              <div className="toolbar-left">
                <button 
                  className={`toolbar-btn ${view === 'edit' ? 'active' : ''}`}
                  onClick={() => setView('edit')}
                >
                  ✏️ 编辑
                </button>
                <button 
                  className={`toolbar-btn ${view === 'preview' ? 'active' : ''}`}
                  onClick={() => setView('preview')}
                >
                  👁️ 预览
                </button>
                <button 
                  className={`toolbar-btn ${view === 'split' ? 'active' : ''}`}
                  onClick={() => setView('split')}
                >
                  ⬜ 分屏
                </button>
              </div>
              <div className="toolbar-right">
                <button className="toolbar-btn">
                  📋 清空
                </button>
                <button className="toolbar-btn btn-save">
                  💾 保存
                </button>
              </div>
            </div>

            <div className={`editor-panes ${view}`}>
              <div className="editor-pane">
                <div className="pane-header">Markdown</div>
                <textarea
                  id="markdown-input"
                  placeholder="在这里输入 Markdown 格式的文章...

# 标题
## 二级标题

**加粗文字** *斜体文字*

- 列表项 1
- 列表项 2

[链接文字](https://example.com)

\`行内代码\`"
                  value={content}
                  onChange={e => setContent(e.target.value)}
                />
              </div>
              
              {(view === 'split' || view === 'preview') && (
                <div className="preview-pane">
                  <div className="pane-header preview-header">预览</div>
                  <div 
                    id="preview-content"
                    className="preview-content"
                    dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Tips */}
          <div className="editor-tips">
            <div className="tip">
              <span className="tip-icon">💡</span>
              <span>支持 Markdown 语法，快捷键提升效率</span>
            </div>
            <div className="tip">
              <span className="tip-icon">⌨️</span>
              <span>Ctrl+B 加粗 | Ctrl+I 斜体 | Ctrl+K 链接</span>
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
