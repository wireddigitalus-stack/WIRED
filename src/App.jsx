import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Menu, X, Zap, Cpu, MapPin, Film, Crown, BookOpen } from 'lucide-react';
import { BRAND_INFO } from './data/wiredData';
import SpiralHero from './components/SpiralHero';
import Since1999Section from './components/Since1999Section';
import AiSeoDashboardShowcase from './components/AiSeoDashboardShowcase';
import SeoPageIntro from './components/SeoPageIntro';
import { getSeoPageById } from './data/seoPages';
import {
  logTelemetryEvent,
  SITE_TREE_NODES,
  applySeoRouteMeta,
  resolveInitialSeoNodeFromUrl
} from './utils/telemetry';

function parseBlogPath(pathname = '') {
  const m = String(pathname).match(/^\/blog(?:\/([a-z0-9-]+))?\/?$/i);
  if (!m) return null;
  return { slug: m[1] || null };
}

const LegendsWall = lazy(() => import('./components/LegendsWall'));
const WorkScreeningRoom = lazy(() => import('./components/WorkScreeningRoom'));
const BodyCtaContactCard = lazy(() => import('./components/BodyCtaContactCard'));
const YellowFooter = lazy(() => import('./components/YellowFooter'));
const WiredOrbChatbot = lazy(() => import('./components/WiredOrbChatbot'));
const WebCreationView = lazy(() => import('./components/WebCreationView'));
const VideoProductionView = lazy(() => import('./components/VideoProductionView'));
const AdminDashboardView = lazy(() => import('./components/AdminDashboardView'));
const VideoLightboxModal = lazy(() => import('./components/VideoLightboxModal'));
const ContactModal = lazy(() => import('./components/ContactModal'));
const BlogView = lazy(() => import('./components/BlogView'));
const SeasonalAtmosphere = lazy(() => import('./components/seasonal/SeasonalAtmosphere'));
const FrostGlassOverlay = lazy(() => import('./components/FrostGlassOverlay'));
const HalloweenWebOverlay = lazy(() => import('./components/seasonal/themes/HalloweenWebOverlay'));

export default function App() {
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window === 'undefined') return 'home';
    if (window.location.hash === '#admin') return 'admin';
    if (parseBlogPath(window.location.pathname)) return 'blog';
    const initialNode = resolveInitialSeoNodeFromUrl();
    return initialNode?.tab || 'home';
  }); // 'home' | 'web' | 'video' | 'legends' | 'blog' | 'admin'
  const [blogSlug] = useState(() =>
    typeof window === 'undefined' ? null : parseBlogPath(window.location.pathname)?.slug || null
  );
  const [activeSection, setActiveSection] = useState(() => {
    const initialNode = resolveInitialSeoNodeFromUrl();
    return initialNode?.section || null;
  });
  const [activeSeoNodeId, setActiveSeoNodeId] = useState(() => {
    const initialNode = resolveInitialSeoNodeFromUrl();
    return initialNode?.id || 'root';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const showSeoIntro = Boolean(getSeoPageById(activeSeoNodeId)?.showIntro);
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deferredReady, setDeferredReady] = useState(false);
  const [seasonalHero, setSeasonalHero] = useState(null);

  useEffect(() => {
    const initialNode = resolveInitialSeoNodeFromUrl();
    if (initialNode) {
      applySeoRouteMeta(initialNode);
      if (initialNode.section) {
        setTimeout(() => {
          document.getElementById(initialNode.section)?.scrollIntoView({ behavior: 'smooth' });
        }, 220);
      }
    }

    // Hydrate below-the-fold sections & chatbot right after initial load so
    // stylesheet layout and above-the-fold height are 100% settled on Slow 4G.
    const markDeferred = () => setDeferredReady(true);
    let deferTimer = null;
    if (document.readyState === 'complete') {
      deferTimer = setTimeout(markDeferred, 40);
    } else {
      window.addEventListener('load', markDeferred, { once: true });
      deferTimer = setTimeout(markDeferred, 4000);
    }

    // Warm-prefetch secondary tab views during browser idle time so tab clicks are 0ms instant
    const prefetchSecondaryViews = () => {
      import('./components/WebCreationView').catch(() => {});
      import('./components/VideoProductionView').catch(() => {});
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(prefetchSecondaryViews, { timeout: 2500 });
      return () => {
        if (deferTimer) clearTimeout(deferTimer);
        window.removeEventListener('load', markDeferred);
        window.cancelIdleCallback?.(idleId);
      };
    }
    const timerId = setTimeout(prefetchSecondaryViews, 1800);
    return () => {
      if (deferTimer) clearTimeout(deferTimer);
      window.removeEventListener('load', markDeferred);
      clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 200 && Date.now() - (window.__wosSectionJumpTs || 0) > 900) {
        setActiveSection(null);
      }
    };
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setActiveSection(null);
        setActiveTab((prev) => (prev === 'admin' ? 'home' : 'admin'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    // Owner entrance: typing /#admin opens the dashboard without needing a refresh
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setActiveSection(null);
        setActiveTab('admin');
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const handleNavigateTab = (tab) => {
    setActiveTab(tab);
    setActiveSection(null);
    setMobileMenuOpen(false);
    if (tab === 'home') {
      setActiveSeoNodeId('root');
      applySeoRouteMeta(SITE_TREE_NODES.root);
    } else if (tab === 'web') {
      const webNode = SITE_TREE_NODES.services.find((n) => n.id === 'view-web-design');
      if (webNode) {
        setActiveSeoNodeId(webNode.id);
        applySeoRouteMeta(webNode);
      }
    } else if (tab === 'video') {
      const videoNode = SITE_TREE_NODES.services.find((n) => n.id === 'view-video-production');
      if (videoNode) {
        setActiveSeoNodeId(videoNode.id);
        applySeoRouteMeta(videoNode);
      }
    } else if (tab === 'legends') {
      const legendsNode = SITE_TREE_NODES.services.find((n) => n.id === 'view-legends-vault');
      if (legendsNode) {
        setActiveSeoNodeId(legendsNode.id);
        applySeoRouteMeta(legendsNode);
      }
    }
    logTelemetryEvent(
      'NAV_VIEW_SWITCH',
      `Visitor navigated to ${tab.toUpperCase()} view`,
      'engagement',
      tab === 'legends' ? 'legends_vault' : null
    );
    window.scrollTo({ top: 0 });
  };

  const scrollToElementCleanly = (sectionId) => {
    const jump = (behavior) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84);
      window.scrollTo({ top, behavior });
    };
    requestAnimationFrame(() => jump('smooth'));
    setTimeout(() => jump('smooth'), 240);
  };

  const handleSelectSeoNode = (node) => {
    if (!node) return;
    setActiveSeoNodeId(node.id);
    const targetTab = node.tab || 'home';
    setActiveTab(targetTab);
    setActiveSection(node.section || null);
    if (node.section) {
      scrollToElementCleanly(node.section);
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  const handleScrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (sectionId === 'legends') {
      handleNavigateTab('legends');
      return;
    }
    const sectionKeyMap = {
      'case-studies': 'case_studies_tricities',
      legends: 'legends_vault'
    };
    logTelemetryEvent(
      'SECTION_JUMP',
      `Visitor jumped to #${sectionId}`,
      'engagement',
      sectionKeyMap[sectionId] || null
    );
    window.__wosSectionJumpTs = Date.now();
    setActiveSection(sectionId);
    setActiveSeoNodeId('root');
    applySeoRouteMeta(SITE_TREE_NODES.root);
    if (activeTab !== 'home') {
      window.scrollTo(0, 0);
      setActiveTab('home');
    }
    scrollToElementCleanly(sectionId);
  };

  return (
    <div className="wired-app-shell">
      {/* ====================================================================
          SLEEK iOS LIQUID-GLASS FLOATING NAVIGATION BAR
         ==================================================================== */}
      <header className={`ios-burton-header-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="ios-dynamic-island-nav">
          {seasonalHero?.glassOverlay === 'frost' && (
            <Suspense fallback={null}>
              <FrostGlassOverlay variant="nav" />
            </Suspense>
          )}
          {seasonalHero?.glassOverlay === 'halloween' && (
            <Suspense fallback={null}>
              <HalloweenWebOverlay variant="nav" />
            </Suspense>
          )}
          {/* Left: Raven Emblem + WIRED ⚡ DIGITAL */}
          <button
            type="button"
            className="island-brand-pill"
            onClick={() => {
              if (seasonalHero?.seasonId === 'halloween') {
                window.dispatchEvent(new CustomEvent('wd-raven-click'));
              }
              handleNavigateTab('home');
            }}
            aria-label="Wired Digital Home"
          >
            <div className="island-raven-ring">
              <img
                src={BRAND_INFO.logoSrc}
                alt="Wired Digital Raven Logo"
                className="island-raven-logo"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <span className="island-brand-title">
              WIRED{' '}
              <svg
                viewBox="0 0 24 36"
                className="inline-yellow-bolt"
                aria-hidden="true"
              >
                <polygon
                  points="15,1 2,20 11,20 7,35 22,15 13,15"
                  fill="#FFEE00"
                />
              </svg>{' '}
              DIGITAL
            </span>
          </button>

          {/* Center: Clean Single-Line iOS Segmented Navigation Pills */}
          <nav className="island-nav-pills" aria-label="Main Navigation">
            <button
              type="button"
              className={`island-pill-btn ${activeTab === 'home' && !activeSection ? 'active' : ''}`}
              onClick={() => handleNavigateTab('home')}
            >
              <span>HOME</span>
            </button>

            <button
              type="button"
              className={`island-pill-btn ${activeTab === 'web' ? 'active' : ''}`}
              onClick={() => handleNavigateTab('web')}
            >
              <Cpu size={13} className="pill-icon-yellow" />
              <span>AI WEB &amp; SEO</span>
            </button>

            <button
              type="button"
              className={`island-pill-btn ${activeTab === 'home' && activeSection === 'case-studies' ? 'active' : ''}`}
              onClick={() => handleScrollToSection('case-studies')}
            >
              <MapPin size={13} className="pill-icon-yellow" />
              <span>LOCAL WORK</span>
            </button>

            <button
              type="button"
              className={`island-pill-btn ${activeTab === 'video' ? 'active' : ''}`}
              onClick={() => handleNavigateTab('video')}
            >
              <Film size={13} className="pill-icon-sub" />
              <span>VIDEO</span>
            </button>

            <button
              type="button"
              className={`island-pill-btn ${activeTab === 'legends' ? 'active' : ''}`}
              onClick={() => handleNavigateTab('legends')}
            >
              <Crown size={13} className="pill-icon-sub" />
              <span>LEGENDS</span>
            </button>

            <a
              href="/blog/"
              className={`island-pill-btn ${activeTab === 'blog' ? 'active' : ''}`}
            >
              <BookOpen size={13} className="pill-icon-yellow" />
              <span>BLOG</span>
            </a>
          </nav>

          {/* Right: Socials + Single-Line iOS CTA Pill */}
          <div className="island-right-cluster">
            {/* Social icons moved to footer only to give the BLOG nav pill room */}
            <button
              type="button"
              className="island-cta-pill"
              onClick={() => setContactOpen(true)}
            >
              <Zap size={13} fill="#050505" />
              <span>LET&apos;S TALK</span>
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile iOS Glass Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-ios-drawer">
            <button
              type="button"
              className={`mobile-nav-item ${activeTab === 'home' && !activeSection ? 'active' : ''}`}
              onClick={() => handleNavigateTab('home')}
            >
              <Zap size={14} fill="#FFEE00" color="#FFEE00" /> HOME
            </button>
            <button
              type="button"
              className={`mobile-nav-item ${activeTab === 'web' ? 'active' : ''}`}
              onClick={() => handleNavigateTab('web')}
            >
              <Cpu size={14} color="#FFEE00" /> AI SITE DESIGN, REDESIGN &amp; MODERNIZATION (AI-ERA SEO)
            </button>
            <button
              type="button"
              className={`mobile-nav-item ${activeTab === 'home' && activeSection === 'case-studies' ? 'active' : ''}`}
              onClick={() => handleScrollToSection('case-studies')}
            >
              <MapPin size={14} color="#FFEE00" /> RECENT BUILDS (FAST TRACK, TEAM VISION &amp; RINGGER LAW)
            </button>
            <button
              type="button"
              className={`mobile-nav-item ${activeTab === 'video' ? 'active' : ''}`}
              onClick={() => handleNavigateTab('video')}
            >
              <Film size={14} color="#FFEE00" /> VIDEO PRODUCTION (GLOBAL EDITING)
            </button>
            <button
              type="button"
              className={`mobile-nav-item ${activeTab === 'legends' ? 'active' : ''}`}
              onClick={() => handleNavigateTab('legends')}
            >
              <Crown size={14} color="#FFEE00" /> WORKING WITH LEGENDS (34)
            </button>
            <a
              href="/blog/"
              className={`mobile-nav-item ${activeTab === 'blog' ? 'active' : ''}`}
            >
              <BookOpen size={14} color="#FFEE00" /> BLOG (PRICING GUIDES &amp; CASE STUDIES)
            </a>
            <button
              type="button"
              className="btn-wired-yellow mobile-drawer-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                setContactOpen(true);
              }}
            >
              START A PROJECT
            </button>
          </div>
        )}
      </header>

      {/* Main Content View */}
      <main className="wired-main-content">
        {/* Landing intro for prerendered city / case-study / service routes */}
        {activeTab !== 'admin' && (
          <SeoPageIntro
            pageId={activeSeoNodeId}
            onOpenContact={() => setContactOpen(true)}
            onNavigateHome={() => handleNavigateTab('home')}
          />
        )}

        {activeTab === 'home' && (
          <>
            {!showSeoIntro && (
              <div className="home-hero-stage-wrap">
                {deferredReady && (
                  <Suspense fallback={null}>
                    <SeasonalAtmosphere onHeroStateChange={setSeasonalHero} />
                  </Suspense>
                )}
                <SpiralHero
                  onScrollToSection={handleScrollToSection}
                  onNavigateTab={handleNavigateTab}
                  seasonalHero={seasonalHero}
                />
              </div>
            )}
            <Since1999Section
              onNavigateTab={handleNavigateTab}
              onOpenVideoModal={(proj) => setActiveVideoModal(proj)}
              onOpenContact={() => setContactOpen(true)}
            />
            <AiSeoDashboardShowcase onOpenContact={() => setContactOpen(true)} />
            {deferredReady && (
              <Suspense fallback={null}>
                <LegendsWall />
                <WorkScreeningRoom
                  onOpenVideoModal={(proj) => setActiveVideoModal(proj)}
                  onNavigateTab={handleNavigateTab}
                />
              </Suspense>
            )}
          </>
        )}

        {activeTab === 'web' && (
          <Suspense fallback={null}>
            <WebCreationView
              onOpenContact={() => setContactOpen(true)}
              onNavigateTab={handleNavigateTab}
            />
            {/* Interactive live client dashboard demo lives here (moved off Home to
                keep the home page short). Opt-in/collapsed on phones. */}
            <AiSeoDashboardShowcase variant="demo" onOpenContact={() => setContactOpen(true)} />
            <LegendsWall />
          </Suspense>
        )}

        {activeTab === 'video' && (
          <Suspense fallback={null}>
            <VideoProductionView
              onOpenVideoModal={(proj) => setActiveVideoModal(proj)}
              onOpenContact={() => setContactOpen(true)}
              onNavigateTab={handleNavigateTab}
            />
            <LegendsWall />
          </Suspense>
        )}

        {activeTab === 'legends' && (
          <Suspense fallback={null}>
            <LegendsWall />
            <WorkScreeningRoom
              onOpenVideoModal={(proj) => setActiveVideoModal(proj)}
              onNavigateTab={handleNavigateTab}
            />
          </Suspense>
        )}

        {activeTab === 'blog' && (
          <Suspense fallback={null}>
            <BlogView slug={blogSlug} />
          </Suspense>
        )}

        {activeTab === 'admin' && (
          <Suspense fallback={null}>
            <AdminDashboardView onExitDashboard={() => handleNavigateTab('home')} />
          </Suspense>
        )}

        {/* Always-Visible In-Body Call-to-Action Contact Card */}
        {activeTab !== 'admin' && deferredReady && (
          <Suspense fallback={null}>
            <BodyCtaContactCard />
          </Suspense>
        )}
      </main>

      {/* Signature Full-Bleed Electric Yellow Footer Finale */}
      {activeTab !== 'admin' && deferredReady && (
        <Suspense fallback={null}>
          <YellowFooter
            onOpenContact={() => setContactOpen(true)}
            onNavigateTab={handleNavigateTab}
          />
        </Suspense>
      )}

      {/* Cinema Video Lightbox Modal */}
      {activeVideoModal && (
        <Suspense fallback={null}>
          <VideoLightboxModal
            project={activeVideoModal}
            onClose={() => setActiveVideoModal(null)}
          />
        </Suspense>
      )}

      {/* Project Inquiry / Contact Modal */}
      {contactOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={contactOpen}
            onClose={() => setContactOpen(false)}
          />
        </Suspense>
      )}

      {/* Floating Shiny Black Orb Lead-Capture Bot + 64-Bit Yellow/Green Retro Terminal */}
      {activeTab !== 'admin' && deferredReady && (
        <Suspense fallback={null}>
          <WiredOrbChatbot />
        </Suspense>
      )}
    </div>
  );
}
