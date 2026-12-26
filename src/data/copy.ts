import type { Language, PageId } from '../types/app';

export interface NavCopy {
  id: PageId;
  label: string;
}

export function getNavItems(lang: Language): NavCopy[] {
  if (lang === 'bn') {
    return [
      { id: 'home', label: 'হোম' },
      { id: 'about', label: 'পরিচিতি' },
      { id: 'features', label: 'ফিচার' },
      { id: 'screenshots', label: 'স্ক্রিনশট' },
      { id: 'guide', label: 'ইনস্টল গাইড' },
    ];
  }
  return [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'features', label: 'Features' },
    { id: 'screenshots', label: 'Screenshots' },
    { id: 'guide', label: 'Install Guide' },
  ];
}

export function getAllPageLinks(lang: Language): NavCopy[] {
  if (lang === 'bn') {
    return [
      { id: 'home', label: 'হোম' },
      { id: 'about', label: 'অ্যাপ পরিচিতি' },
      { id: 'features', label: 'ফিচারসমূহ' },
      { id: 'screenshots', label: 'স্ক্রিনশট' },
      { id: 'download', label: 'ডাউনলোড' },
      { id: 'guide', label: 'ইনস্টলেশন গাইড' },
      { id: 'contact', label: 'যোগাযোগ' },
      { id: 'privacy', label: 'প্রাইভেসি পলিসি' },
    ];
  }
  return [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About App' },
    { id: 'features', label: 'Features' },
    { id: 'screenshots', label: 'Screenshots' },
    { id: 'download', label: 'Download' },
    { id: 'guide', label: 'Installation Guide' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'privacy', label: 'Privacy Policy' },
  ];
}

export interface FeatureItem {
  num: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  iconKey:
    | 'newspaper'
    | 'heart-pulse'
    | 'stethoscope'
    | 'bus'
    | 'store'
    | 'graduation-cap'
    | 'megaphone'
    | 'shield';
  featured?: boolean;
}

export const CORE_FEATURES: FeatureItem[] = [
  {
    num: '01',
    iconKey: 'heart-pulse',
    featured: true,
    titleBn: 'জরুরি হেল্পলাইন ও রক্তদান ডিরেক্টরি',
    titleEn: 'Emergency Helpline & Blood Donors',
    descBn:
      'অ্যাম্বুলেন্স, ফায়ার সার্ভিস, থানা, হাসপাতাল এবং এলাকার স্বেচ্ছাসেবী রক্তদাতাদের গ্রুপভিত্তিক যোগাযোগ নম্বর এক জায়গায়।',
    descEn:
      'One-tap contacts for ambulances, fire service, local police, hospitals, and verified blood donors sorted by blood group.',
  },
  {
    num: '02',
    iconKey: 'stethoscope',
    titleBn: 'চিকিৎসক ও স্বাস্থ্যসেবা',
    titleEn: 'Doctors & Healthcare',
    descBn: 'স্থানীয় চিকিৎসকদের চেম্বারের সময়সূচি, ডায়াগনস্টিক সেন্টার ও ২৪ ঘণ্টার ফার্মেসি তথ্য।',
    descEn: 'Visiting hours for local physicians, diagnostic centers, and neighborhood pharmacies.',
  },
  {
    num: '03',
    iconKey: 'bus',
    titleBn: 'যাতায়াত ও বাস সময়সূচি',
    titleEn: 'Transport & Bus Schedules',
    descBn: 'খাগরিয়া থেকে আশপাশের শহর ও গুরুত্বপূর্ণ রুটের বাস, ট্রেন ও স্থানীয় পরিবহনের সময়সূচি।',
    descEn: 'Updated departure timings for buses, trains, and key routes connecting Khagaria.',
  },
  {
    num: '04',
    iconKey: 'newspaper',
    featured: true,
    titleBn: 'স্থানীয় সংবাদ ও কমিউনিটি নোটিশ',
    titleEn: 'Local News & Community Notices',
    descBn:
      'এলাকার উন্নয়ন আপডেট, সামাজিক অনুষ্ঠান, বিদ্যুৎ/রক্ষণাবেক্ষণ নোটিশ এবং গুরুত্বপূর্ণ ঘোষণা দ্রুত জানুন।',
    descEn:
      'Verified neighborhood updates, community gatherings, utility maintenance notices, and official announcements.',
  },
  {
    num: '05',
    iconKey: 'store',
    titleBn: 'স্থানীয় ব্যবসা ও বাজার তথ্য',
    titleEn: 'Local Market & Businesses',
    descBn: 'এলাকার দোকান, নিত্যপ্রয়োজনীয় পণ্যের বাজারদর ও বিশ্বস্ত সেবা প্রদানকারীদের তালিকা।',
    descEn: 'Discover trusted neighborhood shops, essential market prices, and everyday service providers.',
  },
  {
    num: '06',
    iconKey: 'graduation-cap',
    titleBn: 'শিক্ষাপ্রতিষ্ঠান ও যুব কর্নার',
    titleEn: 'Education & Youth Directory',
    descBn: 'স্কুল, কলেজ, মাদ্রাসা, কোচিং ও শিক্ষামূলক নোটিশ এবং বৃত্তির তথ্য এক ছাদের নিচে।',
    descEn: 'Schools, colleges, madrasas, academic notices, and community scholarship opportunities.',
  },
  {
    num: '07',
    iconKey: 'megaphone',
    titleBn: 'স্বেচ্ছাসেবী ও সামাজিক উদ্যোগ',
    titleEn: 'Volunteer & Social Initiatives',
    descBn: 'খাগরিয়ার উন্নয়নমূলক উদ্যোগ, পরিচ্ছন্নতা অভিযান ও মানবিক সহায়তায় যুক্ত হওয়ার সুযোগ।',
    descEn: 'Join local volunteer drives, community cleanups, and humanitarian support campaigns.',
  },
  {
    num: '08',
    iconKey: 'shield',
    titleBn: 'হালকা ও নিরাপদ অ্যান্ড্রয়েড বিল্ড',
    titleEn: 'Lightweight & Safe Android Build',
    descBn: 'কম ইন্টারনেট ও সাধারণ অ্যান্ড্রয়েড ফোনেও দ্রুত চলে—কোনো অপ্রয়োজনীয় অনুমতি বা ভারী অ্যাড ছাড়া।',
    descEn: 'Optimized for modest Android devices and slower connections with minimal permissions and fast loading.',
  },
];

export const INSTALL_STEPS = [
  {
    step: '01',
    titleBn: 'অফিসিয়াল APK ফাইলটি ডাউনলোড করুন',
    titleEn: 'Download the Official APK',
    descBn:
      'এই ওয়েবসাইটের “APK ডাউনলোড করুন” বাটনে ট্যাপ করুন। ডাউনলোড সম্পূর্ণ হলে আপনার ফোনের Downloads ফোল্ডার বা নোটিফিকেশন বারে ফাইলটি দেখতে পাবেন।',
    descEn:
      'Tap the official Download APK button on this site. Once finished, locate the file in your phone’s Downloads folder or notification shade.',
  },
  {
    step: '02',
    titleBn: 'Unknown Apps ইনস্টল অনুমতি দিন',
    titleEn: 'Allow Unknown Apps Installation',
    descBn:
      'ফাইলটিতে ট্যাপ করলে Android নিরাপত্তা বার্তা দেখাতে পারে। Settings > Install unknown apps থেকে আপনার ব্রাউজার (যেমন Chrome) বা File Manager-এর অনুমতি চালু করুন।',
    descEn:
      'If Android asks for permission, open Settings and temporarily enable “Install unknown apps” for your browser (such as Chrome) or File Manager.',
  },
  {
    step: '03',
    titleBn: 'Install বাটনে চাপ দিয়ে সম্পন্ন করুন',
    titleEn: 'Tap Install & Complete Setup',
    descBn:
      'পুনরায় APK ফাইলে ফিরে এসে “Install” বাটনে ট্যাপ করুন। কয়েক সেকেন্ড অপেক্ষা করুন—কোনো জটিল সেটআপ ছাড়াই অ্যাপটি ইনস্টল হয়ে যাবে।',
    descEn:
      'Return to the APK prompt and tap “Install”. Wait a few seconds for Android to finish installing the package on your device.',
  },
  {
    step: '04',
    titleBn: 'অ্যাপ খুলুন ও নিরাপদে ব্যবহার করুন',
    titleEn: 'Open & Verify Source',
    descBn:
      'ইনস্টল শেষে “Open” চাপুন। নিরাপত্তার জন্য সবসময় শুধু এই অফিসিয়াল ওয়েবসাইট থেকেই নতুন আপডেট ডাউনলোড করুন এবং চাইলে ব্রাউজারের অনুমতি পুনরায় বন্ধ করে দিন।',
    descEn:
      'Tap “Open” to launch Amader Khagaria. For maximum safety, always download future updates exclusively from this official page and turn the browser install permission back off afterward.',
  },
];

export const DEPLOYMENT_NOTES = [
  {
    title: '1. Free Website Hosting (Separate from APK)',
    body: 'Deploy the React build folder (`dist/`) on Cloudflare Pages, Netlify, Vercel, or Firebase Hosting free tier. No paid custom domain is required—all give a free HTTPS URL.',
  },
  {
    title: '2. Free & Reliable APK Hosting',
    body: 'Do NOT bundle large `.apk` binaries inside the website repo. Host each signed `.apk` on GitHub Releases (direct HTTPS download URL), Cloudflare R2, or a dedicated CDN bucket.',
  },
  {
    title: '3. Update Releases Without Rebuilding',
    body: 'Once uploaded, paste the new direct HTTPS `.apk` link, version name, file size, release date, SHA-256 hash, and release notes inside the Admin Dashboard. The live website updates immediately.',
  },
];
