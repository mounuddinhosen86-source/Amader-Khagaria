import { useState } from 'react';
import {
  Ambulance,
  Building2,
  Bus,
  Droplets,
  GraduationCap,
  Home,
  Hospital,
  MapPin,
  Megaphone,
  Newspaper,
  Phone,
  Search,
  ShoppingBasket,
  Smartphone,
  Stethoscope,
  Store,
  Users,
} from 'lucide-react';
import { HERO_LANDSCAPE_IMAGE, type Language, type ScreenshotItem } from '../types/app';

interface PhonePreviewProps {
  item: ScreenshotItem;
  lang: Language;
  compact?: boolean;
  onClick?: () => void;
}

export function PhonePreview({ item, lang, compact = false, onClick }: PhonePreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const title = lang === 'bn' ? item.titleBn : item.titleEn;
  const showCustomImage = item.imageUrl && !imgFailed;

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`group relative mx-auto w-full ${
        compact ? 'max-w-[260px]' : 'max-w-[290px]'
      } rounded-[2.2rem] bg-[#102018] dark:bg-[#0D1A13] p-2.5 shadow-[0_18px_45px_-20px_rgba(6,78,59,0.35)] border border-[#1E352A] dark:border-[#244234] text-left transition-transform duration-200 ${
        onClick ? 'cursor-pointer hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46]' : ''
      }`}
    >
      {/* Subtle Android camera punch-hole bar */}
      <div className="relative rounded-[1.65rem] overflow-hidden bg-white dark:bg-[#0F1B15] aspect-[9/17.5] flex flex-col">
        <div className="h-6 px-4 bg-[#064E3B] text-white/90 flex items-center justify-between text-[10px] font-medium shrink-0">
          <span className="tabular-nums">9:41</span>
          <span className="w-2.5 h-2.5 rounded-full bg-black/70 ring-1 ring-white/15" aria-hidden="true" />
          <span className="text-[9px] tracking-tight">4G</span>
        </div>

        {showCustomImage ? (
          <div className="relative flex-1 bg-[#EDF4F0] dark:bg-[#122219]">
            <img
              src={item.imageUrl}
              alt={title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <BuiltInScreen presetKey={item.presetKey} lang={lang} />
        )}

        {/* Bottom Android gesture handle */}
        <div className="h-4 bg-white dark:bg-[#0F1B15] border-t border-[#E4EFE8] dark:border-[#1E3328] flex items-center justify-center shrink-0">
          <div className="w-16 h-1 rounded-full bg-[#102018]/20 dark:bg-white/20" />
        </div>
      </div>
    </Wrapper>
  );
}

function BuiltInScreen({ presetKey, lang }: { presetKey: ScreenshotItem['presetKey']; lang: Language }) {
  const isBn = lang === 'bn';

  if (presetKey === 'services') {
    const services = [
      { icon: Hospital, label: isBn ? 'হাসপাতাল' : 'Hospital' },
      { icon: Stethoscope, label: isBn ? 'চিকিৎসক' : 'Doctors' },
      { icon: Bus, label: isBn ? 'বাস সময়সূচি' : 'Bus Timing' },
      { icon: GraduationCap, label: isBn ? 'শিক্ষাপ্রতিষ্ঠান' : 'Schools' },
      { icon: Building2, label: isBn ? 'সরকারি অফিস' : 'Offices' },
      { icon: Store, label: isBn ? 'স্থানীয় বাজার' : 'Local Market' },
    ];
    return (
      <div className="flex-1 flex flex-col bg-[#F7FAF8] dark:bg-[#0C1711] text-[#102018] dark:text-[#EAF3ED]">
        <div className="bg-[#064E3B] text-white px-3.5 pt-2 pb-4">
          <p className="text-[13px] font-bold leading-tight">
            {isBn ? 'স্থানীয় সেবা ডিরেক্টরি' : 'Local Services'}
          </p>
          <p className="text-[10px] text-emerald-100/80 mt-0.5">
            {isBn ? 'খাগরিয়ার প্রয়োজনীয় সব সেবা' : 'Essential contacts across Khagaria'}
          </p>
          <div className="mt-2.5 flex items-center gap-1.5 bg-white/15 rounded-lg px-2.5 py-1.5 text-[10px] text-emerald-50">
            <Search className="w-3 h-3 shrink-0" />
            <span>{isBn ? 'সেবা খুঁজুন...' : 'Search services...'}</span>
          </div>
        </div>
        <div className="p-3 grid grid-cols-2 gap-2 flex-1 content-start">
          {services.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-xl bg-white dark:bg-[#13241B] border border-[#DFEAE3] dark:border-[#1E352A] p-2.5 flex flex-col gap-2"
            >
              <div className="w-7 h-7 rounded-lg bg-[#EAF4EE] dark:bg-[#064E3B]/50 text-[#065F46] dark:text-[#6EE7B7] flex items-center justify-center">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="text-[10px] font-semibold leading-tight truncate">{label}</span>
            </div>
          ))}
        </div>
        <MiniBottomNav active="services" isBn={isBn} />
      </div>
    );
  }

  if (presetKey === 'emergency') {
    const contacts = [
      { icon: Ambulance, title: isBn ? 'জরুরি অ্যাম্বুলেন্স' : 'Ambulance Service', sub: isBn ? '২৪ ঘণ্টা সহায়তা' : '24-hour dispatch', urgent: true },
      { icon: Droplets, title: isBn ? 'O+ রক্তদাতা তালিকা' : 'O+ Blood Donors', sub: isBn ? 'এলাকার স্বেচ্ছাসেবী' : 'Local volunteers', urgent: true },
      { icon: Droplets, title: isBn ? 'A+ রক্তদাতা তালিকা' : 'A+ Blood Donors', sub: isBn ? 'এলাকার স্বেচ্ছাসেবী' : 'Local volunteers', urgent: false },
      { icon: Phone, title: isBn ? 'ফায়ার সার্ভিস ও থানা' : 'Fire Service & Police', sub: isBn ? 'জাতীয় জরুরি সেবা ৯৯৯' : 'National helpline 999', urgent: false },
    ];
    return (
      <div className="flex-1 flex flex-col bg-[#F7FAF8] dark:bg-[#0C1711] text-[#102018] dark:text-[#EAF3ED]">
        <div className="bg-[#064E3B] text-white px-3.5 pt-2 pb-3.5">
          <p className="text-[13px] font-bold leading-tight">
            {isBn ? 'জরুরি হেল্পলাইন' : 'Emergency Helpline'}
          </p>
          <p className="text-[10px] text-emerald-100/80 mt-0.5">
            {isBn ? 'রক্তদান ও জরুরি যোগাযোগ' : 'Blood donors & urgent numbers'}
          </p>
        </div>
        <div className="p-3 space-y-2 flex-1 overflow-hidden">
          {contacts.map(({ icon: Icon, title, sub, urgent }) => (
            <div
              key={title}
              className="rounded-xl bg-white dark:bg-[#13241B] border border-[#DFEAE3] dark:border-[#1E352A] p-2.5 flex items-center gap-2.5"
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  urgent
                    ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300'
                    : 'bg-[#EAF4EE] dark:bg-[#064E3B]/50 text-[#065F46] dark:text-[#6EE7B7]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] font-semibold truncate">{title}</p>
                <p className="text-[9px] text-[#557061] dark:text-[#98B4A6] truncate">{sub}</p>
              </div>
              <div className="w-6 h-6 rounded-md bg-[#065F46] text-white flex items-center justify-center shrink-0">
                <Phone className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
        <MiniBottomNav active="home" isBn={isBn} />
      </div>
    );
  }

  if (presetKey === 'market') {
    const updates = [
      { icon: Megaphone, title: isBn ? 'সাপ্তাহিক কমিউনিটি নোটিশ' : 'Community Notice', meta: isBn ? 'খাগরিয়া সদর' : 'Khagaria Sadar' },
      { icon: ShoppingBasket, title: isBn ? 'আজকের কাঁচাবাজার তথ্য' : 'Local Market Update', meta: isBn ? 'দৈনিক বাজার তালিকা' : 'Daily price guide' },
      { icon: Users, title: isBn ? 'স্বেচ্ছাসেবী সভা' : 'Volunteer Meetup', meta: isBn ? 'সামাজিক উদ্যোগ' : 'Local initiative' },
    ];
    return (
      <div className="flex-1 flex flex-col bg-[#F7FAF8] dark:bg-[#0C1711] text-[#102018] dark:text-[#EAF3ED]">
        <div className="bg-[#064E3B] text-white px-3.5 pt-2 pb-3">
          <p className="text-[13px] font-bold leading-tight">
            {isBn ? 'নোটিশ ও বাজার' : 'Notices & Market'}
          </p>
          <div className="mt-2.5 flex gap-3 text-[10px] font-semibold border-b border-white/15 pb-1.5">
            <span className="text-white border-b-2 border-white pb-1">{isBn ? 'ঘোষণা' : 'Notices'}</span>
            <span className="text-emerald-100/70">{isBn ? 'বাজার' : 'Market'}</span>
          </div>
        </div>
        <div className="p-3 space-y-2.5 flex-1 overflow-hidden">
          <div className="rounded-xl overflow-hidden border border-[#DFEAE3] dark:border-[#1E352A] bg-white dark:bg-[#13241B]">
            <img
              src={HERO_LANDSCAPE_IMAGE}
              alt={isBn ? 'খাগরিয়া দৃশ্য' : 'Khagaria landscape'}
              referrerPolicy="no-referrer"
              className="w-full h-20 object-cover"
            />
            <div className="p-2.5">
              <p className="text-[10.5px] font-bold">
                {isBn ? 'আমাদের খাগরিয়া, আমাদের পরিচয়' : 'Our Area, Our Identity'}
              </p>
              <p className="text-[9px] text-[#557061] dark:text-[#98B4A6] mt-0.5">
                {isBn ? 'এলাকার সর্বশেষ সংবাদ ও আয়োজন' : 'Latest neighborhood updates'}
              </p>
            </div>
          </div>
          {updates.map(({ icon: Icon, title, meta }) => (
            <div
              key={title}
              className="rounded-xl bg-white dark:bg-[#13241B] border border-[#DFEAE3] dark:border-[#1E352A] p-2.5 flex items-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-lg bg-[#EAF4EE] dark:bg-[#064E3B]/50 text-[#065F46] dark:text-[#6EE7B7] flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold truncate">{title}</p>
                <p className="text-[8.5px] text-[#557061] dark:text-[#98B4A6] truncate">{meta}</p>
              </div>
            </div>
          ))}
        </div>
        <MiniBottomNav active="notices" isBn={isBn} />
      </div>
    );
  }

  if (presetKey === 'custom') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#F2F7F4] dark:bg-[#0F1C15] p-5 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#E1EEE6] dark:bg-[#064E3B]/50 text-[#065F46] dark:text-[#6EE7B7] flex items-center justify-center mb-3">
          <Smartphone className="w-6 h-6" />
        </div>
        <p className="text-xs font-semibold text-[#102018] dark:text-[#EAF3ED]">
          {isBn ? 'স্ক্রিনশট আপলোড করা হয়নি' : 'No custom image set'}
        </p>
        <p className="text-[10px] text-[#557061] dark:text-[#98B4A6] mt-1">
          {isBn ? 'অ্যাডমিন প্যানেল থেকে ছবির লিংক যোগ করুন' : 'Add an HTTPS image URL in Admin'}
        </p>
      </div>
    );
  }

  // Default: home dashboard preview
  const quickActions = [
    { icon: Newspaper, label: isBn ? 'সংবাদ' : 'News' },
    { icon: Droplets, label: isBn ? 'রক্তদান' : 'Blood' },
    { icon: Stethoscope, label: isBn ? 'ডাক্তার' : 'Doctors' },
    { icon: Bus, label: isBn ? 'বাস' : 'Bus' },
    { icon: Store, label: isBn ? 'বাজার' : 'Market' },
    { icon: Megaphone, label: isBn ? 'নোটিশ' : 'Notices' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#F7FAF8] dark:bg-[#0C1711] text-[#102018] dark:text-[#EAF3ED]">
      <div className="bg-[#064E3B] text-white px-3.5 pt-2 pb-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-bold leading-tight">
              {isBn ? 'আমাদের খাগরিয়া' : 'Amader Khagaria'}
            </p>
            <p className="text-[9px] text-emerald-100/80 flex items-center gap-1 mt-0.5">
              <MapPin className="w-2.5 h-2.5" />
              {isBn ? 'খাগরিয়া, বাংলাদেশ' : 'Khagaria, Bangladesh'}
            </p>
          </div>
          <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
            <Home className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 bg-white/15 rounded-lg px-2.5 py-1.5 text-[10px] text-emerald-50">
          <Search className="w-3 h-3 shrink-0" />
          <span>{isBn ? 'তথ্য বা সেবা খুঁজুন...' : 'Search Khagaria...'}</span>
        </div>
      </div>

      <div className="p-3 space-y-2.5 flex-1 overflow-hidden">
        <div className="relative rounded-xl overflow-hidden h-20">
          <img
            src={HERO_LANDSCAPE_IMAGE}
            alt={isBn ? 'সবুজ খাগরিয়া' : 'Green Khagaria'}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex flex-col justify-end p-2.5 text-white">
            <p className="text-[10.5px] font-bold leading-tight">
              {isBn ? 'খাগরিয়ার মানুষের ডিজিটাল ঠিকানা' : 'Digital Home of Khagaria'}
            </p>
          </div>
        </div>

        <p className="text-[10px] font-bold text-[#2D4739] dark:text-[#A9C4B6]">
          {isBn ? 'দ্রুত সেবা' : 'Quick Access'}
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {quickActions.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-xl bg-white dark:bg-[#13241B] border border-[#DFEAE3] dark:border-[#1E352A] py-2 px-1 flex flex-col items-center gap-1"
            >
              <Icon className="w-3.5 h-3.5 text-[#065F46] dark:text-[#6EE7B7]" />
              <span className="text-[9px] font-semibold truncate w-full text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <MiniBottomNav active="home" isBn={isBn} />
    </div>
  );
}

function MiniBottomNav({ active, isBn }: { active: 'home' | 'services' | 'notices'; isBn: boolean }) {
  const items = [
    { key: 'home', icon: Home, label: isBn ? 'হোম' : 'Home' },
    { key: 'services', icon: Stethoscope, label: isBn ? 'সেবা' : 'Services' },
    { key: 'notices', icon: Megaphone, label: isBn ? 'নোটিশ' : 'Notices' },
  ] as const;
  return (
    <div className="bg-white dark:bg-[#0F1B15] border-t border-[#DFEAE3] dark:border-[#1E3328] px-3 py-1.5 flex items-center justify-around shrink-0">
      {items.map(({ key, icon: Icon, label }) => {
        const isActive = active === key;
        return (
          <div
            key={key}
            className={`flex flex-col items-center gap-0.5 text-[8.5px] font-semibold ${
              isActive ? 'text-[#065F46] dark:text-[#34D399]' : 'text-[#6A8375] dark:text-[#7E9A8C]'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}
