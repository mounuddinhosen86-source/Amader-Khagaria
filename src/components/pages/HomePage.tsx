import {
  AlertTriangle,
  ArrowRight,
  Bus,
  Globe,
  GraduationCap,
  HeartPulse,
  Info,
  Megaphone,
  Moon,
  Newspaper,
  Shield,
  Smartphone,
  Stethoscope,
  Store,
  Sun,
} from 'lucide-react';
import { CORE_FEATURES, type FeatureItem } from '../../data/copy';
import {
  type AnnouncementItem,
  type AppConfig,
  HERO_LANDSCAPE_IMAGE,
  type Language,
  type PageId,
  type ScreenshotItem,
  type ThemeMode,
} from '../../types/app';
import { ApkActionButton } from '../ApkActionButton';
import { BrandMark } from '../BrandMark';
import { PhonePreview } from '../PhonePreview';

interface HomePageProps {
  config: AppConfig;
  screenshots: ScreenshotItem[];
  announcements: AnnouncementItem[];
  downloadCount: number | null;
  lang: Language;
  theme: ThemeMode;
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onRealDownload: () => Promise<void>;
  onSelectScreenshot: (item: ScreenshotItem) => void;
}

const FEATURE_ICON_MAP: Record<FeatureItem['iconKey'], typeof HeartPulse> = {
  'heart-pulse': HeartPulse,
  stethoscope: Stethoscope,
  bus: Bus,
  newspaper: Newspaper,
  store: Store,
  'graduation-cap': GraduationCap,
  megaphone: Megaphone,
  shield: Shield,
};

export function HomePage({
  config,
  screenshots,
  announcements,
  downloadCount,
  lang,
  theme,
  onNavigate,
  onToggleLang,
  onToggleTheme,
  onRealDownload,
  onSelectScreenshot,
}: HomePageProps) {
  const isBn = lang === 'bn';
  const primaryAnnouncement = announcements.find((a) => a.isActive);
  const metaParts: string[] = [
    `v${config.versionName}`,
    isBn ? 'শুধুমাত্র Android' : 'Android Only',
  ];
  if (config.fileSize) metaParts.push(config.fileSize);
  if (downloadCount !== null && downloadCount > 0) {
    metaParts.push(
      isBn
        ? `${downloadCount.toLocaleString('en-US')} বার ডাউনলোড`
        : `${downloadCount.toLocaleString('en-US')} downloads`,
    );
  }

  return (
    <div className="space-y-20 pb-20">
      {/* Subtle Utility Bar inside Main (keeps Top Header strictly 3-zone) */}
      <div className="border-b border-[#E6EFE9] dark:border-[#182B21] bg-[#F7FAF8] dark:bg-[#0B140F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#445F50] dark:text-[#98B4A6]">
          <div className="flex flex-wrap items-center gap-2 font-medium tabular-nums">
            <span>{isBn ? 'অফিসিয়াল অ্যান্ড্রয়েড রিলিজ' : 'Official Android Release'}</span>
            <span aria-hidden="true">·</span>
            <span>{metaParts.join(' · ')}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#D4E2D9] dark:border-[#21382C] bg-white dark:bg-[#101D16] font-semibold text-[#183124] dark:text-[#DDEBE3] hover:border-[#065F46] dark:hover:border-[#34D399] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isBn ? 'English' : 'বাংলা'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#D4E2D9] dark:border-[#21382C] bg-white dark:bg-[#101D16] font-semibold text-[#183124] dark:text-[#DDEBE3] hover:border-[#065F46] dark:hover:border-[#34D399] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === 'dark' ? (isBn ? 'লাইট' : 'Light') : isBn ? 'ডার্ক' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Announcement (only shown when Admin publishes an active notice) */}
      {primaryAnnouncement && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-12">
          <div
            className={`rounded-xl border px-4 py-3.5 flex items-start gap-3 ${
              primaryAnnouncement.severity === 'urgent'
                ? 'bg-red-50 dark:bg-red-950/35 border-red-200 dark:border-red-900/60 text-red-900 dark:text-red-100'
                : primaryAnnouncement.severity === 'update'
                  ? 'bg-[#ECFDF5] dark:bg-[#064E3B]/35 border-[#A7F3D0] dark:border-[#065F46] text-[#064E3B] dark:text-[#D1FAE5]'
                  : 'bg-[#F4F8F5] dark:bg-[#112018] border-[#D7E5DC] dark:border-[#20382C] text-[#173022] dark:text-[#DCEAE2]'
            }`}
          >
            {primaryAnnouncement.severity === 'urgent' ? (
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            ) : (
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                {isBn ? primaryAnnouncement.titleBn : primaryAnnouncement.titleEn}
              </p>
              {(isBn ? primaryAnnouncement.bodyBn : primaryAnnouncement.bodyEn) && (
                <p className="text-xs opacity-90 mt-0.5 leading-relaxed">
                  {isBn ? primaryAnnouncement.bodyBn : primaryAnnouncement.bodyEn}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-4">
              <BrandMark size="xl" />
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-[#065F46] dark:text-[#34D399]">
                  AMADER KHAGARIA
                </p>
                <p className="text-base sm:text-lg font-bold text-[#102018] dark:text-[#EAF3ED]">
                  {isBn ? config.appNameBn : config.appNameEn}
                </p>
                <p className="text-xs text-[#516C5D] dark:text-[#96B2A3] mt-0.5">
                  {isBn
                    ? 'আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।'
                    : 'Our area, our identity, our Khagaria.'}
                </p>
              </div>
            </div>

            <h1 className="text-[clamp(2.15rem,4.2vw,3.45rem)] font-bold leading-[1.15] tracking-tight text-[#0A1F14] dark:text-[#F0F7F3] text-balance">
              {isBn ? config.taglineBn : config.taglineEn}
            </h1>

            <p className="text-base sm:text-lg text-[#3D5748] dark:text-[#A9C4B6] leading-relaxed max-w-2xl">
              {isBn ? config.shortDescBn : config.shortDescEn}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
              <ApkActionButton
                apkUrl={config.apkUrl}
                versionName={config.versionName}
                lang={lang}
                size="lg"
                onRealDownload={onRealDownload}
                onPendingClick={() => onNavigate('download')}
              />
              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-white dark:bg-[#101D16] hover:bg-[#F3F8F5] dark:hover:bg-[#15281E] text-[#102018] dark:text-[#EAF3ED] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isBn ? 'ইনস্টলেশন গাইড' : 'Installation Guide'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#516C5D] dark:text-[#96B2A3] pt-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#065F46] dark:text-[#6EE7B7]">
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                {isBn ? 'শুধুমাত্র Android APK' : 'Android APK Only'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">v{config.versionName}</span>
              {config.minAndroid && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{config.minAndroid}</span>
                </>
              )}
              {config.releaseDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{config.releaseDate}</span>
                </>
              )}
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#DCE8E0] dark:border-[#1E352A] bg-[#064E3B] min-h-[340px] lg:min-h-[460px]">
            <img
              src={HERO_LANDSCAPE_IMAGE}
              alt={
                isBn
                  ? 'সবুজ শ্যামল খাগরিয়ার সকালের প্রাকৃতিক দৃশ্য'
                  : 'Lush green morning landscape representing Khagaria'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041E15]/85 via-[#041E15]/25 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
              <p className="text-xs font-medium text-emerald-200 mb-1">
                {isBn ? 'কমিউনিটি সুপার অ্যাপ' : 'Community Super App'}
              </p>
              <p className="text-xl sm:text-2xl font-bold leading-snug text-balance">
                {isBn
                  ? 'এলাকার প্রয়োজনীয় সব সেবা এখন আপনার হাতের মুঠোয়।'
                  : 'Essential local services for Khagaria, right in your pocket.'}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Release Metadata Strip below Hero */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#DFEAE3] dark:bg-[#1C3227] rounded-2xl overflow-hidden border border-[#DFEAE3] dark:border-[#1C3227]">
          <StatCell
            label={isBn ? 'সর্বশেষ সংস্করণ' : 'Latest Version'}
            value={`v${config.versionName}`}
            mono
          />
          <StatCell
            label={isBn ? 'APK ফাইলের আকার' : 'File Size'}
            value={config.fileSize || (isBn ? 'প্রকাশের পর যুক্ত হবে' : 'Pending upload')}
            mono={Boolean(config.fileSize)}
          />
          <StatCell
            label={isBn ? 'কমপ্যাটিবিলিটি' : 'Compatibility'}
            value={config.minAndroid || 'Android 7.0+'}
          />
          <StatCell
            label={isBn ? 'মোট ডাউনলোড' : 'Total Downloads'}
            value={
              downloadCount !== null && downloadCount > 0
                ? downloadCount.toLocaleString('en-US')
                : isBn
                  ? 'নতুন রিলিজ'
                  : 'New release'
            }
            mono={downloadCount !== null && downloadCount > 0}
          />
        </div>
      </section>

      {/* Screenshots Gallery Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E3ECE6] dark:border-[#1A2F24] pb-5">
          <div>
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399] mb-1">
              {isBn ? 'অ্যাপের ভেতরের ঝলক' : 'Inside the App'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? 'স্ক্রিনশট গ্যালারি' : 'App Screenshots'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('screenshots')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isBn ? 'সব স্ক্রিনশট দেখুন' : 'View all screenshots'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {screenshots.slice(0, 4).map((shot) => (
            <div key={shot.id} className="flex flex-col items-center text-center space-y-3.5">
              <PhonePreview
                item={shot}
                lang={lang}
                compact
                onClick={() => onSelectScreenshot(shot)}
              />
              <div>
                <h3 className="text-sm font-bold text-[#102018] dark:text-[#EAF3ED]">
                  {isBn ? shot.titleBn : shot.titleEn}
                </h3>
                <p className="text-xs text-[#4F6B5C] dark:text-[#96B2A3] mt-1 leading-relaxed max-w-[240px] mx-auto">
                  {isBn ? shot.captionBn : shot.captionEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Asymmetric Bento Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E3ECE6] dark:border-[#1A2F24] pb-5">
          <div>
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399] mb-1">
              {isBn ? 'কেন ব্যবহার করবেন' : 'What It Offers'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? 'মূল ফিচারসমূহ' : 'Core Features'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('features')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isBn ? 'বিস্তারিত ফিচার' : 'Explore all features'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_FEATURES.slice(0, 6).map((feature) => {
            const Icon = FEATURE_ICON_MAP[feature.iconKey];
            const isWide = feature.featured;
            return (
              <div
                key={feature.num}
                className={`rounded-2xl border border-[#DCE8E0] dark:border-[#1D3227] bg-white dark:bg-[#0F1B15] p-6 flex flex-col justify-between gap-4 ${
                  isWide ? 'lg:col-span-2 bg-[#F4F9F6] dark:bg-[#112119]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F3EC] dark:bg-[#064E3B]/55 text-[#065F46] dark:text-[#6EE7B7] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono-tabular text-[#6C8678] dark:text-[#6F8D7E]">
                    {feature.num}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#102018] dark:text-[#ECF5F0]">
                    {isBn ? feature.titleBn : feature.titleEn}
                  </h3>
                  <p className="text-sm text-[#466152] dark:text-[#A0BCAD] mt-1.5 leading-relaxed">
                    {isBn ? feature.descBn : feature.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[#064E3B] dark:bg-[#0C2B20] border border-[#065F46] dark:border-[#1A4B38] p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-xl">
            <p className="text-xs font-semibold text-emerald-200">
              {isBn ? 'শুধুমাত্র Android ডিভাইসের জন্য' : 'Exclusively for Android Devices'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-balance">
              {isBn
                ? 'খাগরিয়ার ডিজিটাল ঠিকানা এখন আপনার ফোনে রাখুন।'
                : 'Keep Khagaria connected on your Android phone.'}
            </h2>
            <p className="text-sm text-emerald-100/85 leading-relaxed">
              {isBn
                ? 'সরাসরি অফিসিয়াল APK ডাউনলোড করুন এবং সহজ ৪ ধাপের ইনস্টলেশন গাইড অনুসরণ করুন।'
                : 'Download directly from the official link and follow the simple 4-step Android setup guide.'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('download')}
              className="px-6 py-3.5 rounded-xl bg-white text-[#064E3B] hover:bg-emerald-50 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isBn ? 'ডাউনলোড পেজে যান' : 'Go to Download Page'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3.5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isBn ? 'যোগাযোগ করুন' : 'Contact Us'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCell({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="bg-white dark:bg-[#0F1B15] px-5 py-4">
      <p className="text-xs text-[#577363] dark:text-[#8EAA9B]">{label}</p>
      <p
        className={`mt-1 text-base font-bold text-[#0E2418] dark:text-[#ECF5F0] truncate ${
          mono ? 'font-mono-tabular' : ''
        }`}
      >
        {value}
      </p>
    </div>
  );
}
