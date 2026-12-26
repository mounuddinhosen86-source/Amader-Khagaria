import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  FileCheck2,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import { type AppConfig, isValidHttpsUrl, type Language, type PageId } from '../../types/app';
import { ApkActionButton } from '../ApkActionButton';
import { BrandMark } from '../BrandMark';

interface DownloadPageProps {
  config: AppConfig;
  downloadCount: number | null;
  lang: Language;
  onNavigate: (page: PageId) => void;
  onRealDownload: () => Promise<void>;
}

export function DownloadPage({
  config,
  downloadCount,
  lang,
  onNavigate,
  onRealDownload,
}: DownloadPageProps) {
  const isBn = lang === 'bn';
  const [copiedSha, setCopiedSha] = useState(false);
  const [pendingNotice, setPendingNotice] = useState(false);
  const hasRealApk = Boolean(config.apkUrl.trim() && isValidHttpsUrl(config.apkUrl.trim()));

  const handleCopySha = async () => {
    if (!config.sha256) return;
    try {
      await navigator.clipboard.writeText(config.sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      setCopiedSha(false);
    }
  };

  const releaseLines = (isBn ? config.releaseNotesBn : config.releaseNotesEn)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      {/* Main Download Card */}
      <section className="rounded-3xl border border-[#D8E5DD] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <BrandMark size="xl" useGenerated />
          <div className="space-y-1.5 flex-1">
            <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
              {isBn ? 'অফিসিয়াল অ্যান্ড্রয়েড রিলিজ' : 'Official Android Release'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? config.appNameBn : config.appNameEn}
            </h1>
            <p className="text-sm text-[#4B6658] dark:text-[#96B2A3]">
              {isBn ? config.taglineBn : config.taglineEn}
            </p>
          </div>
        </div>

        {/* Strict Android-Only Notice */}
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 p-4 flex items-start gap-3 text-amber-950 dark:text-amber-100">
          <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0 text-amber-700 dark:text-amber-400" />
          <p className="text-sm leading-relaxed">
            <span className="font-bold">
              {isBn ? 'গুরুত্বপূর্ণ সতর্কবার্তা: ' : 'Important Notice: '}
            </span>
            {isBn
              ? 'এই APK ফাইলটি শুধুমাত্র Android স্মার্টফোন ও ট্যাবলেটের জন্য। অন্য কোনো অপারেটিং সিস্টেমে এটি সমর্থিত নয়।'
              : 'This APK download is exclusively for Android phones and tablets. It is not compatible with non-Android devices.'}
          </p>
        </div>

        {/* Download CTA Row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <ApkActionButton
            apkUrl={config.apkUrl}
            versionName={config.versionName}
            lang={lang}
            size="lg"
            onRealDownload={onRealDownload}
            onPendingClick={() => setPendingNotice(true)}
          />
          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-[#CEDFD5] dark:border-[#244032] text-sm font-semibold text-[#13291D] dark:text-[#E1EFE7] hover:bg-[#F3F8F5] dark:hover:bg-[#13241B] transition-colors cursor-pointer"
          >
            <span>{isBn ? 'ইনস্টল করার নিয়ম' : 'Installation Steps'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {!hasRealApk && (
          <div
            className={`rounded-xl border p-4 text-sm leading-relaxed transition-colors ${
              pendingNotice
                ? 'border-[#065F46] dark:border-[#10B981] bg-[#EDF7F1] dark:bg-[#064E3B]/30 text-[#064E3B] dark:text-[#D1FAE5]'
                : 'border-[#DCE8E0] dark:border-[#20382C] bg-[#F7FAF8] dark:bg-[#0C1711] text-[#3F594A] dark:text-[#A3BEB0]'
            }`}
          >
            <p className="font-semibold mb-1">
              {isBn
                ? 'কোনো ভুয়া ডাউনলোড লিংক ব্যবহার করা হয়নি'
                : 'No placeholder or fake download link is active'}
            </p>
            <p>
              {isBn
                ? 'অ্যাডমিন এখনও অফিসিয়াল HTTPS APK ডাউনলোড লিংক যুক্ত করেননি। আপনি অ্যাডমিন হলে ড্যাশবোর্ডে লগইন করে সরাসরি APK URL এবং ফাইল সাইজ আপডেট করুন।'
                : 'The administrator has not yet published a live HTTPS APK URL. If you are the site admin, open the Admin Dashboard to enter your hosted APK URL and release metadata.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="mt-2.5 inline-flex items-center gap-1.5 font-bold text-[#065F46] dark:text-[#34D399] hover:underline cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isBn ? 'অ্যাডমিন ড্যাশবোর্ড খুলুন' : 'Open Admin Dashboard'}</span>
            </button>
          </div>
        )}

        {/* Metadata Table */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#DFEAE3] dark:bg-[#1C3227] rounded-2xl overflow-hidden border border-[#DFEAE3] dark:border-[#1C3227]">
          <MetaTile
            label={isBn ? 'ভার্সন' : 'Version'}
            value={`v${config.versionName} (${config.versionCode})`}
            mono
          />
          <MetaTile
            label={isBn ? 'ফাইলের আকার' : 'File Size'}
            value={config.fileSize || (isBn ? 'অনির্ধারিত' : 'Not set')}
            mono={Boolean(config.fileSize)}
          />
          <MetaTile
            label={isBn ? 'প্রকাশের তারিখ' : 'Release Date'}
            value={config.releaseDate || (isBn ? 'প্রকাশের পর' : 'Pending')}
            mono={Boolean(config.releaseDate)}
          />
          <MetaTile
            label={isBn ? 'Android ভার্সন' : 'Compatibility'}
            value={config.minAndroid || 'Android 7.0+'}
          />
        </div>

        {/* Real Download Count + Direct URL / SHA-256 */}
        <div className="space-y-4 pt-2 border-t border-[#E6EFE9] dark:border-[#1B3025]">
          {downloadCount !== null && downloadCount > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4F6B5C] dark:text-[#96B2A3]">
                {isBn ? 'মোট প্রকৃত ডাউনলোড ক্লিক' : 'Verified Download Clicks'}
              </span>
              <span className="font-mono-tabular font-bold text-[#064E3B] dark:text-[#6EE7B7]">
                {downloadCount.toLocaleString('en-US')}
              </span>
            </div>
          )}

          {hasRealApk && (
            <div className="text-xs space-y-1">
              <p className="font-semibold text-[#476253] dark:text-[#98B4A6]">
                {isBn ? 'ডিরেক্ট APK লিংক (HTTPS):' : 'Direct APK Source (HTTPS):'}
              </p>
              <p className="font-mono-tabular break-all text-[#102018] dark:text-[#DCEAE2] bg-[#F5F9F6] dark:bg-[#0B140F] border border-[#DFEAE3] dark:border-[#1B3025] rounded-lg px-3 py-2">
                {config.apkUrl}
              </p>
            </div>
          )}

          {config.sha256 && (
            <div className="text-xs space-y-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[#476253] dark:text-[#98B4A6] inline-flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>SHA-256 Checksum</span>
                </p>
                <button
                  type="button"
                  onClick={handleCopySha}
                  className="inline-flex items-center gap-1 text-[#065F46] dark:text-[#34D399] font-semibold hover:underline cursor-pointer"
                >
                  {copiedSha ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSha ? (isBn ? 'কপি হয়েছে' : 'Copied') : isBn ? 'কপি' : 'Copy'}</span>
                </button>
              </div>
              <p className="font-mono-tabular break-all text-[#102018] dark:text-[#DCEAE2] bg-[#F5F9F6] dark:bg-[#0B140F] border border-[#DFEAE3] dark:border-[#1B3025] rounded-lg px-3 py-2">
                {config.sha256}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Release Notes */}
      <section className="rounded-3xl border border-[#D8E5DD] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E6EFE9] dark:border-[#1B3025] pb-4">
          <h2 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
            {isBn ? 'রিলিজ নোটস (পরিবর্তনসমূহ)' : 'Release Notes'}
          </h2>
          <span className="text-xs font-mono-tabular text-[#557061] dark:text-[#96B2A3]">
            v{config.versionName}
          </span>
        </div>
        {releaseLines.length > 0 ? (
          <ul className="space-y-2 text-sm sm:text-base text-[#395344] dark:text-[#A9C4B6] leading-relaxed">
            {releaseLines.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-[#557061] dark:text-[#96B2A3]">
            {isBn ? 'রিলিজ নোটস এখনও যুক্ত করা হয়নি।' : 'No release notes published yet.'}
          </p>
        )}
      </section>

      {/* Platform Note */}
      <div className="flex items-center gap-2.5 text-xs text-[#557061] dark:text-[#96B2A3] justify-center text-center">
        <Smartphone className="w-4 h-4 shrink-0" />
        <span>
          {isBn
            ? 'APK ফাইলটি আলাদা নিরাপদ HTTPS সার্ভারে হোস্ট করা হয় যেন দ্রুত ও নির্ভরযোগ্য ডাউনলোড নিশ্চিত হয়।'
            : 'APK packages are hosted separately from the web portal for fast, reliable HTTPS delivery.'}
        </span>
      </div>
    </div>
  );
}

function MetaTile({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="bg-[#F8FBF9] dark:bg-[#0D1812] p-4">
      <p className="text-xs text-[#567262] dark:text-[#8EAA9B]">{label}</p>
      <p
        className={`mt-1 text-sm sm:text-base font-bold text-[#102018] dark:text-[#ECF5F0] ${
          mono ? 'font-mono-tabular' : ''
        }`}
      >
        {value}
      </p>
    </div>
  );
}
