import {
  AlertTriangle,
  Bus,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Megaphone,
  Newspaper,
  Shield,
  Smartphone,
  Stethoscope,
  Store,
} from 'lucide-react';
import { CORE_FEATURES, type FeatureItem, INSTALL_STEPS } from '../../data/copy';
import {
  type AppConfig,
  HERO_LANDSCAPE_IMAGE,
  type Language,
  type PageId,
  type ScreenshotItem,
} from '../../types/app';
import { BrandMark } from '../BrandMark';
import { PhonePreview } from '../PhonePreview';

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

export function AboutPage({
  config,
  lang,
  onNavigate,
}: {
  config: AppConfig;
  lang: Language;
  onNavigate: (page: PageId) => void;
}) {
  const isBn = lang === 'bn';
  const paragraphs = (isBn ? config.fullDescBn : config.fullDescEn)
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-4">
            <BrandMark size="lg" useGenerated />
            <div>
              <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
                {isBn ? 'আমাদের সম্পর্কে' : 'About the App'}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0A1F14] dark:text-[#F0F7F3] tracking-tight">
                {isBn ? config.appNameBn : config.appNameEn}
              </h1>
            </div>
          </div>

          <p className="text-lg font-semibold text-[#065F46] dark:text-[#6EE7B7]">
            {isBn
              ? 'আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।'
              : 'Our area, our identity, our Khagaria.'}
          </p>

          <div className="space-y-4 text-base text-[#375142] dark:text-[#A9C4B6] leading-relaxed max-w-2xl">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('download')}
              className="px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors cursor-pointer"
            >
              {isBn ? 'APK ডাউনলোড করুন' : 'Download APK'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-xl border border-[#CEDFD5] dark:border-[#223B2E] text-sm font-semibold text-[#13291D] dark:text-[#E1EFE7] hover:bg-[#F3F8F5] dark:hover:bg-[#13241B] transition-colors cursor-pointer"
            >
              {isBn ? 'আমাদের সাথে যোগাযোগ' : 'Contact Team'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#DCE8E0] dark:border-[#1E352A] min-h-[280px]">
          <img
            src={HERO_LANDSCAPE_IMAGE}
            alt={isBn ? 'খাগরিয়া কমিউনিটি' : 'Khagaria community'}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* App Specifications */}
      <div className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E3ECE6] dark:border-[#1B3025]">
          <h2 className="text-lg font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
            {isBn ? 'অ্যাপের সাধারণ তথ্য' : 'Application Details'}
          </h2>
        </div>
        <dl className="divide-y divide-[#E7EFEA] dark:divide-[#1A2D23] text-sm">
          {[
            [isBn ? 'অ্যাপের নাম' : 'App Name', `${config.appNameBn} (${config.appNameEn})`],
            [isBn ? 'প্লাটফর্ম' : 'Platform', isBn ? 'শুধুমাত্র Android (APK)' : 'Android Only (APK)'],
            [isBn ? 'সর্বশেষ সংস্করণ' : 'Latest Version', `v${config.versionName} (Build ${config.versionCode})`],
            [isBn ? 'অ্যান্ড্রয়েড সংস্করণ' : 'Compatibility', config.minAndroid || 'Android 7.0+'],
            [isBn ? 'অবস্থান' : 'Location', isBn ? config.contactAddressBn : config.contactAddressEn],
          ].map(([k, v]) => (
            <div key={k} className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-medium text-[#526D5E] dark:text-[#8FAA9C]">{k}</dt>
              <dd className="sm:col-span-2 font-semibold text-[#102018] dark:text-[#EAF3ED] font-mono-tabular">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function FeaturesPage({
  lang,
  onNavigate,
}: {
  lang: Language;
  onNavigate: (page: PageId) => void;
}) {
  const isBn = lang === 'bn';
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
          {isBn ? 'অ্যাপের সব সুবিধা' : 'Complete Capabilities'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3] text-balance">
          {isBn ? 'আমাদের খাগরিয়া অ্যাপের ফিচারসমূহ' : 'Everything inside Amader Khagaria'}
        </h1>
        <p className="text-base text-[#445F50] dark:text-[#A3BEB0] leading-relaxed">
          {isBn
            ? 'খাগরিয়ার সাধারণ মানুষের দৈনন্দিন প্রয়োজন, জরুরি সহায়তা এবং স্থানীয় যোগাযোগকে সহজ করতে প্রতিটি ফিচার তৈরি করা হয়েছে।'
            : 'Built specifically around everyday local needs, emergency access, and community communication across Khagaria.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CORE_FEATURES.map((feature) => {
          const Icon = FEATURE_ICON_MAP[feature.iconKey];
          return (
            <div
              key={feature.num}
              className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#EAF4EE] dark:bg-[#064E3B]/55 text-[#065F46] dark:text-[#6EE7B7] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono-tabular text-[#6C8678] dark:text-[#739181]">
                  {feature.num}
                </span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#102018] dark:text-[#ECF5F0]">
                  {isBn ? feature.titleBn : feature.titleEn}
                </h2>
                <p className="text-sm text-[#466152] dark:text-[#A0BCAD] mt-1.5 leading-relaxed">
                  {isBn ? feature.descBn : feature.descEn}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={() => onNavigate('download')}
          className="px-6 py-3.5 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors cursor-pointer"
        >
          {isBn ? 'ডাউনলোড পেজে যান' : 'Proceed to Download'}
        </button>
      </div>
    </div>
  );
}

export function ScreenshotsPage({
  screenshots,
  lang,
  onSelectScreenshot,
}: {
  screenshots: ScreenshotItem[];
  lang: Language;
  onSelectScreenshot: (item: ScreenshotItem) => void;
}) {
  const isBn = lang === 'bn';
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
          {isBn ? 'অ্যাপ ইন্টারফেস' : 'Interface Gallery'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3]">
          {isBn ? 'স্ক্রিনশট গ্যালারি' : 'App Screenshots'}
        </h1>
        <p className="text-base text-[#445F50] dark:text-[#A3BEB0]">
          {isBn
            ? 'যেকোনো স্ক্রিনে ট্যাপ করে বড় আকারে প্রিভিউ দেখুন। অ্যাডমিন প্যানেল থেকে নতুন স্ক্রিনশট যোগ বা পরিবর্তন করা যাবে।'
            : 'Tap any screen to inspect it full-size. Administrators can upload or update screenshots directly from the dashboard.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {screenshots.map((shot) => (
          <div
            key={shot.id}
            className="flex flex-col items-center text-center space-y-4 rounded-3xl border border-[#DFEAE3] dark:border-[#1D3227] bg-[#F7FAF8] dark:bg-[#0D1812] p-6"
          >
            <PhonePreview
              item={shot}
              lang={lang}
              onClick={() => onSelectScreenshot(shot)}
            />
            <div>
              <h2 className="text-base font-bold text-[#102018] dark:text-[#ECF5F0]">
                {isBn ? shot.titleBn : shot.titleEn}
              </h2>
              <p className="text-sm text-[#4F6B5C] dark:text-[#96B2A3] mt-1 leading-relaxed">
                {isBn ? shot.captionBn : shot.captionEn}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GuidePage({
  lang,
  onNavigate,
}: {
  lang: Language;
  onNavigate: (page: PageId) => void;
}) {
  const isBn = lang === 'bn';
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
          {isBn ? 'সহজ নির্দেশিকা' : 'Step-by-Step Guide'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3] text-balance">
          {isBn
            ? 'Android ফোনে APK ইনস্টল করার নিয়ম'
            : 'How to Install the Android APK'}
        </h1>
        <p className="text-base text-[#445F50] dark:text-[#A3BEB0]">
          {isBn
            ? 'মাত্র ৪টি সহজ ধাপে নিরাপদে আমাদের খাগরিয়া অ্যাপটি আপনার অ্যান্ড্রয়েড ফোনে ইনস্টল করুন।'
            : 'Follow these four straightforward steps to safely install Amader Khagaria on your Android device.'}
        </p>
      </div>

      {/* Clear Android-only warning */}
      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 p-5 flex items-start gap-3.5 text-amber-950 dark:text-amber-100">
        <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0 text-amber-700 dark:text-amber-400" />
        <div className="text-sm space-y-1">
          <p className="font-bold">
            {isBn ? 'শুধুমাত্র Android ডিভাইসের জন্য' : 'Android Devices Only'}
          </p>
          <p className="opacity-90 leading-relaxed">
            {isBn
              ? 'এই APK ফাইলটি কেবল Android স্মার্টফোন ও ট্যাবলেটে কাজ করবে। অন্য কোনো অপারেটিং সিস্টেমে এটি ইনস্টল করা যাবে না।'
              : 'This APK package works exclusively on Android phones and tablets.'}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {INSTALL_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 flex flex-col sm:flex-row gap-5"
          >
            <div className="w-12 h-12 rounded-xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#042319] font-mono-tabular text-base font-bold flex items-center justify-center shrink-0">
              {item.step}
            </div>
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold text-[#102018] dark:text-[#ECF5F0]">
                {isBn ? item.titleBn : item.titleEn}
              </h2>
              <p className="text-sm text-[#466152] dark:text-[#A3BEB0] leading-relaxed">
                {isBn ? item.descBn : item.descEn}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-[#F5F9F6] dark:bg-[#0F1C15] p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#065F46] dark:text-[#6EE7B7] font-bold text-sm">
          <CheckCircle2 className="w-4 h-4" />
          <span>{isBn ? 'ইনস্টল সমস্যা সমাধান' : 'Troubleshooting Tips'}</span>
        </div>
        <ul className="space-y-2 text-sm text-[#3F594A] dark:text-[#A3BEB0] list-disc pl-5">
          <li>
            {isBn
              ? 'ফোনে পর্যাপ্ত স্টোরেজ ফাঁকা আছে কিনা নিশ্চিত করুন।'
              : 'Make sure your device has enough free storage space.'}
          </li>
          <li>
            {isBn
              ? 'আগের পুরোনো ভার্সন ইনস্টল থাকলে নতুন আপডেটটি সরাসরি ইনস্টল করুন।'
              : 'If updating from an older build, install over the existing app or uninstall the old test build first.'}
          </li>
          <li>
            {isBn
              ? 'Play Protect সতর্কবার্তা দেখালে সবসময় নিশ্চিত করুন ফাইলটি এই অফিসিয়াল ওয়েবসাইট থেকেই ডাউনলোড করেছেন।'
              : 'Always confirm the APK was downloaded directly from this official website before bypassing standard Play Protect prompts.'}
          </li>
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('download')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors cursor-pointer"
        >
          <Smartphone className="w-4 h-4" />
          <span>{isBn ? 'ডাউনলোড পেজে যান' : 'Go to Download'}</span>
        </button>
      </div>
    </div>
  );
}

export function PrivacyPage({
  config,
  lang,
}: {
  config: AppConfig;
  lang: Language;
}) {
  const isBn = lang === 'bn';
  const sections = isBn
    ? [
        {
          title: '১. তথ্য সংগ্রহ ও ব্যবহার',
          body: 'আমাদের খাগরিয়া ওয়েবসাইট ভিজিট বা APK ডাউনলোড করার জন্য কোনো বাধ্যতামূলক অ্যাকাউন্ট তৈরি করতে হয় না। শুধুমাত্র আপনি স্বেচ্ছায় যোগাযোগ ফর্মের মাধ্যমে বার্তা পাঠালে আপনার নাম, যোগাযোগের মাধ্যম ও বার্তার বিষয় সংরক্ষিত হয়।',
        },
        {
          title: '২. ডাউনলোড গণনা',
          body: 'অ্যাপ ডাউনলোডের মোট সংখ্যা জানার জন্য কেবল বেনামী সংখ্যাগত কাউন্টার (কোনো ব্যক্তিগত আইপি বা ফোনের তথ্য ছাড়া) ব্যবহৃত হয়।',
        },
        {
          title: '৩. পৃথক APK হোস্টিং',
          body: 'নিরাপত্তা ও দ্রুত গতির জন্য APK ফাইলগুলো নিরাপদ বাহ্যিক HTTPS হোস্টিংয়ে সংরক্ষণ করা হতে পারে। ওয়েবসাইটের অ্যাডমিন প্যানেল থেকে শুধুমাত্র যাচাইকৃত HTTPS লিংক যুক্ত করা হয়।',
        },
        {
          title: '৪. অ্যাডমিন নিরাপত্তা',
          body: 'ওয়েবসাইটের অ্যাডমিন ড্যাশবোর্ড Google Sign-In এবং যাচাইকৃত নিরাপত্তা নিয়মের (Firestore Security Rules) মাধ্যমে সুরক্ষিত। সাধারণ দর্শনার্থীরা কারও ব্যক্তিগত বার্তা দেখতে পারেন না।',
        },
        {
          title: '৫. যোগাযোগ ও তথ্য মুছে ফেলার অনুরোধ',
          body: `আপনার পাঠানো কোনো বার্তা বা তথ্য সংশোধন বা মুছে ফেলতে চাইলে যোগাযোগ পেজের মাধ্যমে অথবা আমাদের ইমেইলে (${config.contactEmail || 'যোগাযোগ পেজ দেখুন'}) অনুরোধ জানাতে পারেন।`,
        },
      ]
    : [
        {
          title: '1. Information We Collect',
          body: 'Browsing this portal and downloading the Amader Khagaria Android APK requires no account signup. Personal details (name, email/phone, subject, and message) are only stored if you voluntarily submit the Contact Us form.',
        },
        {
          title: '2. Anonymous Download Counting',
          body: 'When a valid APK link is clicked, only a single aggregate numerical counter is incremented. No device identifiers or personal profiles are attached to download counts.',
        },
        {
          title: '3. Separate APK Hosting',
          body: 'For reliability and speed, Android APK binaries may be hosted separately on verified external HTTPS storage providers. Only validated HTTPS download links are accepted by the admin dashboard.',
        },
        {
          title: '4. Administrative Security',
          body: 'Visitor messages submitted through the Contact page are strictly restricted to verified administrators using Google authentication and database access rules.',
        },
        {
          title: '5. Contact & Data Requests',
          body: `If you wish to update or remove a submitted contact message, reach out via the Contact Us page${config.contactEmail ? ` or email ${config.contactEmail}` : ''}.`,
        },
      ];

  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
      <div className="space-y-3 border-b border-[#DFEAE3] dark:border-[#1B3025] pb-6">
        <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
          {isBn ? 'নীতিমালা' : 'Legal & Privacy'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F14] dark:text-[#F0F7F3]">
          {isBn ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}
        </h1>
        <p className="text-sm text-[#557061] dark:text-[#96B2A3]">
          {isBn
            ? 'আমাদের খাগরিয়া (AMADER KHAGARIA) · অফিসিয়াল ডাউনলোড পোর্টাল'
            : 'AMADER KHAGARIA · Official Android APK Download Portal'}
        </p>
      </div>

      <div className="space-y-7">
        {sections.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="text-lg font-bold text-[#102018] dark:text-[#ECF5F0]">
              {section.title}
            </h2>
            <p className="text-sm sm:text-base text-[#415C4D] dark:text-[#A3BEB0] leading-relaxed">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
