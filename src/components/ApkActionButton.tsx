import { useState } from 'react';
import { Clock, Download, ExternalLink, Loader2 } from 'lucide-react';
import { isValidHttpsUrl, type Language } from '../types/app';

interface ApkActionButtonProps {
  apkUrl: string;
  versionName: string;
  lang: Language;
  size?: 'md' | 'lg';
  onRealDownload: () => Promise<void>;
  onPendingClick: () => void;
  className?: string;
}

export function ApkActionButton({
  apkUrl,
  versionName,
  lang,
  size = 'lg',
  onRealDownload,
  onPendingClick,
  className = '',
}: ApkActionButtonProps) {
  const [busy, setBusy] = useState(false);
  const trimmed = apkUrl.trim();
  const hasRealApk = Boolean(trimmed && isValidHttpsUrl(trimmed));

  const sizeClass =
    size === 'lg'
      ? 'px-7 py-4 text-base rounded-xl'
      : 'px-5 py-2.5 text-sm rounded-lg';

  if (!hasRealApk) {
    return (
      <button
        type="button"
        onClick={onPendingClick}
        className={`inline-flex items-center justify-center gap-2.5 ${sizeClass} bg-[#EAF2ED] dark:bg-[#14261D] text-[#284435] dark:text-[#BFD5C8] border border-[#C8DACF] dark:border-[#244234] font-semibold hover:bg-[#DFECE4] dark:hover:bg-[#1A3125] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${className}`}
      >
        <Clock className="w-5 h-5 shrink-0" />
        <span>
          {lang === 'bn' ? 'APK লিংক শীঘ্রই প্রকাশ হবে' : 'APK Release Pending'}
        </span>
      </button>
    );
  }

  const handleClick = async () => {
    setBusy(true);
    try {
      await onRealDownload();
    } catch {
      // Never block user from reaching the real APK URL if analytics counter encounters an error
    } finally {
      setBusy(false);
    }
    const anchor = document.createElement('a');
    anchor.href = trimmed;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className={`inline-flex items-center justify-center gap-2.5 ${sizeClass} bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] font-bold shadow-[0_12px_28px_-10px_rgba(6,95,70,0.55)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#08100C] ${className}`}
    >
      {busy ? <Loader2 className="w-5 h-5 animate-spin shrink-0" /> : <Download className="w-5 h-5 shrink-0" />}
      <span>
        {lang === 'bn' ? `APK ডাউনলোড করুন (v${versionName})` : `Download APK (v${versionName})`}
      </span>
      <ExternalLink className="w-4 h-4 opacity-80 shrink-0" />
    </button>
  );
}
