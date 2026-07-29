import { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Terminal, 
  Search, 
  Moon, 
  Sun, 
  Check, 
  ZoomIn, 
  X,
  Info
} from 'lucide-react';
import { docsData } from './data/docsData';
import type { ArticleDetail } from './data/docsData';

function App() {
  const [activeArticleId, setActiveArticleId] = useState<string>('system-overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeAnchor, setActiveAnchor] = useState<string>('');
  const [lightboxImage, setLightboxImage] = useState<{ src: string, caption: string } | null>(null);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Find active article
  const getActiveArticle = (): ArticleDetail | null => {
    for (const category of docsData) {
      const art = category.articles.find(a => a.id === activeArticleId);
      if (art) return art;
    }
    return null;
  };

  const activeArticle = getActiveArticle();

  // Search logic: filter articles based on search query matching text anywhere
  const filteredCategories = docsData.map(category => {
    const matchedArticles = category.articles.filter(article => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      const inTitle = article.name.toLowerCase().includes(query);
      const inDesc = article.description.toLowerCase().includes(query);
      const inSections = article.sections.some(s => 
        s.title.toLowerCase().includes(query) ||
        s.content.some(p => p.toLowerCase().includes(query)) ||
        (s.bullets && s.bullets.some(b => b.toLowerCase().includes(query)))
      );
      return inTitle || inDesc || inSections;
    });
    return {
      ...category,
      articles: matchedArticles
    };
  }).filter(category => category.articles.length > 0);

  // Handle scroll to highlights active section link
  useEffect(() => {
    const handleScroll = () => {
      if (!activeArticle) return;
      const scrollPosition = window.scrollY + 100;

      for (const section of activeArticle.sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveAnchor(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeArticle]);

  // Smooth scroll handler
  const handleAnchorClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveAnchor(id);
    }
  };

  // Helper to render Callout Icon
  const getCalloutIcon = (type: string) => {
    switch (type) {
      case 'tip':
        return <Check size={18} />;
      case 'warning':
        return <ShieldAlert size={18} />;
      case 'note':
      default:
        return <Info size={18} />;
    }
  };

  return (
    <div className="app-container">
      {/* Top Header */}
      <header className="app-header">
        <div className="logo-section" onClick={() => setActiveArticleId('system-overview')}>
          <Terminal className="logo-icon" size={22} />
          <span className="logo-text">OutletOps</span>
          <span className="logo-tag">Help Center</span>
        </div>

        <div className="header-actions">
          {/* Global Search Bar */}
          <div className="header-search-wrapper">
            <Search className="header-search-icon" size={16} />
            <input
              type="text"
              placeholder="Search help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="header-search-input"
            />
          </div>

          {/* Theme Toggler */}
          <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* Main Body */}
      <main className="main-wrapper">
        {/* Left Navigation Sidebar */}
        <aside className="sidebar">
          {filteredCategories.length > 0 ? (
            filteredCategories.map(category => (
              <div key={category.id} className="sidebar-category-group">
                <div className="sidebar-category-title">{category.name}</div>
                {category.articles.map(article => (
                  <button
                    key={article.id}
                    className={`sidebar-item-btn ${activeArticleId === article.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveArticleId(article.id);
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                  >
                    {article.name}
                  </button>
                ))}
              </div>
            ))
          ) : (
            <div className="search-empty-panel">
              <p style={{ fontSize: '0.85rem' }}>No articles match your search.</p>
            </div>
          )}
        </aside>

        {/* Center Article Content Area */}
        <section className="content-area">
          {activeArticle ? (
            <article>
              {/* Breadcrumbs */}
              <div className="breadcrumbs">
                {activeArticle.breadcrumbs.map((crumb, idx) => (
                  <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    {idx > 0 && <span className="breadcrumb-separator">/</span>}
                    <span>{crumb}</span>
                  </span>
                ))}
              </div>

              {/* Title & Route Path */}
              <h1 style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', marginTop: 0 }}>
                {activeArticle.name}
                {activeArticle.path && (
                  <span style={{ 
                    fontFamily: 'monospace', 
                    fontSize: '0.85rem', 
                    fontWeight: 500,
                    padding: '0.2rem 0.6rem',
                    border: '1px solid hsl(var(--border-color))',
                    borderRadius: '4px',
                    backgroundColor: 'hsl(var(--bg-card))',
                    color: 'hsl(var(--text-secondary))'
                  }}>
                    {activeArticle.path}
                  </span>
                )}
              </h1>

              {/* Article Lead Description */}
              <p className="article-lead">{activeArticle.description}</p>

              {/* Embedded Screenshot Preview */}
              {activeArticle.screenshot && (
                <div 
                  className="article-screenshot-frame"
                  onClick={() => setLightboxImage({
                    src: activeArticle.screenshot || '',
                    caption: activeArticle.name
                  })}
                >
                  <img 
                    src={activeArticle.screenshot} 
                    alt={activeArticle.name} 
                    className="article-screenshot-img"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                      const sibling = (e.target as HTMLElement).nextElementSibling;
                      if (sibling) (sibling as HTMLElement).style.display = 'flex';
                    }}
                  />
                  <div className="screenshot-placeholder-panel" style={{ display: 'none' }}>
                    <ZoomIn size={36} style={{ color: 'hsl(var(--text-muted))' }} />
                    <span style={{ fontSize: '0.9rem' }}>Visual Interface Screenshot - Click to expand</span>
                  </div>
                </div>
              )}

              {/* Article Content Sections */}
              {activeArticle.sections.map(section => (
                <section key={section.id} id={section.id} style={{ marginBottom: '2.5rem' }}>
                  <h2>{section.title}</h2>
                  
                  {/* Paragraphs */}
                  {section.content.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {/* Bullet points */}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul>
                      {section.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {/* Callout alert panel */}
                  {section.callout && (
                    <div className={`callout-box ${section.callout.type}`}>
                      <div className="callout-title-row">
                        {getCalloutIcon(section.callout.type)}
                        <span>{section.callout.title}</span>
                      </div>
                      <p>{section.callout.content}</p>
                    </div>
                  )}
                </section>
              ))}
            </article>
          ) : (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'hsl(var(--text-muted))' }}>
              <Info size={48} style={{ marginBottom: '1rem', strokeWidth: 1.5 }} />
              <h3>No Article Selected</h3>
              <p>Please select an article from the left navigation pane.</p>
            </div>
          )}
        </section>

        {/* Right "On This Page" Outline Sidebar */}
        {activeArticle && activeArticle.sections.length > 0 && (
          <aside className="toc-sidebar">
            <div className="toc-title">On this page</div>
            <ul className="toc-list">
              {activeArticle.sections.map(section => (
                <li key={section.id} style={{ margin: 0 }}>
                  <span 
                    onClick={() => handleAnchorClick(section.id)}
                    className={`toc-item-link ${activeAnchor === section.id ? 'active' : ''}`}
                    title={section.title}
                  >
                    {section.title}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </main>

      {/* Lightbox Modal preview */}
      {lightboxImage && (
        <div className="lightbox-modal" onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close-btn" onClick={() => setLightboxImage(null)}>
            <X size={28} />
          </button>
          {lightboxImage.src ? (
            <img 
              src={lightboxImage.src} 
              alt={lightboxImage.caption} 
              className="lightbox-img" 
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
                const sibling = (e.target as HTMLElement).nextElementSibling;
                if (sibling) (sibling as HTMLElement).style.display = 'block';
              }}
            />
          ) : null}
          <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
            <h3>{lightboxImage.caption}</h3>
            <p>OutletOps Interface Screenshot</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
