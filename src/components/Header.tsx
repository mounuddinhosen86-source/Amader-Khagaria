import { useState } from 'react';
import { Download, Globe, Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react';
import { getAllPageLinks, getNavItems } from '../data/copy';
import type { Language, PageId, ThemeMode } from '../types/app';

interface HeaderProps {
  brandName: string;
  currentPage: PageId;
  lang: Language;
  theme: ThemeMode;
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function Header({
  brandName,
  currentPage,
  lang,
  theme,
  onNavigate,
  onToggleLang,
  onToggleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = getNavItems(lang);
  const allLinks = getAllPageLinks(lang);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#08100C]/95 backdrop-blur-md border-b border-[#DFEAE3] dark:border-[#1B2F25]">
      {/* Strict 3-zone Top Bar Contract */}
      <div className="max-w-[1200px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-lg font-bold tracking-tight text-[#064E3B] dark:text-[#ECFDF5] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46] rounded-md"
        >
          {brandName}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46] rounded-sm ${
                  active
                    ? 'text-[#065F46] dark:text-[#34D399] border-[#065F46] dark:border-[#34D399]'
                    : 'text-[#3F594A] dark:text-[#A3BEB0] border-transparent hover:text-[#064E3B] dark:hover:text-white hover:border-[#A7C4B4] dark:hover:border-[#2C4E3D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action on desktop + mobile drawer button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('download')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46]"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{lang === 'bn' ? 'APK ডাউনলোড' : 'Download APK'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4E2D9] dark:border-[#20382C] text-[#102018] dark:text-[#EAF3ED] hover:bg-[#F2F7F4] dark:hover:bg-[#122219] cursor-pointer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#DFEAE3] dark:border-[#1B2F25] bg-white dark:bg-[#0B1610] px-4 py-4 space-y-4">
          <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile navigation">
            {allLinks.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EAF4EE] dark:bg-[#064E3B]/50 text-[#064E3B] dark:text-[#6EE7B7]'
                      : 'text-[#354E40] dark:text-[#A9C4B6] hover:bg-[#F4F8F5] dark:hover:bg-[#122219]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#E3ECE6] dark:border-[#1C3126] flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D4E2D9] dark:border-[#223A2E] text-xs font-semibold text-[#1A3325] dark:text-[#DCEAE2] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D4E2D9] dark:border-[#223A2E] text-xs font-semibold text-[#1A3325] dark:text-[#DCEAE2] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === 'dark' ? (lang === 'bn' ? 'লাইট' : 'Light') : lang === 'bn' ? 'ডার্ক' : 'Dark'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D4E2D9] dark:border-[#223A2E] text-xs font-semibold text-[#065F46] dark:text-[#34D399] ml-auto cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'অ্যাডমিন' : 'Admin'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
