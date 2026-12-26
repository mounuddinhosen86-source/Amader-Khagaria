import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Language, ScreenshotItem } from '../types/app';
import { PhonePreview } from './PhonePreview';

interface ScreenshotModalProps {
  item: ScreenshotItem | null;
  lang: Language;
  onClose: () => void;
}

export function ScreenshotModal({ item, lang, onClose }: ScreenshotModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'bn' ? item.titleBn : item.titleEn}
      onClick={onClose}
    >
      <div
        className="relative max-w-sm w-full bg-white dark:bg-[#0F1B15] border border-[#DCE8E0] dark:border-[#20382C] rounded-3xl p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {lang === 'bn' ? item.titleBn : item.titleEn}
            </h2>
            <p className="text-xs text-[#4F6B5C] dark:text-[#96B2A3] mt-0.5">
              {lang === 'bn' ? item.captionBn : item.captionEn}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-[#D4E2D9] dark:border-[#244032] flex items-center justify-center text-[#102018] dark:text-[#EAF3ED] hover:bg-[#F3F8F5] dark:hover:bg-[#16281F] shrink-0 cursor-pointer"
            aria-label="Close preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <PhonePreview item={item} lang={lang} />
      </div>
    </div>
  );
}
