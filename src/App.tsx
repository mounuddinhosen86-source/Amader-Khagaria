import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScreenshotModal } from './components/ScreenshotModal';
import { AdminPage } from './components/pages/AdminPage';
import { ContactPage } from './components/pages/ContactPage';
import { DownloadPage } from './components/pages/DownloadPage';
import { HomePage } from './components/pages/HomePage';
import {
  AboutPage,
  FeaturesPage,
  GuidePage,
  PrivacyPage,
  ScreenshotsPage,
} from './components/pages/InfoPages';
import { auth, testConnection } from './lib/firebase';
import {
  fetchActiveAnnouncements,
  fetchAppConfig,
  fetchDownloadCount,
  fetchScreenshots,
  recordRealDownload,
} from './lib/firestoreService';
import {
  type AnnouncementItem,
  type AppConfig,
  DEFAULT_APP_CONFIG,
  DEFAULT_SCREENSHOTS,
  type Language,
  type PageId,
  type ScreenshotItem,
  type ThemeMode,
} from './types/app';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'features',
  'screenshots',
  'download',
  'guide',
  'contact',
  'privacy',
  'admin',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').trim() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialLang(): Language {
  try {
    const saved = localStorage.getItem('ak_lang');
    if (saved === 'en' || saved === 'bn') return saved;
  } catch {
    // ignore storage restriction
  }
  return 'bn';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('ak_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage restriction
  }
  return 'light';
}

function AppShell() {
  const [page, setPage] = useState<PageId>(getInitialPage);
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  const [config, setConfig] = useState<AppConfig>(DEFAULT_APP_CONFIG);
  const [screenshots, setScreenshots] = useState<ScreenshotItem[]>(DEFAULT_SCREENSHOTS);
  const [hasCustomScreenshots, setHasCustomScreenshots] = useState(false);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [downloadCount, setDownloadCount] = useState<number | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState<ScreenshotItem | null>(null);

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ak_theme', theme);
    } catch {
      // ignore storage restriction
    }
  }, [theme]);

  // Sync lang attribute on <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    try {
      localStorage.setItem('ak_lang', lang);
    } catch {
      // ignore storage restriction
    }
  }, [lang]);

  // Sync URL hash for back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setPage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Auth listener + initial connection check
  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Load public Firestore data
  const refreshPublicData = useCallback(async () => {
    const [configRes, countRes, shotsRes, annsRes] = await Promise.allSettled([
      fetchAppConfig(),
      fetchDownloadCount(),
      fetchScreenshots(),
      fetchActiveAnnouncements(),
    ]);

    if (configRes.status === 'fulfilled') {
      setConfig(configRes.value.config);
    }
    if (countRes.status === 'fulfilled') {
      setDownloadCount(countRes.value);
    }
    if (shotsRes.status === 'fulfilled' && shotsRes.value.length > 0) {
      setScreenshots(shotsRes.value);
      setHasCustomScreenshots(true);
    } else {
      setScreenshots(DEFAULT_SCREENSHOTS);
      setHasCustomScreenshots(false);
    }
    if (annsRes.status === 'fulfilled') {
      setAnnouncements(annsRes.value);
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const handleNavigate = (target: PageId) => {
    setPage(target);
    window.location.hash = target === 'home' ? '' : target;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRealDownload = async () => {
    const next = await recordRealDownload();
    setDownloadCount(next);
  };

  const brandName = lang === 'bn' ? config.appNameBn : config.appNameEn;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102018] dark:bg-[#08100C] dark:text-[#EAF3ED] transition-colors duration-150">
      <Header
        brandName={brandName}
        currentPage={page}
        lang={lang}
        theme={theme}
        onNavigate={handleNavigate}
        onToggleLang={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            config={config}
            screenshots={screenshots}
            announcements={announcements}
            downloadCount={downloadCount}
            lang={lang}
            theme={theme}
            onNavigate={handleNavigate}
            onToggleLang={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            onRealDownload={handleRealDownload}
            onSelectScreenshot={setSelectedScreenshot}
          />
        )}
        {page === 'about' && (
          <AboutPage config={config} lang={lang} onNavigate={handleNavigate} />
        )}
        {page === 'features' && (
          <FeaturesPage lang={lang} onNavigate={handleNavigate} />
        )}
        {page === 'screenshots' && (
          <ScreenshotsPage
            screenshots={screenshots}
            lang={lang}
            onSelectScreenshot={setSelectedScreenshot}
          />
        )}
        {page === 'download' && (
          <DownloadPage
            config={config}
            downloadCount={downloadCount}
            lang={lang}
            onNavigate={handleNavigate}
            onRealDownload={handleRealDownload}
          />
        )}
        {page === 'guide' && <GuidePage lang={lang} onNavigate={handleNavigate} />}
        {page === 'contact' && <ContactPage config={config} lang={lang} />}
        {page === 'privacy' && <PrivacyPage config={config} lang={lang} />}
        {page === 'admin' && (
          <AdminPage
            config={config}
            screenshots={screenshots}
            hasCustomScreenshots={hasCustomScreenshots}
            downloadCount={downloadCount}
            lang={lang}
            authUser={authUser}
            authReady={authReady}
            onDataChanged={refreshPublicData}
          />
        )}
      </main>

      <Footer
        config={config}
        lang={lang}
        theme={theme}
        onNavigate={handleNavigate}
        onToggleLang={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <ScreenshotModal
        item={selectedScreenshot}
        lang={lang}
        onClose={() => setSelectedScreenshot(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}
