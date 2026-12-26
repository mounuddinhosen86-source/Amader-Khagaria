import { Globe, Moon, ShieldCheck, Sun } from 'lucide-react';
import { getAllPageLinks } from '../data/copy';
import type { AppConfig, Language, PageId, ThemeMode } from '../types/app';
import { BrandMark } from './BrandMark';

interface FooterProps {
  config: AppConfig;
  lang: Language;
  theme: ThemeMode;
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function Footer({
  config,
  lang,
  theme,
  onNavigate,
  onToggleLang,
  onToggleTheme,
}: FooterProps) {
  const links = getAllPageLinks(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DFEAE3] dark:border-[#1B2F25] bg-[#F5F9F6] dark:bg-[#0A130E] text-[#102018] dark:text-[#EAF3ED]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark size="md" />
              <div>
                <p className="text-lg font-bold tracking-tight text-[#064E3B] dark:text-[#ECFDF5]">
                  {lang === 'bn' ? config.appNameBn : config.appNameEn}
                </p>
                <p className="text-xs font-medium text-[#4B6658] dark:text-[#96B2A3]">
                  AMADER KHAGARIA · Android Only
                </p>
              </div>
            </div>
            <p className="text-sm text-[#3F594A] dark:text-[#A3BEB0] max-w-sm leading-relaxed">
              {lang === 'bn'
                ? 'আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।'
                : 'Our area, our identity, our Khagaria.'}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CFDED5] dark:border-[#223A2E] bg-white dark:bg-[#101D16] text-xs font-semibold text-[#1A3325] dark:text-[#DCEAE2] hover:border-[#065F46] dark:hover:border-[#34D399] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CFDED5] dark:border-[#223A2E] bg-white dark:bg-[#101D16] text-xs font-semibold text-[#1A3325] dark:text-[#DCEAE2] hover:border-[#065F46] dark:hover:border-[#34D399] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>
                  {theme === 'dark'
                    ? lang === 'bn'
                      ? 'লাইট মোড'
                      : 'Light Mode'
                    : lang === 'bn'
                      ? 'ডার্ক মোড'
                      : 'Dark Mode'}
                </span>
              </button>
            </div>
          </div>

          {/* All Pages Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-[#064E3B] dark:text-[#ECFDF5] mb-3">
              {lang === 'bn' ? 'ওয়েবসাইট পেজসমূহ' : 'Site Pages'}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-[#425C4D] dark:text-[#9DB8AA] hover:text-[#065F46] dark:hover:text-[#34D399] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Management & Info */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#064E3B] dark:text-[#ECFDF5]">
              {lang === 'bn' ? 'প্লাটফর্ম ও ব্যবস্থাপনা' : 'Platform & Management'}
            </h3>
            <p className="text-sm text-[#425C4D] dark:text-[#9DB8AA] leading-relaxed">
              {lang === 'bn'
                ? 'বর্তমানে শুধুমাত্র অ্যান্ড্রয়েড APK সংস্করণ সরবরাহ করা হচ্ছে।'
                : 'Currently distributed exclusively as an official Android APK.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46] dark:text-[#34D399] hover:underline cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === 'bn' ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Dashboard'}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DFEAE3] dark:border-[#1B2F25] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#557061] dark:text-[#88A596]">
          <p>
            © {year} {lang === 'bn' ? 'আমাদের খাগরিয়া (AMADER KHAGARIA)' : 'AMADER KHAGARIA'}.{' '}
            {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>
          <p className="tabular-nums">
            {lang === 'bn' ? `সর্বশেষ সংস্করণ: v${config.versionName}` : `Latest release: v${config.versionName}`}
          </p>
        </div>
      </div>
    </footer>
  );
}
