import type { Timestamp } from 'firebase/firestore';

export type Language = 'bn' | 'en';
export type ThemeMode = 'light' | 'dark';
export type PageId =
  | 'home'
  | 'about'
  | 'features'
  | 'screenshots'
  | 'download'
  | 'guide'
  | 'contact'
  | 'privacy'
  | 'admin';

export type ScreenshotPreset = 'home' | 'services' | 'emergency' | 'market' | 'custom';
export type AnnouncementSeverity = 'info' | 'update' | 'urgent';

export interface AppConfig {
  appNameBn: string;
  appNameEn: string;
  taglineBn: string;
  taglineEn: string;
  shortDescBn: string;
  shortDescEn: string;
  fullDescBn: string;
  fullDescEn: string;
  apkUrl: string;
  versionName: string;
  versionCode: number;
  fileSize: string;
  releaseDate: string;
  minAndroid: string;
  sha256: string;
  releaseNotesBn: string;
  releaseNotesEn: string;
  contactEmail: string;
  contactPhone: string;
  contactAddressBn: string;
  contactAddressEn: string;
  facebookUrl: string;
  supportHoursBn: string;
  supportHoursEn: string;
  updatedAt?: Timestamp | null;
}

export interface DownloadStats {
  totalDownloads: number;
  lastDownloadAt?: Timestamp | null;
}

export interface ScreenshotItem {
  id: string;
  titleBn: string;
  titleEn: string;
  captionBn: string;
  captionEn: string;
  imageUrl: string;
  presetKey: ScreenshotPreset;
  order: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface AnnouncementItem {
  id: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
  severity: AnnouncementSeverity;
  isActive: boolean;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ContactMessageItem {
  id: string;
  senderName: string;
  senderContact: string;
  subject: string;
  message: string;
  status: 'new' | 'read';
  createdAt?: Timestamp | null;
}

export interface AdminUserItem {
  uid: string;
  email: string;
  addedBy: string;
  createdAt?: Timestamp | null;
}

export const DEFAULT_APP_CONFIG: AppConfig = {
  appNameBn: 'আমাদের খাগরিয়া',
  appNameEn: 'Amader Khagaria',
  taglineBn: 'আমাদের খাগরিয়া – খাগরিয়ার মানুষের ডিজিটাল ঠিকানা।',
  taglineEn: "Amader Khagaria – The digital home of Khagaria's people.",
  shortDescBn:
    'খাগরিয়ার স্থানীয় সংবাদ, জরুরি রক্তদান ও অ্যাম্বুলেন্স, চিকিৎসক ও হাসপাতাল, পরিবহন সময়সূচি, বাজারদর ও কমিউনিটি নোটিশ—সবকিছু এক নিরাপদ অ্যান্ড্রয়েড অ্যাপে।',
  shortDescEn:
    'Local news, emergency blood donors and ambulance contacts, doctors and hospitals, transport schedules, market updates, and community notices—all in one lightweight Android app.',
  fullDescBn:
    '“আমাদের খাগরিয়া” একটি কমিউনিটি-ভিত্তিক সুপার অ্যাপ, যা খাগরিয়া এলাকার প্রতিটি পরিবারের দৈনন্দিন প্রয়োজনকে সহজ ও দ্রুত করতে তৈরি করা হয়েছে।\n\nএলাকার গুরুত্বপূর্ণ তথ্য, জরুরি সেবা নম্বর, চিকিৎসকের তালিকা, শিক্ষাপ্রতিষ্ঠান, স্থানীয় নোটিশ ও পরিবহন সময়সূচি খোঁজার জন্য আর আলাদা আলাদা জায়গায় ঘুরতে হবে না। আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।',
  fullDescEn:
    'Amader Khagaria is a community-first Android super app built to make everyday local information faster, clearer, and more accessible for every household in Khagaria.\n\nInstead of searching across scattered social posts and paper lists, residents can quickly reach emergency helplines, blood donor directories, healthcare services, school info, local notices, and transport updates from one reliable place. Our area, our identity, our Khagaria.',
  apkUrl: '',
  versionName: '1.0.0',
  versionCode: 1,
  fileSize: '',
  releaseDate: '',
  minAndroid: 'Android 7.0+ (API 24)',
  sha256: '',
  releaseNotesBn:
    '• খাগরিয়া কমিউনিটির জন্য প্রথম অফিসিয়াল রিলিজ প্রস্তুতি।\n• দ্রুত লোডিং হোম ফিড ও জরুরি সেবা ডিরেক্টরি।\n• বাংলা ও সহজ ইন্টারফেসসহ হালকা অ্যান্ড্রয়েড বিল্ড।',
  releaseNotesEn:
    '• Initial official release preparation for the Khagaria community.\n• Fast-loading home feed and emergency services directory.\n• Clean bilingual-ready lightweight Android interface.',
  contactEmail: '',
  contactPhone: '',
  contactAddressBn: 'খাগরিয়া, বাংলাদেশ',
  contactAddressEn: 'Khagaria, Bangladesh',
  facebookUrl: '',
  supportHoursBn: 'প্রতিদিন সকাল ৯:০০ – রাত ৯:০০',
  supportHoursEn: 'Daily, 9:00 AM – 9:00 PM',
};

export const DEFAULT_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'preset-home',
    titleBn: 'হোম ড্যাশবোর্ড',
    titleEn: 'Home Dashboard',
    captionBn: 'জরুরি সেবা, স্থানীয় নোটিশ এবং দ্রুত শর্টকাটসহ পরিচ্ছন্ন হোম স্ক্রিন।',
    captionEn: 'Clean home screen with quick shortcuts, local notices, and community highlights.',
    imageUrl: '',
    presetKey: 'home',
    order: 0,
  },
  {
    id: 'preset-services',
    titleBn: 'স্থানীয় সেবা ডিরেক্টরি',
    titleEn: 'Local Services Directory',
    captionBn: 'চিকিৎসক, ফার্মেসি, বাস সময়সূচি, শিক্ষাপ্রতিষ্ঠান ও সরকারি অফিস এক তালিকায়।',
    captionEn: 'Doctors, pharmacies, bus timings, schools, and local offices in one directory.',
    imageUrl: '',
    presetKey: 'services',
    order: 1,
  },
  {
    id: 'preset-emergency',
    titleBn: 'জরুরি হেল্পলাইন ও রক্তদান',
    titleEn: 'Emergency & Blood Donors',
    captionBn: 'এক ক্লিকে অ্যাম্বুলেন্স, ফায়ার সার্ভিস, থানা এবং রক্তদাতাদের সাথে যোগাযোগ।',
    captionEn: 'One-tap access to ambulance, fire service, police, and verified blood donors.',
    imageUrl: '',
    presetKey: 'emergency',
    order: 2,
  },
  {
    id: 'preset-market',
    titleBn: 'নোটিশ ও স্থানীয় বাজার',
    titleEn: 'Notices & Local Market',
    captionBn: 'এলাকার ঘোষণা, কমিউনিটি আয়োজন ও নিত্যপ্রয়োজনীয় বাজার তথ্য।',
    captionEn: 'Community announcements, local events, and neighborhood market updates.',
    imageUrl: '',
    presetKey: 'market',
    order: 3,
  },
];

export const HERO_LANDSCAPE_IMAGE = '/src/assets/images/hero_khagaria_landscape_1798277218059.jpg';
export const APP_ICON_IMAGE = '/src/assets/images/app_icon_khagaria_1798277217006.jpg';

export function isValidHttpsUrl(url: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function sanitizeField(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}
