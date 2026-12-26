import firebaseConfig from '../../firebase-applet-config.json';
import { type AppConfig, type ScreenshotItem } from '../types/app';

function safeJsonForCdata(value: unknown): string {
  return JSON.stringify(value, null, 2).replace(/]]>/g, ']]\\>');
}

export function generateBloggerXml(config: AppConfig, screenshots: ScreenshotItem[]): string {
  const embeddedConfig = {
    appNameBn: config.appNameBn,
    appNameEn: config.appNameEn,
    taglineBn: config.taglineBn,
    taglineEn: config.taglineEn,
    shortDescBn: config.shortDescBn,
    shortDescEn: config.shortDescEn,
    fullDescBn: config.fullDescBn,
    fullDescEn: config.fullDescEn,
    apkUrl: config.apkUrl.trim(),
    versionName: config.versionName,
    versionCode: config.versionCode,
    fileSize: config.fileSize,
    releaseDate: config.releaseDate,
    minAndroid: config.minAndroid || 'Android 7.0+ (API 24)',
    sha256: config.sha256,
    releaseNotesBn: config.releaseNotesBn,
    releaseNotesEn: config.releaseNotesEn,
    contactEmail: config.contactEmail,
    contactPhone: config.contactPhone,
    contactAddressBn: config.contactAddressBn,
    contactAddressEn: config.contactAddressEn,
    facebookUrl: config.facebookUrl,
    supportHoursBn: config.supportHoursBn,
    supportHoursEn: config.supportHoursEn,
    firebaseProjectId: firebaseConfig.projectId,
    firebaseDatabaseId: firebaseConfig.firestoreDatabaseId,
    screenshots: screenshots.slice(0, 6).map((s) => ({
      titleBn: s.titleBn,
      titleEn: s.titleEn,
      captionBn: s.captionBn,
      captionEn: s.captionEn,
      imageUrl: s.imageUrl,
      presetKey: s.presetKey,
    })),
  };

  return `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:defaultwidgetversion='2' b:layoutsVersion='3' b:responsive='true' lang='bn' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<head>
  <meta charset='UTF-8'/>
  <meta content='width=device-width, initial-scale=1.0' name='viewport'/>
  <title><data:blog.pageTitle/></title>
  <meta content='আমাদের খাগরিয়া (Amader Khagaria) – খাগরিয়ার মানুষের ডিজিটাল ঠিকানা। Download the official Android APK.' name='description'/>
  <meta content='#065F46' name='theme-color'/>
  <meta content='website' property='og:type'/>
  <meta content='AMADER KHAGARIA' property='og:site_name'/>
  <meta content='আমাদের খাগরিয়া (Amader Khagaria) – Official Android APK' property='og:title'/>
  <meta content='আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া। Official Android APK download portal.' property='og:description'/>
  <link href='https://fonts.googleapis.com' rel='preconnect'/>
  <link crossorigin='anonymous' href='https://fonts.gstatic.com' rel='preconnect'/>
  <link href='https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;family=Plus+Jakarta+Sans:wght@400;600;700;800&amp;display=swap' rel='stylesheet'/>

  <b:skin><![CDATA[
    :root {
      --bg: #ffffff;
      --bg-soft: #f5f9f6;
      --surface: #ffffff;
      --border: #dce8e0;
      --text: #102018;
      --muted: #4b6658;
      --accent: #065f46;
      --accent-dark: #064e3b;
      --accent-soft: #eaf4ee;
      --accent-text: #ffffff;
      --warn-bg: #fffbeb;
      --warn-border: #fde68a;
      --warn-text: #78350f;
      --font-bn: 'Hind Siliguri', 'Plus Jakarta Sans', system-ui, sans-serif;
      --font-en: 'Plus Jakarta Sans', 'Hind Siliguri', system-ui, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, monospace;
    }
    html.dark {
      --bg: #08100c;
      --bg-soft: #0c1711;
      --surface: #0f1b15;
      --border: #1e352a;
      --text: #eaf3ed;
      --muted: #98b4a6;
      --accent: #10b981;
      --accent-dark: #059669;
      --accent-soft: #0c2b20;
      --accent-text: #042319;
      --warn-bg: #2a1d06;
      --warn-border: #78350f;
      --warn-text: #fef3c7;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-bn);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    html[data-lang="en"], html[data-lang="en"] body { font-family: var(--font-en); }
    a { color: inherit; text-decoration: none; }
    button { font-family: inherit; cursor: pointer; }
    .container { max-width: 1160px; margin: 0 auto; padding: 0 20px; }
    .mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }

    /* Header (Strict 3-zone) */
    .site-header {
      position: sticky; top: 0; z-index: 40;
      background: color-mix(in srgb, var(--bg) 94%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
    }
    .header-inner {
      height: 64px; display: flex; align-items: center;
      justify-content: space-between; gap: 24px;
    }
    .brand {
      font-size: 18px; font-weight: 800; color: var(--text);
      white-space: nowrap; flex-shrink: 0; letter-spacing: -0.02em;
    }
    .nav-links { display: flex; align-items: center; gap: 20px; }
    .nav-btn {
      background: none; border: none; border-bottom: 2px solid transparent;
      padding: 6px 0; font-size: 14px; font-weight: 600; color: var(--muted);
      white-space: nowrap; transition: color .15s, border-color .15s;
    }
    .nav-btn:hover, .nav-btn.active { color: var(--accent); border-color: var(--accent); }
    .btn-primary {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 10px 18px; border-radius: 10px; border: none;
      background: var(--accent); color: var(--accent-text);
      font-size: 14px; font-weight: 700; white-space: nowrap;
      transition: background .15s;
    }
    .btn-primary:hover { background: var(--accent-dark); }
    .btn-lg { padding: 14px 26px; font-size: 16px; border-radius: 12px; }
    .btn-outline {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 10px 18px; border-radius: 10px;
      border: 1px solid var(--border); background: var(--surface);
      color: var(--text); font-size: 14px; font-weight: 600; white-space: nowrap;
    }
    .btn-outline:hover { border-color: var(--accent); }
    .btn-pending {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 14px 24px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-soft);
      color: var(--text); font-size: 15px; font-weight: 700;
    }
    .mobile-toggle {
      display: none; width: 40px; height: 40px; border-radius: 10px;
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      font-size: 20px; align-items: center; justify-content: center;
    }
    .mobile-drawer {
      display: none; border-top: 1px solid var(--border);
      background: var(--surface); padding: 14px 20px 18px;
    }
    .mobile-drawer.open { display: block; }
    .mobile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .mobile-link {
      text-align: left; padding: 10px 12px; border-radius: 8px;
      border: none; background: transparent; color: var(--text);
      font-size: 14px; font-weight: 600;
    }
    .mobile-link.active { background: var(--accent-soft); color: var(--accent); }

    /* Utility strip */
    .utility-bar {
      background: var(--bg-soft); border-bottom: 1px solid var(--border);
      padding: 8px 0; font-size: 12px; color: var(--muted);
    }
    .utility-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .util-actions { display: flex; gap: 8px; }
    .util-btn {
      padding: 4px 10px; border-radius: 7px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); font-size: 12px; font-weight: 600;
    }

    /* Sections & Layout */
    main { min-height: 70vh; }
    .page-section { padding: 48px 0; }
    .hero-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 40px; align-items: center; }
    .brand-lockup { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
    .app-icon {
      width: 72px; height: 72px; border-radius: 20px; flex-shrink: 0;
      background: linear-gradient(145deg, #047857, #064e3b);
      display: flex; align-items: center; justify-content: center; color: #fff;
      box-shadow: 0 12px 26px -12px rgba(6, 78, 59, 0.55);
    }
    h1 { font-size: clamp(2rem, 4.2vw, 3.25rem); line-height: 1.15; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 16px; }
    h2 { font-size: clamp(1.45rem, 2.5vw, 2rem); line-height: 1.25; font-weight: 800; margin-bottom: 10px; }
    h3 { font-size: 17px; font-weight: 700; margin-bottom: 6px; }
    .lead { font-size: 16px; color: var(--muted); max-width: 620px; margin-bottom: 24px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }
    .meta-line { font-size: 12px; color: var(--muted); }

    .hero-card {
      border-radius: 24px; padding: 32px;
      background: linear-gradient(160deg, #064e3b 0%, #065f46 60%, #047857 100%);
      color: #fff; border: 1px solid rgba(255,255,255,0.12);
    }
    .hero-card p { font-size: 14px; color: #d1fae5; margin-top: 8px; }

    .stats-strip {
      display: grid; grid-template-columns: repeat(4, 1fr);
      border: 1px solid var(--border); border-radius: 16px; overflow: hidden;
      background: var(--border); gap: 1px; margin-top: 32px;
    }
    .stat-box { background: var(--surface); padding: 16px 18px; }
    .stat-label { font-size: 12px; color: var(--muted); }
    .stat-value { font-size: 16px; font-weight: 700; margin-top: 4px; }

    .announcement {
      margin-top: 20px; padding: 14px 18px; border-radius: 12px;
      border: 1px solid var(--accent); background: var(--accent-soft);
      font-size: 14px;
    }
    .announcement.urgent { border-color: #dc2626; background: rgba(220,38,38,0.08); }

    .cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 24px; }
    .cards-grid.two { grid-template-columns: repeat(2, 1fr); }
    .card {
      border: 1px solid var(--border); border-radius: 18px;
      background: var(--surface); padding: 22px;
    }
    .card p { font-size: 14px; color: var(--muted); }
    .num { font-size: 12px; color: var(--accent); font-weight: 700; margin-bottom: 10px; display: block; }

    .phones-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 24px; }
    .phone-wrap { text-align: center; }
    .phone {
      max-width: 240px; margin: 0 auto 12px; padding: 8px; border-radius: 28px;
      background: #0d1f16; border: 1px solid #223d30;
    }
    .phone-screen {
      border-radius: 20px; overflow: hidden; aspect-ratio: 9 / 17;
      background: var(--bg-soft); display: flex; flex-direction: column;
      text-align: left;
    }
    .phone-bar { background: #064e3b; color: #fff; padding: 12px; }
    .phone-bar strong { display: block; font-size: 12px; }
    .phone-bar span { font-size: 10px; color: #a7f3d0; }
    .phone-body { padding: 10px; display: grid; gap: 8px; flex: 1; align-content: start; }
    .phone-tile {
      border: 1px solid var(--border); background: var(--surface);
      border-radius: 10px; padding: 9px 10px; font-size: 11px; font-weight: 600;
    }

    .warn-box {
      border: 1px solid var(--warn-border); background: var(--warn-bg); color: var(--warn-text);
      padding: 14px 18px; border-radius: 12px; font-size: 14px; margin: 18px 0;
    }
    .info-box {
      border: 1px solid var(--border); background: var(--bg-soft);
      padding: 16px 18px; border-radius: 12px; font-size: 14px; margin: 18px 0;
    }
    .sha-box {
      font-family: var(--font-mono); font-size: 12px; word-break: break-all;
      background: var(--bg-soft); border: 1px solid var(--border);
      padding: 10px 12px; border-radius: 8px; margin-top: 8px;
    }
    .step-card {
      display: flex; gap: 18px; border: 1px solid var(--border);
      background: var(--surface); border-radius: 16px; padding: 20px; margin-bottom: 14px;
    }
    .step-num {
      width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0;
      background: var(--accent); color: var(--accent-text);
      font-weight: 800; display: flex; align-items: center; justify-content: center;
    }
    .site-footer {
      border-top: 1px solid var(--border); background: var(--bg-soft);
      padding: 36px 0; margin-top: 40px; font-size: 14px; color: var(--muted);
    }
    .footer-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 28px; }
    .footer-links { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .footer-link { background: none; border: none; color: var(--muted); text-align: left; font-size: 14px; padding: 2px 0; }
    .footer-link:hover { color: var(--accent); }
    .copyright {
      margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--border);
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; font-size: 12px;
    }

    @media (max-width: 960px) {
      .hero-grid, .footer-grid { grid-template-columns: 1fr; }
      .stats-strip { grid-template-columns: repeat(2, 1fr); }
      .cards-grid { grid-template-columns: repeat(2, 1fr); }
      .phones-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 720px) {
      .nav-links, .header-cta { display: none; }
      .mobile-toggle { display: inline-flex; }
      .cards-grid, .cards-grid.two { grid-template-columns: 1fr; }
      .phones-grid { grid-template-columns: 1fr; }
    }
  ]]></b:skin>
</head>
<body>
  <!-- Required hidden Blogger widget section so Blogger Theme Editor accepts the XML cleanly -->
  <div style='display:none'>
    <b:section id='main' maxwidgets='1' showaddelement='no'/>
  </div>

  <header class='site-header'>
    <div class='container header-inner'>
      <a class='brand' href='#home' id='brandWordmark'>আমাদের খাগরিয়া</a>
      <nav class='nav-links' id='desktopNav'/>
      <div class='header-cta'>
        <button class='btn-primary' id='headerCta' type='button'>APK ডাউনলোড</button>
      </div>
      <button aria-label='Menu' class='mobile-toggle' id='mobileToggle' type='button'>&#9776;</button>
    </div>
    <div class='mobile-drawer' id='mobileDrawer'>
      <div class='mobile-grid' id='mobileNav'/>
      <div class='util-actions'>
        <button class='util-btn' id='mLangBtn' type='button'>English</button>
        <button class='util-btn' id='mThemeBtn' type='button'>Dark</button>
      </div>
    </div>
  </header>

  <div class='utility-bar'>
    <div class='container utility-inner'>
      <span class='mono' id='utilityMeta'>Official Android Release</span>
      <div class='util-actions'>
        <button class='util-btn' id='langToggle' type='button'>English</button>
        <button class='util-btn' id='themeToggle' type='button'>Dark</button>
      </div>
    </div>
  </div>

  <main id='appRoot'/>

  <footer class='site-footer'>
    <div class='container'>
      <div class='footer-grid'>
        <div>
          <h3 id='footerTitle' style='color:var(--text)'>আমাদের খাগরিয়া</h3>
          <p id='footerTagline' style='margin-top:6px'>আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।</p>
          <p style='margin-top:8px;font-size:12px'>AMADER KHAGARIA · Android Only</p>
        </div>
        <div class='footer-links' id='footerLinks'/>
      </div>
      <div class='copyright'>
        <span id='copyText'>© AMADER KHAGARIA. All rights reserved.</span>
        <span class='mono' id='footerVersion'/>
      </div>
    </div>
  </footer>

  <script type='text/javascript'>
  //<![CDATA[
  /**
   * EDITABLE CONFIG: Update APK URL, version, file size, release notes & contact details below.
   * When connected online, this theme also fetches live updates from your Firestore config.
   */
  var AK_CONFIG = ${safeJsonForCdata(embeddedConfig)};

  var FEATURES = [
    { num: '01', bn: 'জরুরি হেল্পলাইন ও রক্তদান ডিরেক্টরি', en: 'Emergency Helpline & Blood Donors', dBn: 'অ্যাম্বুলেন্স, ফায়ার সার্ভিস, থানা ও স্বেচ্ছাসেবী রক্তদাতাদের তালিকা এক জায়গায়।', dEn: 'One-tap contacts for ambulances, fire service, police, and local blood donors.' },
    { num: '02', bn: 'চিকিৎসক ও স্বাস্থ্যসেবা', en: 'Doctors & Healthcare', dBn: 'স্থানীয় চিকিৎসকদের চেম্বারের সময়সূচি, ডায়াগনস্টিক সেন্টার ও ফার্মেসি তথ্য।', dEn: 'Visiting hours for local physicians, diagnostics, and pharmacies.' },
    { num: '03', bn: 'যাতায়াত ও বাস সময়সূচি', en: 'Transport & Bus Schedules', dBn: 'গুরুত্বপূর্ণ রুটের বাস, ট্রেন ও স্থানীয় পরিবহনের সময়সূচি।', dEn: 'Updated timings for buses, trains, and key routes connecting Khagaria.' },
    { num: '04', bn: 'স্থানীয় সংবাদ ও কমিউনিটি নোটিশ', en: 'Local News & Notices', dBn: 'এলাকার উন্নয়ন আপডেট, সামাজিক অনুষ্ঠান ও গুরুত্বপূর্ণ ঘোষণা।', dEn: 'Verified local news, community events, and official notices.' },
    { num: '05', bn: 'স্থানীয় ব্যবসা ও বাজার তথ্য', en: 'Local Market & Businesses', dBn: 'এলাকার দোকান, বাজারদর ও বিশ্বস্ত সেবা প্রদানকারীদের তালিকা।', dEn: 'Neighborhood shops, essential market prices, and service providers.' },
    { num: '06', bn: 'হালকা ও নিরাপদ অ্যান্ড্রয়েড বিল্ড', en: 'Lightweight & Safe Android Build', dBn: 'কম ইন্টারনেট ও সাধারণ অ্যান্ড্রয়েড ফোনেও দ্রুত চলে।', dEn: 'Optimized for modest Android devices and slower connections.' }
  ];

  var STEPS = [
    { n: '01', bn: 'অফিসিয়াল APK ফাইলটি ডাউনলোড করুন', en: 'Download the Official APK', dBn: 'Download APK বাটনে ট্যাপ করুন এবং ফোনের Downloads ফোল্ডারে ফাইলটি দেখুন।', dEn: 'Tap Download APK and locate the saved file in your Downloads folder.' },
    { n: '02', bn: 'Install unknown apps অনুমতি দিন', en: 'Allow Unknown Apps', dBn: 'Settings থেকে আপনার ব্রাউজার বা File Manager-এর অনুমতি সাময়িকভাবে চালু করুন।', dEn: 'Enable Install unknown apps for your browser or File Manager in Settings.' },
    { n: '03', bn: 'Install চাপুন', en: 'Tap Install', dBn: 'APK ফাইলে ট্যাপ করে Install বাটনে চাপ দিয়ে কয়েক সেকেন্ড অপেক্ষা করুন।', dEn: 'Tap the APK file, press Install, and wait a few seconds for setup.' },
    { n: '04', bn: 'অ্যাপ খুলুন', en: 'Open Amader Khagaria', dBn: 'ইনস্টল শেষে Open চাপুন এবং শুধু এই অফিসিয়াল সাইট থেকেই আপডেট নিন।', dEn: 'Tap Open to launch and always grab future updates from this official site.' }
  ];

  var PAGES = [
    { id: 'home', bn: 'হোম', en: 'Home' },
    { id: 'about', bn: 'পরিচিতি', en: 'About' },
    { id: 'features', bn: 'ফিচার', en: 'Features' },
    { id: 'screenshots', bn: 'স্ক্রিনশট', en: 'Screenshots' },
    { id: 'download', bn: 'ডাউনলোড', en: 'Download' },
    { id: 'guide', bn: 'ইনস্টল গাইড', en: 'Install Guide' },
    { id: 'contact', bn: 'যোগাযোগ', en: 'Contact' },
    { id: 'privacy', bn: 'প্রাইভেসি', en: 'Privacy' }
  ];

  var state = {
    lang: localStorage.getItem('ak_lang') === 'en' ? 'en' : 'bn',
    theme: localStorage.getItem('ak_theme') === 'dark' ? 'dark' : 'light',
    page: (location.hash || '#home').replace('#', '') || 'home',
    downloads: 0,
    announcement: null
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function validHttps(url) {
    return typeof url === 'string' && /^https:\\/\\/.+/.test(url.trim());
  }

  function applyThemeAndLang() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    document.documentElement.setAttribute('data-lang', state.lang);
    document.documentElement.lang = state.lang;
    try {
      localStorage.setItem('ak_lang', state.lang);
      localStorage.setItem('ak_theme', state.theme);
    } catch (e) {}
  }

  function logoSvg() {
    return "<svg width='44' height='44' viewBox='0 0 64 64' fill='none' xmlns='http://www.w3.org/2000/svg'><path d='M12 31L32 14L52 31' stroke='currentColor' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/><path d='M19 28V40' stroke='currentColor' stroke-width='5' stroke-linecap='round'/><path d='M14 45C22 39 30 39 38 45C42 48 47 47 51 43' stroke='currentColor' stroke-width='4.5' stroke-linecap='round'/><path d='M36 39C36 29 44 23 50 22C50 30 45 38 36 39Z' fill='currentColor'/></svg>";
  }

  function downloadBtnHtml(lg) {
    var bn = state.lang === 'bn';
    var cls = lg ? 'btn-primary btn-lg' : 'btn-primary';
    if (validHttps(AK_CONFIG.apkUrl)) {
      return "<a class='" + cls + "' href='" + esc(AK_CONFIG.apkUrl) + "' target='_blank' rel='noopener noreferrer'>" +
        (bn ? 'APK ডাউনলোড করুন (v' + esc(AK_CONFIG.versionName) + ')' : 'Download APK (v' + esc(AK_CONFIG.versionName) + ')') +
        "</a>";
    }
    return "<button class='btn-pending' type='button' data-page='download' onclick='go(this.dataset.page)'>" +
      (bn ? 'APK লিংক শীঘ্রই প্রকাশ হবে' : 'APK Release Pending') + "</button>";
  }

  function phoneCardHtml(shot) {
    var bn = state.lang === 'bn';
    var title = bn ? shot.titleBn : shot.titleEn;
    var cap = bn ? shot.captionBn : shot.captionEn;
    var screenInner = validHttps(shot.imageUrl)
      ? "<img src='" + esc(shot.imageUrl) + "' alt='" + esc(title) + "' style='width:100%;height:100%;object-fit:cover'/>"
      : "<div class='phone-bar'><strong>" + esc(bn ? AK_CONFIG.appNameBn : AK_CONFIG.appNameEn) + "</strong><span>" + esc(title) + "</span></div>" +
        "<div class='phone-body'>" +
          "<div class='phone-tile'>" + esc(bn ? 'স্থানীয় সেবা ও সংবাদ' : 'Local Services & News') + "</div>" +
          "<div class='phone-tile'>" + esc(bn ? 'জরুরি রক্তদান ও অ্যাম্বুলেন্স' : 'Blood Donors & Ambulance') + "</div>" +
          "<div class='phone-tile'>" + esc(bn ? 'চিকিৎসক ও বাস সময়সূচি' : 'Doctors & Bus Timings') + "</div>" +
          "<div class='phone-tile'>" + esc(bn ? 'কমিউনিটি নোটিশ ও বাজার' : 'Community Notices') + "</div>" +
        "</div>";
    return "<div class='phone-wrap'><div class='phone'><div class='phone-screen'>" + screenInner + "</div></div>" +
      "<h3>" + esc(title) + "</h3><p style='font-size:13px;color:var(--muted)'>" + esc(cap) + "</p></div>";
  }

  function renderNav() {
    var bn = state.lang === 'bn';
    var topIds = ['home', 'about', 'features', 'screenshots', 'guide'];
    document.getElementById('brandWordmark').textContent = bn ? AK_CONFIG.appNameBn : AK_CONFIG.appNameEn;
    document.getElementById('headerCta').textContent = bn ? 'APK ডাউনলোড' : 'Download APK';
    document.getElementById('langToggle').textContent = bn ? 'English' : 'বাংলা';
    document.getElementById('mLangBtn').textContent = bn ? 'English' : 'বাংলা';
    document.getElementById('themeToggle').textContent = state.theme === 'dark' ? (bn ? 'লাইট' : 'Light') : (bn ? 'ডার্ক' : 'Dark');
    document.getElementById('mThemeBtn').textContent = state.theme === 'dark' ? (bn ? 'লাইট' : 'Light') : (bn ? 'ডার্ক' : 'Dark');
    document.getElementById('utilityMeta').textContent =
      (bn ? 'অফিসিয়াল Android রিলিজ' : 'Official Android Release') + ' · v' + AK_CONFIG.versionName +
      (AK_CONFIG.fileSize ? ' · ' + AK_CONFIG.fileSize : '') +
      (state.downloads > 0 ? ' · ' + state.downloads.toLocaleString('en-US') + (bn ? ' ডাউনলোড' : ' downloads') : '');
    document.getElementById('footerTitle').textContent = bn ? AK_CONFIG.appNameBn : AK_CONFIG.appNameEn;
    document.getElementById('footerTagline').textContent = bn ? 'আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।' : 'Our area, our identity, our Khagaria.';
    document.getElementById('footerVersion').textContent = (bn ? 'সর্বশেষ ভার্সন: v' : 'Latest release: v') + AK_CONFIG.versionName;
    document.getElementById('copyText').textContent = '© ' + new Date().getFullYear() + ' AMADER KHAGARIA';

    document.getElementById('desktopNav').innerHTML = PAGES.filter(function (p) { return topIds.indexOf(p.id) !== -1; }).map(function (p) {
      return "<button type='button' class='nav-btn " + (state.page === p.id ? 'active' : '') + "' data-page='" + p.id + "' onclick='go(this.dataset.page)'>" + esc(bn ? p.bn : p.en) + "</button>";
    }).join('');
    document.getElementById('mobileNav').innerHTML = PAGES.map(function (p) {
      return "<button type='button' class='mobile-link " + (state.page === p.id ? 'active' : '') + "' data-page='" + p.id + "' onclick='go(this.dataset.page)'>" + esc(bn ? p.bn : p.en) + "</button>";
    }).join('');
    document.getElementById('footerLinks').innerHTML = PAGES.map(function (p) {
      return "<button type='button' class='footer-link' data-page='" + p.id + "' onclick='go(this.dataset.page)'>" + esc(bn ? p.bn : p.en) + "</button>";
    }).join('');
  }

  function renderPage() {
    var bn = state.lang === 'bn';
    var root = document.getElementById('appRoot');
    var p = state.page;
    var annHtml = state.announcement
      ? "<div class='announcement " + (state.announcement.severity === 'urgent' ? 'urgent' : '') + "'><strong>" +
        esc(bn ? state.announcement.titleBn : state.announcement.titleEn) + "</strong><p style='margin-top:4px;font-size:13px'>" +
        esc(bn ? state.announcement.bodyBn : state.announcement.bodyEn) + "</p></div>"
      : '';

    if (p === 'about') {
      root.innerHTML = "<section class='page-section'><div class='container'>" +
        "<h1>" + esc(bn ? AK_CONFIG.appNameBn : AK_CONFIG.appNameEn) + "</h1>" +
        "<p class='lead'>" + esc(bn ? AK_CONFIG.fullDescBn : AK_CONFIG.fullDescEn).replace(/\\n/g, '<br/>') + "</p>" +
        "<div class='info-box'><strong>" + esc(bn ? 'আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।' : 'Our area, our identity, our Khagaria.') + "</strong><br/>" +
        esc(bn ? 'প্লাটফর্ম: শুধুমাত্র Android (APK) · ভার্সন v' + AK_CONFIG.versionName : 'Platform: Android Only (APK) · Version v' + AK_CONFIG.versionName) + "</div>" +
        downloadBtnHtml(true) + "</div></section>";
      return;
    }

    if (p === 'features') {
      root.innerHTML = "<section class='page-section'><div class='container'>" +
        "<h1>" + esc(bn ? 'অ্যাপের ফিচারসমূহ' : 'App Features') + "</h1>" +
        "<div class='cards-grid two'>" + FEATURES.map(function (f) {
          return "<div class='card'><span class='num mono'>" + f.num + "</span><h3>" + esc(bn ? f.bn : f.en) + "</h3><p>" + esc(bn ? f.dBn : f.dEn) + "</p></div>";
        }).join('') + "</div></div></section>";
      return;
    }

    if (p === 'screenshots') {
      root.innerHTML = "<section class='page-section'><div class='container'>" +
        "<h1>" + esc(bn ? 'স্ক্রিনশট গ্যালারি' : 'App Screenshots') + "</h1>" +
        "<div class='phones-grid'>" + AK_CONFIG.screenshots.map(phoneCardHtml).join('') + "</div></div></section>";
      return;
    }

    if (p === 'download') {
      var notes = esc(bn ? AK_CONFIG.releaseNotesBn : AK_CONFIG.releaseNotesEn).replace(/\\n/g, '<br/>');
      root.innerHTML = "<section class='page-section'><div class='container'>" +
        "<h1>" + esc(bn ? 'অফিসিয়াল Android APK ডাউনলোড' : 'Official Android APK Download') + "</h1>" +
        "<div class='warn-box'><strong>" + esc(bn ? 'সতর্কবার্তা: ' : 'Notice: ') + "</strong>" +
        esc(bn ? 'এই APK ফাইলটি শুধুমাত্র Android ডিভাইসের জন্য।' : 'This APK package is exclusively for Android phones and tablets.') + "</div>" +
        "<div class='cta-row'>" + downloadBtnHtml(true) +
        "<button class='btn-outline' type='button' data-page='guide' onclick='go(this.dataset.page)'>" + esc(bn ? 'ইনস্টলেশন গাইড' : 'Install Guide') + "</button></div>" +
        (!validHttps(AK_CONFIG.apkUrl) ? "<div class='info-box'>" + esc(bn ? 'Blogger Theme → Edit HTML এ গিয়ে AK_CONFIG.apkUrl এর ভেতর আপনার আসল HTTPS APK ডাউনলোড লিংক বসান।' : 'Set your real HTTPS APK URL inside AK_CONFIG.apkUrl in Blogger Theme → Edit HTML (or update it from the Admin Dashboard).') + "</div>" : '') +
        "<div class='stats-strip'>" +
          "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'ভার্সন' : 'Version') + "</div><div class='stat-value mono'>v" + esc(AK_CONFIG.versionName) + "</div></div>" +
          "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'ফাইলের আকার' : 'File Size') + "</div><div class='stat-value mono'>" + esc(AK_CONFIG.fileSize || (bn ? 'অনির্ধারিত' : 'Pending')) + "</div></div>" +
          "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'তারিখ' : 'Release Date') + "</div><div class='stat-value mono'>" + esc(AK_CONFIG.releaseDate || (bn ? 'শীঘ্রই' : 'Pending')) + "</div></div>" +
          "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'Android ভার্সন' : 'Compatibility') + "</div><div class='stat-value'>" + esc(AK_CONFIG.minAndroid) + "</div></div>" +
        "</div>" +
        (AK_CONFIG.sha256 ? "<div class='sha-box'>SHA-256: " + esc(AK_CONFIG.sha256) + "</div>" : '') +
        "<div class='card' style='margin-top:24px'><h3>" + esc(bn ? 'রিলিজ নোটস' : 'Release Notes') + "</h3><p>" + notes + "</p></div>" +
        "</div></section>";
      return;
    }

    if (p === 'guide') {
      root.innerHTML = "<section class='page-section'><div class='container'>" +
        "<h1>" + esc(bn ? 'Android APK ইনস্টল করার নিয়ম' : 'How to Install the Android APK') + "</h1>" +
        "<div class='warn-box'>" + esc(bn ? 'শুধুমাত্র Android স্মার্টফোন ও ট্যাবলেটের জন্য।' : 'Exclusively for Android smartphones and tablets.') + "</div>" +
        STEPS.map(function (s) {
          return "<div class='step-card'><div class='step-num mono'>" + s.n + "</div><div><h3>" + esc(bn ? s.bn : s.en) + "</h3><p style='font-size:14px;color:var(--muted)'>" + esc(bn ? s.dBn : s.dEn) + "</p></div></div>";
        }).join('') +
        "</div></section>";
      return;
    }

    if (p === 'contact') {
      root.innerHTML = "<section class='page-section'><div class='container'>" +
        "<h1>" + esc(bn ? 'যোগাযোগ করুন' : 'Contact Us') + "</h1>" +
        "<div class='cards-grid two'>" +
          "<div class='card'><h3>" + esc(bn ? 'ঠিকানা' : 'Location') + "</h3><p>" + esc(bn ? AK_CONFIG.contactAddressBn : AK_CONFIG.contactAddressEn) + "</p></div>" +
          "<div class='card'><h3>" + esc(bn ? 'সহায়তার সময়' : 'Support Hours') + "</h3><p>" + esc(bn ? AK_CONFIG.supportHoursBn : AK_CONFIG.supportHoursEn) + "</p></div>" +
          (AK_CONFIG.contactEmail ? "<div class='card'><h3>Email</h3><p><a href='mailto:" + esc(AK_CONFIG.contactEmail) + "'>" + esc(AK_CONFIG.contactEmail) + "</a></p></div>" : '') +
          (AK_CONFIG.contactPhone ? "<div class='card'><h3>Phone</h3><p class='mono'>" + esc(AK_CONFIG.contactPhone) + "</p></div>" : '') +
        "</div>" +
        (validHttps(AK_CONFIG.facebookUrl) ? "<div style='margin-top:20px'><a class='btn-outline' href='" + esc(AK_CONFIG.facebookUrl) + "' target='_blank' rel='noopener noreferrer'>Facebook Page</a></div>" : '') +
        "</div></section>";
      return;
    }

    if (p === 'privacy') {
      root.innerHTML = "<section class='page-section'><div class='container'>" +
        "<h1>" + esc(bn ? 'প্রাইভেসি পলিসি' : 'Privacy Policy') + "</h1>" +
        "<div class='card' style='margin-top:16px'><p>" + esc(bn
          ? 'আমাদের খাগরিয়া ওয়েবসাইট ভিজিট বা APK ডাউনলোড করতে কোনো অ্যাকাউন্ট খুলতে হয় না। APK ফাইল নিরাপদ বাহ্যিক HTTPS হোস্টিংয়ে সংরক্ষণ করা হয় এবং ওয়েবসাইটটি কোনো অপ্রয়োজনীয় ব্যক্তিগত তথ্য সংগ্রহ করে না।'
          : 'No signup is required to browse or download the official Amader Khagaria Android APK. APK binaries are served from verified HTTPS storage and no unnecessary personal data is collected.'
        ) + "</p></div></div></section>";
      return;
    }

    // Home Page
    root.innerHTML = "<section class='page-section'><div class='container'>" +
      annHtml +
      "<div class='hero-grid' style='margin-top:" + (annHtml ? '28px' : '8px') + "'>" +
        "<div>" +
          "<div class='brand-lockup'><div class='app-icon'>" + logoSvg() + "</div><div><div class='mono' style='font-size:12px;color:var(--accent);font-weight:700'>AMADER KHAGARIA</div><div style='font-weight:800;font-size:18px'>" + esc(bn ? AK_CONFIG.appNameBn : AK_CONFIG.appNameEn) + "</div><div style='font-size:12px;color:var(--muted)'>" + esc(bn ? 'আমাদের এলাকা, আমাদের পরিচয়, আমাদের খাগরিয়া।' : 'Our area, our identity, our Khagaria.') + "</div></div></div>" +
          "<h1>" + esc(bn ? AK_CONFIG.taglineBn : AK_CONFIG.taglineEn) + "</h1>" +
          "<p class='lead'>" + esc(bn ? AK_CONFIG.shortDescBn : AK_CONFIG.shortDescEn) + "</p>" +
          "<div class='cta-row'>" + downloadBtnHtml(true) +
          "<button class='btn-outline btn-lg' type='button' data-page='guide' onclick='go(this.dataset.page)'>" + esc(bn ? 'ইনস্টল গাইড' : 'Install Guide') + "</button></div>" +
          "<div class='meta-line mono'>" + esc((bn ? 'শুধুমাত্র Android APK' : 'Android APK Only') + ' · v' + AK_CONFIG.versionName + ' · ' + AK_CONFIG.minAndroid) + "</div>" +
        "</div>" +
        "<div class='hero-card'><div style='font-size:12px;color:#a7f3d0;font-weight:700'>" + esc(bn ? 'কমিউনিটি সুপার অ্যাপ' : 'Community Super App') + "</div><h2 style='margin-top:8px;color:#fff'>" + esc(bn ? 'খাগরিয়ার প্রয়োজনীয় সব সেবা এখন আপনার হাতের মুঠোয়।' : 'Essential local services for Khagaria, right in your pocket.') + "</h2><p>" + esc(bn ? 'জরুরি রক্তদান, অ্যাম্বুলেন্স, চিকিৎসক, বাস সময়সূচি ও কমিউনিটি নোটিশ—সবকিছু এক নিরাপদ অ্যান্ড্রয়েড অ্যাপে।' : 'Blood donors, ambulance, doctors, bus schedules, and community notices in one lightweight app.') + "</p></div>" +
      "</div>" +
      "<div class='stats-strip'>" +
        "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'সর্বশেষ ভার্সন' : 'Latest Version') + "</div><div class='stat-value mono'>v" + esc(AK_CONFIG.versionName) + "</div></div>" +
        "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'ফাইলের আকার' : 'File Size') + "</div><div class='stat-value mono'>" + esc(AK_CONFIG.fileSize || (bn ? 'প্রকাশের পর' : 'Pending')) + "</div></div>" +
        "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'কমপ্যাটিবিলিটি' : 'Compatibility') + "</div><div class='stat-value'>" + esc(AK_CONFIG.minAndroid) + "</div></div>" +
        "<div class='stat-box'><div class='stat-label'>" + esc(bn ? 'মোট ডাউনলোড' : 'Downloads') + "</div><div class='stat-value mono'>" + (state.downloads > 0 ? state.downloads.toLocaleString('en-US') : esc(bn ? 'নতুন রিলিজ' : 'New release')) + "</div></div>" +
      "</div>" +
      "<div style='margin-top:56px'><h2>" + esc(bn ? 'স্ক্রিনশট গ্যালারি' : 'App Screenshots') + "</h2><div class='phones-grid'>" + AK_CONFIG.screenshots.slice(0, 4).map(phoneCardHtml).join('') + "</div></div>" +
      "<div style='margin-top:56px'><h2>" + esc(bn ? 'মূল ফিচারসমূহ' : 'Core Features') + "</h2><div class='cards-grid'>" + FEATURES.map(function (f) {
        return "<div class='card'><span class='num mono'>" + f.num + "</span><h3>" + esc(bn ? f.bn : f.en) + "</h3><p>" + esc(bn ? f.dBn : f.dEn) + "</p></div>";
      }).join('') + "</div></div>" +
      "</div></section>";
  }

  function go(pageId) {
    state.page = pageId;
    location.hash = pageId === 'home' ? '' : pageId;
    document.getElementById('mobileDrawer').classList.remove('open');
    renderNav();
    renderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncLiveFirestore() {
    if (!AK_CONFIG.firebaseProjectId || !AK_CONFIG.firebaseDatabaseId) return;
    var base = 'https://firestore.googleapis.com/v1/projects/' + AK_CONFIG.firebaseProjectId + '/databases/' + AK_CONFIG.firebaseDatabaseId + '/documents';
    fetch(base + '/settings/appConfig').then(function (r) { return r.ok ? r.json() : null; }).then(function (doc) {
      if (!doc || !doc.fields) return;
      var f = doc.fields;
      var keys = ['appNameBn','appNameEn','taglineBn','taglineEn','shortDescBn','shortDescEn','fullDescBn','fullDescEn','apkUrl','versionName','fileSize','releaseDate','minAndroid','sha256','releaseNotesBn','releaseNotesEn','contactEmail','contactPhone','contactAddressBn','contactAddressEn','facebookUrl','supportHoursBn','supportHoursEn'];
      keys.forEach(function (k) {
        if (f[k] && typeof f[k].stringValue === 'string') AK_CONFIG[k] = f[k].stringValue;
      });
      if (f.versionCode && f.versionCode.integerValue) AK_CONFIG.versionCode = Number(f.versionCode.integerValue);
      renderNav();
      renderPage();
    }).catch(function () {});

    fetch(base + '/stats/downloads').then(function (r) { return r.ok ? r.json() : null; }).then(function (doc) {
      if (doc && doc.fields && doc.fields.totalDownloads && doc.fields.totalDownloads.integerValue) {
        state.downloads = Number(doc.fields.totalDownloads.integerValue) || 0;
        renderNav();
        renderPage();
      }
    }).catch(function () {});
  }

  document.getElementById('headerCta').addEventListener('click', function () { go('download'); });
  document.getElementById('mobileToggle').addEventListener('click', function () {
    document.getElementById('mobileDrawer').classList.toggle('open');
  });
  function toggleLang() { state.lang = state.lang === 'bn' ? 'en' : 'bn'; applyThemeAndLang(); renderNav(); renderPage(); }
  function toggleTheme() { state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyThemeAndLang(); renderNav(); }
  document.getElementById('langToggle').addEventListener('click', toggleLang);
  document.getElementById('mLangBtn').addEventListener('click', toggleLang);
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  document.getElementById('mThemeBtn').addEventListener('click', toggleTheme);
  window.addEventListener('hashchange', function () {
    state.page = (location.hash || '#home').replace('#', '') || 'home';
    renderNav();
    renderPage();
  });

  applyThemeAndLang();
  renderNav();
  renderPage();
  syncLiveFirestore();
  //]]>
  </script>
</body>
</html>`;
}
