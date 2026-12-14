import { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Moon, 
  Sun, 
  Check, 
  ZoomIn, 
  X,
  Info,
  BookOpen,
  Crown,
  Building,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
  Copy,
  ThumbsUp,
  ThumbsDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Compass,
  QrCode
} from 'lucide-react';
import { docsData } from './data/docsData';
import type { ArticleDetail } from './data/docsData';

function App() {
  const [activeArticleId, setActiveArticleId] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeAnchor, setActiveAnchor] = useState<string>('');
  const [lightboxImage, setLightboxImage] = useState<{ src: string, caption: string } | null>(null);
  const [copiedPath, setCopiedPath] = useState<boolean>(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<'yes' | 'no' | null>(null);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  
  // Collapse state for sidebar categories
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({
    'getting-started': false,
    'superadmin-portal': false,
    'management-backend': false,
    'pos-operations': false,
    'public-ordering': false
  });

  // Checklist state for Interactive Roadmap
  const [roadmapChecklist, setRoadmapChecklist] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('roadmap_checklist');
    return saved ? JSON.parse(saved) : {
      'brand': false,
      'taxes': false,
      'tables': false,
      'menu': false,
      'employees': false
    };
  });

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Save checklist state
  useEffect(() => {
    localStorage.setItem('roadmap_checklist', JSON.stringify(roadmapChecklist));
  }, [roadmapChecklist]);

  // Handle scroll logic for Back to Top button and active section anchor
  useEffect(() => {
    const handleScroll = () => {
      // Back to top visibility
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Active anchor highlighting
      const activeArticle = getActiveArticle();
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
  }, [activeArticleId]);

  // Find active article
  const getActiveArticle = (): ArticleDetail | null => {
    for (const category of docsData) {
      const art = category.articles.find(a => a.id === activeArticleId);
      if (art) return art;
    }
    return null;
  };

  const activeArticle = getActiveArticle();

  // Search logic: filter articles based on search query matching title/desc/content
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
      case 'important':
        return <ShieldAlert size={18} />;
      case 'note':
      default:
        return <Info size={18} />;
    }
  };

  // Category Icon helper
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'getting-started':
        return <Compass className="category-icon" size={18} />;
      case 'superadmin-portal':
        return <Crown className="category-icon" size={18} />;
      case 'management-backend':
        return <Building className="category-icon" size={18} />;
      case 'pos-operations':
        return <ShoppingBag className="category-icon" size={18} />;
      case 'public-ordering':
        return <QrCode className="category-icon" size={18} />;
      default:
        return <BookOpen className="category-icon" size={18} />;
    }
  };

  // Toggle category collapse
  const toggleCategory = (id: string) => {
    setCollapsedCategories(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Copy API Path
  const handleCopyPath = (path: string) => {
    navigator.clipboard.writeText(path);
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 2000);
  };

  // Roadmap checklist click
  const toggleRoadmapItem = (key: string) => {
    setRoadmapChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Find next and previous articles for navigation footer
  const getArticleNav = () => {
    const flatArticles: ArticleDetail[] = [];
    docsData.forEach(cat => {
      flatArticles.push(...cat.articles);
    });
    
    const currentIndex = flatArticles.findIndex(a => a.id === activeArticleId);
    if (currentIndex === -1) return { prev: null, next: null };

    const prev = currentIndex > 0 ? flatArticles[currentIndex - 1] : null;
    const next = currentIndex < flatArticles.length - 1 ? flatArticles[currentIndex + 1] : null;

    return { prev, next };
  };

  const { prev: prevArticle, next: nextArticle } = getArticleNav();

  return (
    <div className="app-container">
      {/* Top Header */}
      <header className="app-header">
        <div className="logo-section" onClick={() => { setActiveArticleId('home'); window.scrollTo({ top: 0, behavior: 'auto' }); }}>
          {/* Custom Official Logo SVG */}
          <img
            src="/logo.svg"
            alt="OutletOps Logo"
            className="logo-icon-img"
            style={{ width: '28px', height: '28px', marginRight: '6px', objectFit: 'contain' }}
          />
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
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeArticleId === 'home' && e.target.value) {
                  // switch to first matched article or show results
                }
              }}
              className="header-search-input"
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                <X size={14} />
              </button>
            )}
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
          {/* Home Link Button */}
          <button 
            className={`sidebar-item-btn home-nav-btn ${activeArticleId === 'home' ? 'active' : ''}`}
            onClick={() => {
              setActiveArticleId('home');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
          >
            <Compass size={16} style={{ marginRight: '6px' }} />
            Help Center Home
          </button>
          
          <div className="sidebar-divider"></div>

          {filteredCategories.length > 0 ? (
            filteredCategories.map(category => {
              const isCollapsed = collapsedCategories[category.id];
              return (
                <div key={category.id} className="sidebar-category-group">
                  <div 
                    className="sidebar-category-title-row" 
                    onClick={() => toggleCategory(category.id)}
                  >
                    <span className="category-title-left">
                      {getCategoryIcon(category.id)}
                      {category.name}
                    </span>
                    {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                  </div>

                  {!isCollapsed && (
                    <div className="sidebar-category-children">
                      {category.articles.map(article => (
                        <button
                          key={article.id}
                          className={`sidebar-item-btn ${activeArticleId === article.id ? 'active' : ''}`}
                          onClick={() => {
                            setActiveArticleId(article.id);
                            setFeedbackSubmitted(null);
                            window.scrollTo({ top: 0, behavior: 'auto' });
                          }}
                        >
                          {article.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="search-empty-panel">
              <p style={{ fontSize: '0.85rem' }}>No articles match your search.</p>
            </div>
          )}
        </aside>

        {/* Center Article Content Area */}
        <section className="content-area">
          {activeArticleId === 'home' ? (
            /* Premium Dashboard Landing Page */
            <div className="docs-home-dashboard">
              <div className="docs-hero-section">
                <h1>Welcome to OutletOps Help Center</h1>
                <p className="hero-subtext">Unlock the full operational potential of your restaurant ecosystem. Find deep-dive configuration guides, setup tutorials, and optimization strategies created by our product experts.</p>
                
                {/* Popular Search Shortcuts */}
                <div className="quick-links-row">
                  <span className="quick-links-title">Popular guides:</span>
                  <button className="quick-link-pill" onClick={() => setActiveArticleId('variance-auditing-report')}>Variance Audit</button>
                  <button className="quick-link-pill" onClick={() => setActiveArticleId('day-end-reconciliation')}>Shift Closing</button>
                  <button className="quick-link-pill" onClick={() => setActiveArticleId('menu-engineering-matrix')}>BCG Menu Matrix</button>
                  <button className="quick-link-pill" onClick={() => setActiveArticleId('gps-attendance-checks')}>GPS Geofencing</button>
                </div>
              </div>

              {/* Module Cards Grid */}
              <div className="dashboard-grid">
                {docsData.map(category => (
                  <div key={category.id} className="module-card">
                    <div className="module-card-header">
                      {getCategoryIcon(category.id)}
                      <h2>{category.name}</h2>
                    </div>
                    <p className="module-card-desc">
                      {category.id === 'getting-started' && "Onboard your franchise, configure legal taxes, outline floor tables, and initialize catalogs."}
                      {category.id === 'superadmin-portal' && "Platform provisioning panel. Set tenant subdomains, licensing parameters, and schedules."}
                      {category.id === 'management-backend' && "Configure rosters, manage payroll schedules, process ingredient deliveries, and monitor audits."}
                      {category.id === 'pos-operations' && "Touch order processing, kitchen displays (KDS), petty cash logging, and day-end audits."}
                      {category.id === 'public-ordering' && "Customer-facing QR menu ordering, table waiter call escalation, and live order tracking timelines."}
                    </p>
                    <div className="module-card-links">
                      {category.articles.slice(0, 3).map(art => (
                        <button 
                          key={art.id} 
                          className="module-card-link-item"
                          onClick={() => {
                            setActiveArticleId(art.id);
                            window.scrollTo({ top: 0, behavior: 'auto' });
                          }}
                        >
                          {art.name} <ArrowRight size={12} />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Onboarding Interactive Checklist */}
              <div className="onboarding-roadmap-widget">
                <div className="roadmap-header">
                  <div className="roadmap-title-area">
                    <Check size={22} className="roadmap-title-icon" />
                    <h2>Interactive Restaurant Onboarding Roadmap</h2>
                  </div>
                  <span className="roadmap-progress-badge">
                    {Object.values(roadmapChecklist).filter(Boolean).length} / 5 Done
                  </span>
                </div>
                <p className="roadmap-desc">Use this step-by-step checklist to coordinate your managers and cashiers as you configure your new restaurant location.</p>
                
                <div className="roadmap-list">
                  <div className={`roadmap-item ${roadmapChecklist['brand'] ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      id="step-brand" 
                      checked={roadmapChecklist['brand']} 
                      onChange={() => toggleRoadmapItem('brand')}
                    />
                    <label htmlFor="step-brand">
                      <strong>1. Set General Brand Details</strong>
                      <span>Setup your official restaurant name, addresses, and printer layouts. <button className="roadmap-inline-link" onClick={() => setActiveArticleId('admin-settings')}>View General Settings Guide</button></span>
                    </label>
                  </div>
                  
                  <div className={`roadmap-item ${roadmapChecklist['taxes'] ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      id="step-taxes" 
                      checked={roadmapChecklist['taxes']} 
                      onChange={() => toggleRoadmapItem('taxes')}
                    />
                    <label htmlFor="step-taxes">
                      <strong>2. Setup Tax Registry (GST/VAT)</strong>
                      <span>Ensure your legal receipt outputs display compliant tax coordinates. <button className="roadmap-inline-link" onClick={() => setActiveArticleId('initial-setup-checklist')}>View Taxes Checklist</button></span>
                    </label>
                  </div>

                  <div className={`roadmap-item ${roadmapChecklist['tables'] ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      id="step-tables" 
                      checked={roadmapChecklist['tables']} 
                      onChange={() => toggleRoadmapItem('tables')}
                    />
                    <label htmlFor="step-tables">
                      <strong>3. Map Floor Table Seating Maps</strong>
                      <span>Draw spatial coordinates to display tables dynamically. <button className="roadmap-inline-link" onClick={() => setActiveArticleId('floor-manager-waiter')}>View Table Layout Guide</button></span>
                    </label>
                  </div>

                  <div className={`roadmap-item ${roadmapChecklist['menu'] ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      id="step-menu" 
                      checked={roadmapChecklist['menu']} 
                      onChange={() => toggleRoadmapItem('menu')}
                    />
                    <label htmlFor="step-menu">
                      <strong>4. Upload Menu Catalog & Modifiers</strong>
                      <span>Establish main menu dishes, categories, and customization add-ons. <button className="roadmap-inline-link" onClick={() => setActiveArticleId('menu-catalog-manager')}>View Menu Catalog Guide</button></span>
                    </label>
                  </div>

                  <div className={`roadmap-item ${roadmapChecklist['employees'] ? 'checked' : ''}`}>
                    <input 
                      type="checkbox" 
                      id="step-employees" 
                      checked={roadmapChecklist['employees']} 
                      onChange={() => toggleRoadmapItem('employees')}
                    />
                    <label htmlFor="step-employees">
                      <strong>5. Invite Staff & Configure Geofencing</strong>
                      <span>Add waitstaff or cashiers and configure GPS geofence checks. <button className="roadmap-inline-link" onClick={() => setActiveArticleId('employee-management')}>View Employee Setup Guide</button></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ) : activeArticle ? (
            /* Rich Article Render */
            <article>
              {/* Breadcrumbs */}
              <div className="breadcrumbs">
                <span className="breadcrumb-link" onClick={() => setActiveArticleId('home')}>Help Home</span>
                {activeArticle.breadcrumbs.map((crumb, idx) => (
                  <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span className="breadcrumb-separator">/</span>
                    <span>{crumb}</span>
                  </span>
                ))}
              </div>

              {/* Title & Route Path */}
              <div className="article-header-row">
                <h1>{activeArticle.name}</h1>
                {activeArticle.path && (
                  <div className="api-path-badge-wrapper" onClick={() => handleCopyPath(activeArticle.path || '')} title="Click to copy path">
                    <span className="api-path-text">{activeArticle.path}</span>
                    <Copy className={`copy-path-icon ${copiedPath ? 'copied' : ''}`} size={13} />
                    {copiedPath && <span className="copy-path-tooltip">Copied!</span>}
                  </div>
                )}
              </div>

              {/* Allowed Roles & Module badges */}
              <div className="article-meta-badges">
                {activeArticle.moduleKey && (
                  <span className="meta-badge module-badge">
                    <span className="badge-bullet"></span> {activeArticle.moduleKey} Module
                  </span>
                )}
                {activeArticle.roles && activeArticle.roles.length > 0 && (
                  <span className="meta-badge roles-badge" title={activeArticle.roles.join(', ')}>
                    Allowed Roles: {activeArticle.roles.slice(0, 3).join(', ')}{activeArticle.roles.length > 3 ? '...' : ''}
                  </span>
                )}
              </div>

              {/* Article Lead Description */}
              <p className="article-lead">{activeArticle.description}</p>

              {/* Mac-Style Screenshot Window Frame */}
              {activeArticle.screenshot && (
                <div 
                  className="screenshot-window"
                  onClick={() => setLightboxImage({
                    src: activeArticle.screenshot || '',
                    caption: activeArticle.name
                  })}
                >
                  <div className="screenshot-window-header">
                    <div className="mac-dot red"></div>
                    <div className="mac-dot yellow"></div>
                    <div className="mac-dot green"></div>
                    <div className="window-header-title">{activeArticle.name} - Screen Preview</div>
                    <div className="window-zoom-hint"><ZoomIn size={14} /> Click to expand</div>
                  </div>
                  <div className="screenshot-window-body">
                    <img 
                      src={activeArticle.screenshot} 
                      alt={activeArticle.name} 
                      className="screenshot-window-img"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                        const sibling = (e.target as HTMLElement).parentElement?.nextElementSibling;
                        if (sibling) (sibling as HTMLElement).style.display = 'flex';
                      }}
                    />
                  </div>
                  <div className="screenshot-placeholder-panel" style={{ display: 'none' }}>
                    <ZoomIn size={36} style={{ color: 'hsl(var(--text-muted))' }} />
                    <span style={{ fontSize: '0.9rem' }}>Visual Interface Screenshot - Click to expand</span>
                  </div>
                </div>
              )}

              {/* Article Content Sections */}
              {activeArticle.sections.map(section => (
                <section key={section.id} id={section.id} className="article-content-section">
                  <h2>{section.title}</h2>
                  
                  {/* Paragraphs */}
                  {section.content.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {/* Bullet points */}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="article-bullets-list">
                      {section.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {/* Numbered steps */}
                  {section.steps && section.steps.length > 0 && (
                    <ol className="article-steps-list">
                      {section.steps.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ol>
                  )}

                  {/* Section screenshot */}
                  {section.screenshot && (
                    <figure
                      className="section-screenshot"
                      onClick={() => setLightboxImage({
                        src: section.screenshot || '',
                        caption: section.screenshotCaption || section.title
                      })}
                    >
                      <img src={section.screenshot} alt={section.screenshotCaption || section.title} loading="lazy" />
                      {section.screenshotCaption && <figcaption>{section.screenshotCaption}</figcaption>}
                    </figure>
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

              <div className="article-footer-divider"></div>

              {/* Feedback Widget */}
              <div className="article-feedback-panel">
                {feedbackSubmitted ? (
                  <div className="feedback-success-message">
                    <Check size={20} className="success-icon" />
                    <span>Thank you for your response! This helps us continuously optimize our documentation files.</span>
                  </div>
                ) : (
                  <>
                    <span className="feedback-label">Was this article helpful?</span>
                    <div className="feedback-actions">
                      <button className="feedback-button yes" onClick={() => setFeedbackSubmitted('yes')}>
                        <ThumbsUp size={16} /> Yes
                      </button>
                      <button className="feedback-button no" onClick={() => setFeedbackSubmitted('no')}>
                        <ThumbsDown size={16} /> No
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Navigation Footer */}
              <div className="article-navigation-footer">
                {prevArticle ? (
                  <button 
                    className="nav-footer-btn prev"
                    onClick={() => {
                      setActiveArticleId(prevArticle.id);
                      setFeedbackSubmitted(null);
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                  >
                    <ArrowLeft size={16} style={{ marginRight: '8px' }} />
                    <div className="nav-footer-text-wrapper">
                      <span className="nav-label">Previous Option</span>
                      <span className="nav-title">{prevArticle.name}</span>
                    </div>
                  </button>
                ) : <div />}

                {nextArticle ? (
                  <button 
                    className="nav-footer-btn next"
                    onClick={() => {
                      setActiveArticleId(nextArticle.id);
                      setFeedbackSubmitted(null);
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                  >
                    <div className="nav-footer-text-wrapper" style={{ alignItems: 'flex-end' }}>
                      <span className="nav-label">Next Option</span>
                      <span className="nav-title">{nextArticle.name}</span>
                    </div>
                    <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                  </button>
                ) : <div />}
              </div>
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
        {activeArticleId !== 'home' && activeArticle && activeArticle.sections.length > 0 && (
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

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button 
          className="back-to-top-btn" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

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
