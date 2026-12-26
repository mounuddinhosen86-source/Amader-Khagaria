import { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCode2,
  Image as ImageIcon,
  Inbox,
  Loader2,
  LogOut,
  MailOpen,
  Megaphone,
  Plus,
  Save,
  Server,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Type,
} from 'lucide-react';
import { DEPLOYMENT_NOTES } from '../../data/copy';
import { generateBloggerXml } from '../../lib/bloggerTemplate';
import { auth, googleProvider } from '../../lib/firebase';
import {
  checkIsAdmin,
  fetchAllAnnouncements,
  fetchContactMessages,
  markMessageStatus,
  removeAnnouncement,
  removeContactMessage,
  removeScreenshot,
  saveAppConfig,
  upsertAnnouncement,
  upsertScreenshot,
} from '../../lib/firestoreService';
import {
  type AnnouncementItem,
  type AnnouncementSeverity,
  type AppConfig,
  type ContactMessageItem,
  DEFAULT_SCREENSHOTS,
  isValidHttpsUrl,
  type Language,
  type ScreenshotItem,
  type ScreenshotPreset,
} from '../../types/app';
import { PhonePreview } from '../PhonePreview';

type AdminTab = 'release' | 'content' | 'screenshots' | 'announcements' | 'contact' | 'deploy';

interface AdminPageProps {
  config: AppConfig;
  screenshots: ScreenshotItem[];
  hasCustomScreenshots: boolean;
  downloadCount: number | null;
  lang: Language;
  authUser: User | null;
  authReady: boolean;
  onDataChanged: () => Promise<void>;
}

export function AdminPage({
  config,
  screenshots,
  hasCustomScreenshots,
  downloadCount,
  lang,
  authUser,
  authReady,
  onDataChanged,
}: AdminPageProps) {
  const isBn = lang === 'bn';
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>('release');
  const [draft, setDraft] = useState<AppConfig>(config);
  const [savingConfig, setSavingConfig] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedXml, setCopiedXml] = useState(false);

  // Dynamic admin-managed collections
  const [allAnnouncements, setAllAnnouncements] = useState<AnnouncementItem[]>([]);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loadingAdminData, setLoadingAdminData] = useState(false);

  // Announcement form state
  const [annEditingId, setAnnEditingId] = useState<string | null>(null);
  const [annTitleBn, setAnnTitleBn] = useState('');
  const [annTitleEn, setAnnTitleEn] = useState('');
  const [annBodyBn, setAnnBodyBn] = useState('');
  const [annBodyEn, setAnnBodyEn] = useState('');
  const [annSeverity, setAnnSeverity] = useState<AnnouncementSeverity>('info');
  const [annActive, setAnnActive] = useState(true);
  const [savingAnn, setSavingAnn] = useState(false);

  // Screenshot form state
  const [ssEditingId, setSsEditingId] = useState<string | null>(null);
  const [ssTitleBn, setSsTitleBn] = useState('');
  const [ssTitleEn, setSsTitleEn] = useState('');
  const [ssCaptionBn, setSsCaptionBn] = useState('');
  const [ssCaptionEn, setSsCaptionEn] = useState('');
  const [ssImageUrl, setSsImageUrl] = useState('');
  const [ssPreset, setSsPreset] = useState<ScreenshotPreset>('home');
  const [ssOrder, setSsOrder] = useState(0);
  const [savingSs, setSavingSs] = useState(false);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  useEffect(() => {
    if (!authReady) return;
    if (!authUser) {
      setIsAdmin(false);
      setCheckingRole(false);
      return;
    }
    let cancelled = false;
    setCheckingRole(true);
    checkIsAdmin(authUser.uid, authUser.email, authUser.emailVerified)
      .then((ok) => {
        if (!cancelled) {
          setIsAdmin(ok);
          setCheckingRole(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsAdmin(false);
          setCheckingRole(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, authUser]);

  const loadAdminLists = async () => {
    setLoadingAdminData(true);
    try {
      const [anns, msgs] = await Promise.all([
        fetchAllAnnouncements(),
        fetchContactMessages(),
      ]);
      setAllAnnouncements(anns);
      setMessages(msgs);
    } catch {
      setNotice({
        type: 'error',
        text: isBn
          ? 'অ্যাডমিন ডেটা লোড করা যায়নি।'
          : 'Failed to load admin announcements or messages.',
      });
    } finally {
      setLoadingAdminData(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      void loadAdminLists();
    }
  }, [isAdmin]);

  const showToast = (type: 'success' | 'error', text: string) => {
    setNotice({ type, text });
    setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed.';
      setAuthError(msg);
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAdmin(false);
  };

  const handleSaveConfig = async () => {
    if (!isValidHttpsUrl(draft.apkUrl.trim())) {
      showToast(
        'error',
        isBn
          ? 'APK URL অবশ্যই খালি অথবা https:// দিয়ে শুরু হতে হবে।'
          : 'APK URL must be empty or begin with https://',
      );
      return;
    }
    if (!isValidHttpsUrl(draft.facebookUrl.trim())) {
      showToast(
        'error',
        isBn
          ? 'Facebook URL অবশ্যই খালি অথবা https:// দিয়ে শুরু হতে হবে।'
          : 'Facebook URL must be empty or begin with https://',
      );
      return;
    }
    setSavingConfig(true);
    try {
      await saveAppConfig(draft);
      await onDataChanged();
      showToast(
        'success',
        isBn ? 'পরিবর্তন সফলভাবে সংরক্ষিত হয়েছে!' : 'Settings saved and published live!',
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleSaveAnnouncement = async () => {
    if (!annTitleBn.trim() || !annTitleEn.trim()) {
      showToast(
        'error',
        isBn ? 'বাংলা ও ইংরেজি উভয় শিরোনাম দিন।' : 'Enter both Bangla and English titles.',
      );
      return;
    }
    setSavingAnn(true);
    try {
      const id = annEditingId || `ann-${Date.now()}`;
      await upsertAnnouncement(
        id,
        {
          titleBn: annTitleBn,
          titleEn: annTitleEn,
          bodyBn: annBodyBn,
          bodyEn: annBodyEn,
          severity: annSeverity,
          isActive: annActive,
        },
        !annEditingId,
      );
      setAnnEditingId(null);
      setAnnTitleBn('');
      setAnnTitleEn('');
      setAnnBodyBn('');
      setAnnBodyEn('');
      setAnnSeverity('info');
      setAnnActive(true);
      await Promise.all([loadAdminLists(), onDataChanged()]);
      showToast('success', isBn ? 'ঘোষণা সংরক্ষিত হয়েছে।' : 'Announcement saved.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save announcement.');
    } finally {
      setSavingAnn(false);
    }
  };

  const handleSaveScreenshot = async () => {
    if (!ssTitleBn.trim() || !ssTitleEn.trim()) {
      showToast(
        'error',
        isBn ? 'বাংলা ও ইংরেজি শিরোনাম দিন।' : 'Enter both Bangla and English titles.',
      );
      return;
    }
    if (!isValidHttpsUrl(ssImageUrl.trim())) {
      showToast(
        'error',
        isBn
          ? 'স্ক্রিনশট URL অবশ্যই খালি অথবা https:// দিয়ে শুরু হতে হবে।'
          : 'Screenshot URL must be empty or begin with https://',
      );
      return;
    }
    setSavingSs(true);
    try {
      const id = ssEditingId || `ss-${Date.now()}`;
      await upsertScreenshot(
        id,
        {
          titleBn: ssTitleBn,
          titleEn: ssTitleEn,
          captionBn: ssCaptionBn,
          captionEn: ssCaptionEn,
          imageUrl: ssImageUrl,
          presetKey: ssPreset,
          order: ssOrder,
        },
        !ssEditingId,
      );
      setSsEditingId(null);
      setSsTitleBn('');
      setSsTitleEn('');
      setSsCaptionBn('');
      setSsCaptionEn('');
      setSsImageUrl('');
      setSsPreset('home');
      setSsOrder(screenshots.length);
      await onDataChanged();
      showToast('success', isBn ? 'স্ক্রিনশট সংরক্ষিত হয়েছে।' : 'Screenshot saved.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save screenshot.');
    } finally {
      setSavingSs(false);
    }
  };

  const handleSeedDefaultScreenshots = async () => {
    setSavingSs(true);
    try {
      for (const item of DEFAULT_SCREENSHOTS) {
        await upsertScreenshot(
          item.id,
          {
            titleBn: item.titleBn,
            titleEn: item.titleEn,
            captionBn: item.captionBn,
            captionEn: item.captionEn,
            imageUrl: '',
            presetKey: item.presetKey,
            order: item.order,
          },
          true,
        );
      }
      await onDataChanged();
      showToast(
        'success',
        isBn ? 'ডিফল্ট ৪টি স্ক্রিনশট ডাটাবেসে যুক্ত হয়েছে।' : 'Seeded default 4 screenshots to Firestore.',
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to seed screenshots.');
    } finally {
      setSavingSs(false);
    }
  };

  // Loading auth gate
  if (!authReady || checkingRole) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[#466152] dark:text-[#A3BEB0]">
          <Loader2 className="w-5 h-5 animate-spin text-[#065F46] dark:text-[#34D399]" />
          <span>{isBn ? 'নিরাপত্তা যাচাই চলছে...' : 'Checking admin access...'}</span>
        </div>
      </div>
    );
  }

  // Signed-out login screen
  if (!authUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-8 space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#EAF4EE] dark:bg-[#064E3B]/55 text-[#065F46] dark:text-[#6EE7B7] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? 'অ্যাডমিন ড্যাশবোর্ড লগইন' : 'Admin Dashboard Sign-In'}
            </h1>
            <p className="text-sm text-[#4F6B5C] dark:text-[#96B2A3] leading-relaxed">
              {isBn
                ? 'APK লিংক, ভার্সন, রিলিজ নোটস, স্ক্রিনশট এবং ঘোষণা পরিচালনার জন্য আপনার যাচাইকৃত Google অ্যাকাউন্ট দিয়ে সাইন ইন করুন।'
                : 'Sign in with your verified administrator Google account to manage APK releases, screenshots, announcements, and messages.'}
            </p>
          </div>
          {authError && (
            <p className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl p-3">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={signingIn}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors cursor-pointer disabled:opacity-70"
          >
            {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isBn ? 'Google দিয়ে সাইন ইন করুন' : 'Sign in with Google'}</span>
          </button>
        </div>
      </div>
    );
  }

  // Signed in but unauthorized
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-3xl border border-red-200 dark:border-red-900/70 bg-white dark:bg-[#0F1B15] p-8 space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? 'অ্যাডমিন অনুমতি নেই' : 'Access Restricted'}
            </h1>
            <p className="text-sm text-[#4F6B5C] dark:text-[#96B2A3]">
              {isBn
                ? `${authUser.email ?? 'এই অ্যাকাউন্ট'}-এ অ্যাডমিন প্রবেশাধিকার নেই।`
                : `${authUser.email ?? 'This account'} is not authorized to access the admin console.`}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#CEDFD5] dark:border-[#244032] text-sm font-semibold text-[#13291D] dark:text-[#E1EFE7] hover:bg-[#F3F8F5] dark:hover:bg-[#13241B] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{isBn ? 'সাইন আউট' : 'Sign out'}</span>
          </button>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: typeof Download }[] = [
    { id: 'release', label: isBn ? 'APK ও রিলিজ' : 'APK & Release', icon: Download },
    { id: 'content', label: isBn ? 'অ্যাপ তথ্য' : 'App Content', icon: Type },
    { id: 'screenshots', label: isBn ? 'স্ক্রিনশট' : 'Screenshots', icon: ImageIcon },
    { id: 'announcements', label: isBn ? 'ঘোষণা' : 'Announcements', icon: Megaphone },
    { id: 'contact', label: isBn ? 'যোগাযোগ ও ইনবক্স' : 'Contact & Inbox', icon: Inbox },
    { id: 'deploy', label: isBn ? 'হোস্টিং গাইড' : 'Deployment', icon: Server },
  ];

  const unreadCount = messages.filter((m) => m.status === 'new').length;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DFEAE3] dark:border-[#1B3025] pb-5">
        <div>
          <p className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
            {isBn ? 'সুরক্ষিত ব্যবস্থাপনা প্যানেল' : 'Protected Management Console'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
            {isBn ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Dashboard'}
          </h1>
          <p className="text-xs text-[#557061] dark:text-[#96B2A3] mt-1">
            {authUser.email}
            {downloadCount !== null ? ` · ${downloadCount.toLocaleString('en-US')} total real downloads` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-white dark:bg-[#101D16] text-sm font-semibold text-[#183124] dark:text-[#DCEAE2] hover:bg-[#F3F8F5] dark:hover:bg-[#15281E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{isBn ? 'সাইন আউট' : 'Sign Out'}</span>
        </button>
      </div>

      {/* Feedback Banner */}
      {notice && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium flex items-center gap-2.5 ${
            notice.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
              : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-900 dark:text-red-100'
          }`}
        >
          {notice.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <ShieldAlert className="w-4 h-4 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#042319]'
                  : 'bg-[#F2F7F4] dark:bg-[#101D16] text-[#354E40] dark:text-[#A3BEB0] hover:bg-[#E5EFE9] dark:hover:bg-[#16281F]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
              {id === 'contact' && unreadCount > 0 && (
                <span className="font-mono-tabular text-xs opacity-90">({unreadCount})</span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: APK & Release */}
      {tab === 'release' && (
        <div className="rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? 'APK ডাউনলোড লিংক ও রিলিজ তথ্য' : 'APK Download URL & Release Details'}
            </h2>
            <p className="text-sm text-[#4F6B5C] dark:text-[#96B2A3]">
              {isBn
                ? 'কোনো কোড পরিবর্তন ছাড়াই সরাসরি HTTPS APK লিংক, ভার্সন ও রিলিজ নোটস আপডেট করুন।'
                : 'Update the direct HTTPS APK download link, version metadata, and release notes instantly.'}
            </p>
          </div>

          <InputField
            label={isBn ? 'ডিরেক্ট APK ডাউনলোড URL (https://)' : 'Direct APK Download URL (https://)'}
            value={draft.apkUrl}
            onChange={(v) => setDraft({ ...draft, apkUrl: v })}
            placeholder="https://github.com/your-org/amader-khagaria/releases/download/v1.0.0/app.apk"
            maxLength={500}
            mono
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <InputField
              label={isBn ? 'ভার্সন নাম' : 'Version Name'}
              value={draft.versionName}
              onChange={(v) => setDraft({ ...draft, versionName: v })}
              placeholder="1.0.0"
              maxLength={40}
              mono
            />
            <InputField
              label={isBn ? 'ভার্সন কোড (সংখ্যা)' : 'Version Code (Integer)'}
              type="number"
              value={String(draft.versionCode)}
              onChange={(v) => setDraft({ ...draft, versionCode: Number(v) || 1 })}
              placeholder="1"
              mono
            />
            <InputField
              label={isBn ? 'ফাইলের আকার' : 'File Size'}
              value={draft.fileSize}
              onChange={(v) => setDraft({ ...draft, fileSize: v })}
              placeholder="18.4 MB"
              maxLength={40}
              mono
            />
            <InputField
              label={isBn ? 'প্রকাশের তারিখ' : 'Release Date'}
              value={draft.releaseDate}
              onChange={(v) => setDraft({ ...draft, releaseDate: v })}
              placeholder="2026-12-26"
              maxLength={40}
              mono
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label={isBn ? 'ন্যূনতম Android ভার্সন' : 'Minimum Android Version'}
              value={draft.minAndroid}
              onChange={(v) => setDraft({ ...draft, minAndroid: v })}
              placeholder="Android 7.0+ (API 24)"
              maxLength={60}
            />
            <InputField
              label="SHA-256 Checksum (optional)"
              value={draft.sha256}
              onChange={(v) => setDraft({ ...draft, sha256: v })}
              placeholder="Optional verification hash"
              maxLength={128}
              mono
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TextAreaField
              label={isBn ? 'রিলিজ নোটস (বাংলা)' : 'Release Notes (Bangla)'}
              value={draft.releaseNotesBn}
              onChange={(v) => setDraft({ ...draft, releaseNotesBn: v })}
              rows={5}
              maxLength={2500}
            />
            <TextAreaField
              label={isBn ? 'রিলিজ নোটস (English)' : 'Release Notes (English)'}
              value={draft.releaseNotesEn}
              onChange={(v) => setDraft({ ...draft, releaseNotesEn: v })}
              rows={5}
              maxLength={2500}
            />
          </div>

          <button
            type="button"
            onClick={handleSaveConfig}
            disabled={savingConfig}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {savingConfig ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{isBn ? 'রিলিজ তথ্য সংরক্ষণ করুন' : 'Save Release Settings'}</span>
          </button>
        </div>
      )}

      {/* TAB 2: App Content */}
      {tab === 'content' && (
        <div className="rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
            {isBn ? 'অ্যাপের নাম, ট্যাগলাইন ও বিবরণ' : 'App Name, Tagline & Description'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="App Name (বাংলা)"
              value={draft.appNameBn}
              onChange={(v) => setDraft({ ...draft, appNameBn: v })}
              maxLength={80}
            />
            <InputField
              label="App Name (English)"
              value={draft.appNameEn}
              onChange={(v) => setDraft({ ...draft, appNameEn: v })}
              maxLength={80}
            />
            <InputField
              label="Hero Tagline (বাংলা)"
              value={draft.taglineBn}
              onChange={(v) => setDraft({ ...draft, taglineBn: v })}
              maxLength={180}
            />
            <InputField
              label="Hero Tagline (English)"
              value={draft.taglineEn}
              onChange={(v) => setDraft({ ...draft, taglineEn: v })}
              maxLength={180}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TextAreaField
              label="Short Description (বাংলা)"
              value={draft.shortDescBn}
              onChange={(v) => setDraft({ ...draft, shortDescBn: v })}
              rows={3}
              maxLength={450}
            />
            <TextAreaField
              label="Short Description (English)"
              value={draft.shortDescEn}
              onChange={(v) => setDraft({ ...draft, shortDescEn: v })}
              rows={3}
              maxLength={450}
            />
            <TextAreaField
              label="Full About Description (বাংলা)"
              value={draft.fullDescBn}
              onChange={(v) => setDraft({ ...draft, fullDescBn: v })}
              rows={6}
              maxLength={2500}
            />
            <TextAreaField
              label="Full About Description (English)"
              value={draft.fullDescEn}
              onChange={(v) => setDraft({ ...draft, fullDescEn: v })}
              rows={6}
              maxLength={2500}
            />
          </div>

          <button
            type="button"
            onClick={handleSaveConfig}
            disabled={savingConfig}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {savingConfig ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{isBn ? 'বিবরণ সংরক্ষণ করুন' : 'Save App Content'}</span>
          </button>
        </div>
      )}

      {/* TAB 3: Screenshots */}
      {tab === 'screenshots' && (
        <div className="space-y-6">
          {!hasCustomScreenshots && (
            <div className="rounded-2xl border border-[#CEDFD5] dark:border-[#244032] bg-[#F5F9F6] dark:bg-[#0F1C15] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#354E40] dark:text-[#A9C4B6]">
                {isBn
                  ? 'বর্তমানে বিল্ট-ইন প্রিভিউ স্ক্রিনগুলো দেখাচ্ছে। ডাটাবেসে এডিট করার জন্য এগুলো সেভ করে নিন।'
                  : 'Built-in preview screens are currently shown. Save them to Firestore to customize or replace them.'}
              </p>
              <button
                type="button"
                onClick={handleSeedDefaultScreenshots}
                disabled={savingSs}
                className="px-4 py-2 rounded-xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#042319] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isBn ? 'ডিফল্ট স্ক্রিন যুক্ত করুন' : 'Save Defaults to DB'}
              </button>
            </div>
          )}

          <div className="rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {ssEditingId
                ? isBn
                  ? 'স্ক্রিনশট সম্পাদনা'
                  : 'Edit Screenshot'
                : isBn
                  ? 'নতুন স্ক্রিনশট যোগ করুন'
                  : 'Add New Screenshot'}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Title (বাংলা)"
                    value={ssTitleBn}
                    onChange={setSsTitleBn}
                    maxLength={100}
                  />
                  <InputField
                    label="Title (English)"
                    value={ssTitleEn}
                    onChange={setSsTitleEn}
                    maxLength={100}
                  />
                  <InputField
                    label="Caption (বাংলা)"
                    value={ssCaptionBn}
                    onChange={setSsCaptionBn}
                    maxLength={240}
                  />
                  <InputField
                    label="Caption (English)"
                    value={ssCaptionEn}
                    onChange={setSsCaptionEn}
                    maxLength={240}
                  />
                </div>
                <InputField
                  label={
                    isBn
                      ? 'কাস্টম স্ক্রিনশট ইমেজ URL (https://, খালি রাখলে প্রিভিউ দেখাবে)'
                      : 'Custom Screenshot Image URL (https://, leave blank for built-in preview)'
                  }
                  value={ssImageUrl}
                  onChange={setSsImageUrl}
                  placeholder="https://example.com/screen1.png"
                  maxLength={500}
                  mono
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#334E3F] dark:text-[#A9C4B6]">
                      Preview Style
                    </span>
                    <select
                      value={ssPreset}
                      onChange={(e) => setSsPreset(e.target.value as ScreenshotPreset)}
                      className="w-full rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3.5 py-2.5 text-sm text-[#102018] dark:text-[#EAF3ED]"
                    >
                      <option value="home">Home Dashboard</option>
                      <option value="services">Local Services</option>
                      <option value="emergency">Emergency & Blood</option>
                      <option value="market">Notices & Market</option>
                      <option value="custom">Custom Image URL Only</option>
                    </select>
                  </label>
                  <InputField
                    label="Display Order (0–100)"
                    type="number"
                    value={String(ssOrder)}
                    onChange={(v) => setSsOrder(Math.max(0, Math.min(100, Number(v) || 0)))}
                    mono
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleSaveScreenshot}
                    disabled={savingSs}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] text-white dark:text-[#042319] text-sm font-bold cursor-pointer"
                  >
                    {savingSs ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    <span>{ssEditingId ? 'Update Screenshot' : 'Save Screenshot'}</span>
                  </button>
                  {ssEditingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setSsEditingId(null);
                        setSsTitleBn('');
                        setSsTitleEn('');
                        setSsCaptionBn('');
                        setSsCaptionEn('');
                        setSsImageUrl('');
                        setSsPreset('home');
                        setSsOrder(screenshots.length);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-[#CEDFD5] dark:border-[#244032] text-sm font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <PhonePreview
                  compact
                  lang={lang}
                  item={{
                    id: 'live-preview',
                    titleBn: ssTitleBn || 'প্রিভিউ',
                    titleEn: ssTitleEn || 'Preview',
                    captionBn: ssCaptionBn,
                    captionEn: ssCaptionEn,
                    imageUrl: isValidHttpsUrl(ssImageUrl) ? ssImageUrl : '',
                    presetKey: ssPreset,
                    order: ssOrder,
                  }}
                />
              </div>
            </div>
          </div>

          {hasCustomScreenshots && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {screenshots.map((shot) => (
                <div
                  key={shot.id}
                  className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#102018] dark:text-[#ECF5F0] truncate">
                      {shot.order}. {isBn ? shot.titleBn : shot.titleEn}
                    </p>
                    <p className="text-xs text-[#557061] dark:text-[#96B2A3] truncate">
                      {shot.imageUrl ? 'Custom HTTPS image' : `Preset: ${shot.presetKey}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSsEditingId(shot.id);
                        setSsTitleBn(shot.titleBn);
                        setSsTitleEn(shot.titleEn);
                        setSsCaptionBn(shot.captionBn);
                        setSsCaptionEn(shot.captionEn);
                        setSsImageUrl(shot.imageUrl);
                        setSsPreset(shot.presetKey);
                        setSsOrder(shot.order);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[#CEDFD5] dark:border-[#244032] text-xs font-semibold cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await removeScreenshot(shot.id);
                        await onDataChanged();
                        showToast('success', 'Screenshot removed.');
                      }}
                      className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      aria-label="Delete screenshot"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Announcements */}
      {tab === 'announcements' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {annEditingId ? 'Edit Announcement' : 'Publish Announcement'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Title (বাংলা)"
                value={annTitleBn}
                onChange={setAnnTitleBn}
                maxLength={140}
              />
              <InputField
                label="Title (English)"
                value={annTitleEn}
                onChange={setAnnTitleEn}
                maxLength={140}
              />
              <TextAreaField
                label="Details (বাংলা)"
                value={annBodyBn}
                onChange={setAnnBodyBn}
                rows={3}
                maxLength={600}
              />
              <TextAreaField
                label="Details (English)"
                value={annBodyEn}
                onChange={setAnnBodyEn}
                rows={3}
                maxLength={600}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-sm font-medium">
                <span>Type:</span>
                <select
                  value={annSeverity}
                  onChange={(e) => setAnnSeverity(e.target.value as AnnouncementSeverity)}
                  className="rounded-lg border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3 py-1.5 text-sm"
                >
                  <option value="info">Info</option>
                  <option value="update">Update</option>
                  <option value="urgent">Urgent</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={annActive}
                  onChange={(e) => setAnnActive(e.target.checked)}
                  className="w-4 h-4 accent-[#065F46]"
                />
                <span>Show live on homepage</span>
              </label>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSaveAnnouncement}
                disabled={savingAnn}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#042319] text-sm font-bold cursor-pointer"
              >
                {savingAnn ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>{annEditingId ? 'Update' : 'Publish'}</span>
              </button>
              {annEditingId && (
                <button
                  type="button"
                  onClick={() => {
                    setAnnEditingId(null);
                    setAnnTitleBn('');
                    setAnnTitleEn('');
                    setAnnBodyBn('');
                    setAnnBodyEn('');
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[#CEDFD5] dark:border-[#244032] text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {allAnnouncements.map((ann) => (
              <div
                key={ann.id}
                className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-medium text-[#557061] dark:text-[#96B2A3]">
                    {ann.severity.toUpperCase()} · {ann.isActive ? 'Active' : 'Hidden'}
                  </p>
                  <p className="text-sm font-bold text-[#102018] dark:text-[#ECF5F0]">
                    {isBn ? ann.titleBn : ann.titleEn}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setAnnEditingId(ann.id);
                      setAnnTitleBn(ann.titleBn);
                      setAnnTitleEn(ann.titleEn);
                      setAnnBodyBn(ann.bodyBn);
                      setAnnBodyEn(ann.bodyEn);
                      setAnnSeverity(ann.severity);
                      setAnnActive(ann.isActive);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[#CEDFD5] dark:border-[#244032] text-xs font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await removeAnnouncement(ann.id);
                      await Promise.all([loadAdminLists(), onDataChanged()]);
                      showToast('success', 'Announcement deleted.');
                    }}
                    className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                    aria-label="Delete announcement"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {!loadingAdminData && allAnnouncements.length === 0 && (
              <p className="text-sm text-[#557061] dark:text-[#96B2A3] text-center py-6">
                No announcements published yet.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: Contact Info & Visitor Inbox */}
      {tab === 'contact' && (
        <div className="space-y-8">
          <div className="rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? 'যোগাযোগের তথ্য সম্পাদনা' : 'Manage Contact Information'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Support Email"
                value={draft.contactEmail}
                onChange={(v) => setDraft({ ...draft, contactEmail: v })}
                placeholder="contact@example.com"
                maxLength={120}
              />
              <InputField
                label="Support Phone"
                value={draft.contactPhone}
                onChange={(v) => setDraft({ ...draft, contactPhone: v })}
                placeholder="+880 1XXX-XXXXXX"
                maxLength={40}
                mono
              />
              <InputField
                label="Address (বাংলা)"
                value={draft.contactAddressBn}
                onChange={(v) => setDraft({ ...draft, contactAddressBn: v })}
                maxLength={240}
              />
              <InputField
                label="Address (English)"
                value={draft.contactAddressEn}
                onChange={(v) => setDraft({ ...draft, contactAddressEn: v })}
                maxLength={240}
              />
              <InputField
                label="Support Hours (বাংলা)"
                value={draft.supportHoursBn}
                onChange={(v) => setDraft({ ...draft, supportHoursBn: v })}
                maxLength={120}
              />
              <InputField
                label="Support Hours (English)"
                value={draft.supportHoursEn}
                onChange={(v) => setDraft({ ...draft, supportHoursEn: v })}
                maxLength={120}
              />
            </div>
            <InputField
              label="Facebook Page URL (https://)"
              value={draft.facebookUrl}
              onChange={(v) => setDraft({ ...draft, facebookUrl: v })}
              placeholder="https://facebook.com/yourpage"
              maxLength={300}
              mono
            />
            <button
              type="button"
              onClick={handleSaveConfig}
              disabled={savingConfig}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#042319] text-sm font-bold cursor-pointer"
            >
              {savingConfig ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{isBn ? 'যোগাযোগ তথ্য সংরক্ষণ করুন' : 'Save Contact Info'}</span>
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
              {isBn ? 'প্রাপ্ত বার্তাসমূহ' : 'Visitor Inbox'}
            </h2>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#102018] dark:text-[#ECF5F0]">
                      {msg.subject}
                    </p>
                    <p className="text-xs text-[#557061] dark:text-[#96B2A3]">
                      {msg.senderName} · {msg.senderContact} · {msg.status === 'new' ? 'Unread' : 'Read'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {msg.status === 'new' && (
                      <button
                        type="button"
                        onClick={async () => {
                          await markMessageStatus(msg.id, 'read');
                          await loadAdminLists();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#CEDFD5] dark:border-[#244032] text-xs font-semibold cursor-pointer"
                      >
                        <MailOpen className="w-3.5 h-3.5" />
                        <span>Mark read</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        await removeContactMessage(msg.id);
                        await loadAdminLists();
                      }}
                      className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      aria-label="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#395344] dark:text-[#A9C4B6] leading-relaxed whitespace-pre-wrap">
                  {msg.message}
                </p>
              </div>
            ))}
            {!loadingAdminData && messages.length === 0 && (
              <p className="text-sm text-[#557061] dark:text-[#96B2A3] text-center py-6">
                No contact messages yet.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: Deployment Guide & Blogger XML Export */}
      {tab === 'deploy' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#065F46]/30 dark:border-[#10B981]/30 bg-[#F4F9F6] dark:bg-[#0D1E16] p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#042319] flex items-center justify-center shrink-0">
                <FileCode2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
                  {isBn
                    ? 'Blogger (Blogspot) XML থিম এক্সপোর্ট'
                    : 'Export Blogger (Blogspot) XML Theme'}
                </h2>
                <p className="text-sm text-[#3F594A] dark:text-[#A9C4B6] leading-relaxed">
                  {isBn
                    ? 'আপনার বর্তমান APK লিংক, ভার্সন, রিলিজ নোটস ও যোগাযোগের তথ্যসহ একটি সম্পূর্ণ Blogger-উপযোগী XML থিম ডাউনলোড বা কপি করুন। এটি সরাসরি Blogger.com-এ কোনো পেইড ডোমেইন ছাড়াই চলবে এবং অনলাইনে থাকলে আপনার Firestore আপডেট অটোমেটিক সিঙ্ক করবে।'
                    : 'Download or copy a valid Blogger XML theme pre-filled with your current APK link, version, release notes, and contact details. Runs free on Blogspot and automatically syncs live updates from Firestore.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  const xml = generateBloggerXml(draft, screenshots);
                  const blob = new Blob([xml], { type: 'application/xml;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = 'amader-khagaria-blogger.xml';
                  document.body.appendChild(link);
                  link.click();
                  link.remove();
                  URL.revokeObjectURL(url);
                  showToast(
                    'success',
                    isBn
                      ? 'amader-khagaria-blogger.xml ডাউনলোড হয়েছে!'
                      : 'Downloaded amader-khagaria-blogger.xml!',
                  );
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#065F46] hover:bg-[#064E3B] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#042319] text-sm font-bold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {isBn
                    ? 'Blogger XML ডাউনলোড করুন'
                    : 'Download Blogger XML'}
                </span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  const xml = generateBloggerXml(draft, screenshots);
                  try {
                    await navigator.clipboard.writeText(xml);
                    setCopiedXml(true);
                    setTimeout(() => setCopiedXml(false), 2500);
                    showToast(
                      'success',
                      isBn ? 'Blogger XML কোড কপি হয়েছে!' : 'Blogger XML copied to clipboard!',
                    );
                  } catch {
                    showToast(
                      'error',
                      isBn
                        ? 'কপি করা যায়নি। ডাউনলোড বাটন ব্যবহার করুন।'
                        : 'Could not copy automatically. Use the Download button instead.',
                    );
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-white dark:bg-[#101D16] hover:bg-[#F2F7F4] dark:hover:bg-[#15281E] text-[#13291D] dark:text-[#E1EFE7] text-sm font-semibold transition-colors cursor-pointer"
              >
                {copiedXml ? <Check className="w-4 h-4 text-[#065F46] dark:text-[#34D399]" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copiedXml
                    ? isBn
                      ? 'কপি হয়েছে'
                      : 'Copied'
                    : isBn
                      ? 'XML কোড কপি করুন'
                      : 'Copy XML Code'}
                </span>
              </button>
            </div>

            <div className="rounded-2xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-5 space-y-2.5 text-sm">
              <p className="font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
                {isBn
                  ? 'Blogger-এ বসানোর সহজ নিয়ম:'
                  : 'How to install on Blogger:'}
              </p>
              <ol className="list-decimal pl-5 space-y-1.5 text-[#3F594A] dark:text-[#A9C4B6] leading-relaxed">
                <li>
                  {isBn
                    ? 'blogger.com-এ গিয়ে আপনার ব্লগ নির্বাচন করুন (বা নতুন ফ্রি Blogspot তৈরি করুন)।'
                    : 'Open blogger.com and select your blog (or create a free Blogspot blog).'}
                </li>
                <li>
                  {isBn
                    ? 'বাম মেনু থেকে Theme-এ যান এবং Customize-এর পাশের তীর চিহ্নে ক্লিক করে Restore → Upload নির্বাচন করুন।'
                    : 'Go to Theme → click the arrow next to Customize → Restore → Upload and select amader-khagaria-blogger.xml.'}
                </li>
                <li>
                  {isBn
                    ? 'অথবা Edit HTML খুলে সব পুরোনো কোড মুছে কপি করা XML পেস্ট করে Save চাপুন।'
                    : 'Alternatively, click Edit HTML, replace all existing code with the copied XML, and press Save.'}
                </li>
                <li>
                  {isBn
                    ? 'APK লিংক বা ভার্সন আপডেট করতে এখানে Admin Dashboard-এ সেভ করুন (অটো সিঙ্ক হবে) অথবা Blogger Edit HTML-এ AK_CONFIG অংশটি এডিট করুন।'
                    : 'To update the APK link later, save it here in the Admin Dashboard (live sync) or edit AK_CONFIG directly in Blogger Edit HTML.'}
                </li>
              </ol>
            </div>
          </div>

          <div className="rounded-3xl border border-[#DCE8E0] dark:border-[#1E352A] bg-white dark:bg-[#0F1B15] p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#0A1F14] dark:text-[#F0F7F3]">
                Free Hosting &amp; Separate APK Storage Guide
              </h2>
              <p className="text-sm text-[#4F6B5C] dark:text-[#96B2A3]">
                Recommended setup requiring zero paid domain or paid hosting fees.
              </p>
            </div>
            <div className="space-y-4">
              {DEPLOYMENT_NOTES.map((note) => (
                <div
                  key={note.title}
                  className="rounded-2xl border border-[#E2ECE6] dark:border-[#1C3227] bg-[#F7FAF8] dark:bg-[#0C1711] p-5 space-y-1.5"
                >
                  <h3 className="text-base font-bold text-[#064E3B] dark:text-[#6EE7B7]">
                    {note.title}
                  </h3>
                  <p className="text-sm text-[#3F594A] dark:text-[#A9C4B6] leading-relaxed">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  maxLength,
  type = 'text',
  mono = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  type?: 'text' | 'number';
  mono?: boolean;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold text-[#334E3F] dark:text-[#A9C4B6]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3.5 py-2.5 text-sm text-[#102018] dark:text-[#EAF3ED] placeholder:text-[#7D9788] focus:outline-none focus:ring-2 focus:ring-[#065F46] ${
          mono ? 'font-mono-tabular' : ''
        }`}
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 4,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  maxLength?: number;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold text-[#334E3F] dark:text-[#A9C4B6]">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        className="w-full rounded-xl border border-[#CEDFD5] dark:border-[#244032] bg-[#FBFDFC] dark:bg-[#0B140F] px-3.5 py-2.5 text-sm text-[#102018] dark:text-[#EAF3ED] focus:outline-none focus:ring-2 focus:ring-[#065F46]"
      />
    </label>
  );
}
