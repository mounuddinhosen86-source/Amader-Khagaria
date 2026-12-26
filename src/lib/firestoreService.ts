import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import {
  type AdminUserItem,
  type AnnouncementItem,
  type AnnouncementSeverity,
  type AppConfig,
  type ContactMessageItem,
  DEFAULT_APP_CONFIG,
  isValidHttpsUrl,
  sanitizeField,
  type ScreenshotItem,
  type ScreenshotPreset,
} from '../types/app';

const CONFIG_PATH = 'settings/appConfig';
const STATS_PATH = 'stats/downloads';
const SCREENSHOTS_COL = 'screenshots';
const ANNOUNCEMENTS_COL = 'announcements';
const MESSAGES_COL = 'contactMessages';
const ADMINS_COL = 'admins';

export async function fetchAppConfig(): Promise<{ config: AppConfig; exists: boolean }> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'appConfig'));
    if (!snap.exists()) {
      return { config: DEFAULT_APP_CONFIG, exists: false };
    }
    const data = snap.data() as Partial<AppConfig>;
    return {
      config: { ...DEFAULT_APP_CONFIG, ...data },
      exists: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, CONFIG_PATH);
  }
}

export async function saveAppConfig(input: AppConfig): Promise<void> {
  const apkUrl = sanitizeField(input.apkUrl, 500);
  const facebookUrl = sanitizeField(input.facebookUrl, 300);

  if (!isValidHttpsUrl(apkUrl)) {
    throw new Error('APK download URL must be empty or start with https://');
  }
  if (!isValidHttpsUrl(facebookUrl)) {
    throw new Error('Facebook URL must be empty or start with https://');
  }

  const versionCodeNum = Math.max(1, Math.min(1000000, Math.floor(Number(input.versionCode) || 1)));

  const payload = {
    appNameBn: sanitizeField(input.appNameBn, 80) || DEFAULT_APP_CONFIG.appNameBn,
    appNameEn: sanitizeField(input.appNameEn, 80) || DEFAULT_APP_CONFIG.appNameEn,
    taglineBn: sanitizeField(input.taglineBn, 180) || DEFAULT_APP_CONFIG.taglineBn,
    taglineEn: sanitizeField(input.taglineEn, 180) || DEFAULT_APP_CONFIG.taglineEn,
    shortDescBn: sanitizeField(input.shortDescBn, 450) || DEFAULT_APP_CONFIG.shortDescBn,
    shortDescEn: sanitizeField(input.shortDescEn, 450) || DEFAULT_APP_CONFIG.shortDescEn,
    fullDescBn: sanitizeField(input.fullDescBn, 2500) || DEFAULT_APP_CONFIG.fullDescBn,
    fullDescEn: sanitizeField(input.fullDescEn, 2500) || DEFAULT_APP_CONFIG.fullDescEn,
    apkUrl,
    versionName: sanitizeField(input.versionName, 40) || '1.0.0',
    versionCode: versionCodeNum,
    fileSize: sanitizeField(input.fileSize, 40),
    releaseDate: sanitizeField(input.releaseDate, 40),
    minAndroid: sanitizeField(input.minAndroid, 60),
    sha256: sanitizeField(input.sha256, 128),
    releaseNotesBn: sanitizeField(input.releaseNotesBn, 2500),
    releaseNotesEn: sanitizeField(input.releaseNotesEn, 2500),
    contactEmail: sanitizeField(input.contactEmail, 120),
    contactPhone: sanitizeField(input.contactPhone, 40),
    contactAddressBn: sanitizeField(input.contactAddressBn, 240),
    contactAddressEn: sanitizeField(input.contactAddressEn, 240),
    facebookUrl,
    supportHoursBn: sanitizeField(input.supportHoursBn, 120),
    supportHoursEn: sanitizeField(input.supportHoursEn, 120),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'settings', 'appConfig'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, CONFIG_PATH);
  }
}

export async function fetchDownloadCount(): Promise<number | null> {
  try {
    const snap = await getDoc(doc(db, 'stats', 'downloads'));
    if (!snap.exists()) return null;
    const count = snap.data()?.totalDownloads;
    return typeof count === 'number' && Number.isFinite(count) ? count : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, STATS_PATH);
  }
}

export async function recordRealDownload(): Promise<number> {
  const ref = doc(db, 'stats', 'downloads');
  try {
    const nextCount = await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        tx.set(ref, {
          totalDownloads: 1,
          lastDownloadAt: serverTimestamp(),
        });
        return 1;
      }
      const current = typeof snap.data()?.totalDownloads === 'number' ? snap.data().totalDownloads : 0;
      const updated = current + 1;
      tx.update(ref, {
        totalDownloads: updated,
        lastDownloadAt: serverTimestamp(),
      });
      return updated;
    });
    return nextCount;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, STATS_PATH);
  }
}

export async function fetchScreenshots(): Promise<ScreenshotItem[]> {
  try {
    const q = query(
      collection(db, SCREENSHOTS_COL),
      where('order', '>=', 0),
      orderBy('order', 'asc'),
      limit(20),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ScreenshotItem, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, SCREENSHOTS_COL);
  }
}

export async function upsertScreenshot(
  id: string,
  input: {
    titleBn: string;
    titleEn: string;
    captionBn: string;
    captionEn: string;
    imageUrl: string;
    presetKey: ScreenshotPreset;
    order: number;
  },
  isNew: boolean,
): Promise<void> {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128) || `ss-${Date.now()}`;
  const imageUrl = sanitizeField(input.imageUrl, 500);
  if (!isValidHttpsUrl(imageUrl)) {
    throw new Error('Screenshot URL must be empty or start with https://');
  }
  const order = Math.max(0, Math.min(100, Math.floor(Number(input.order) || 0)));
  const ref = doc(db, SCREENSHOTS_COL, safeId);

  try {
    if (isNew) {
      await setDoc(ref, {
        titleBn: sanitizeField(input.titleBn, 100),
        titleEn: sanitizeField(input.titleEn, 100),
        captionBn: sanitizeField(input.captionBn, 240),
        captionEn: sanitizeField(input.captionEn, 240),
        imageUrl,
        presetKey: input.presetKey,
        order,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        titleBn: sanitizeField(input.titleBn, 100),
        titleEn: sanitizeField(input.titleEn, 100),
        captionBn: sanitizeField(input.captionBn, 240),
        captionEn: sanitizeField(input.captionEn, 240),
        imageUrl,
        presetKey: input.presetKey,
        order,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `${SCREENSHOTS_COL}/${safeId}`);
  }
}

export async function removeScreenshot(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, SCREENSHOTS_COL, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${SCREENSHOTS_COL}/${id}`);
  }
}

export async function fetchActiveAnnouncements(): Promise<AnnouncementItem[]> {
  try {
    const q = query(
      collection(db, ANNOUNCEMENTS_COL),
      where('isActive', '==', true),
      limit(10),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AnnouncementItem, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ANNOUNCEMENTS_COL);
  }
}

export async function fetchAllAnnouncements(): Promise<AnnouncementItem[]> {
  try {
    const q = query(collection(db, ANNOUNCEMENTS_COL), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AnnouncementItem, 'id'>),
    }));
    return items.sort((a, b) => {
      const ta = a.updatedAt?.toMillis?.() ?? 0;
      const tb = b.updatedAt?.toMillis?.() ?? 0;
      return tb - ta;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ANNOUNCEMENTS_COL);
  }
}

export async function upsertAnnouncement(
  id: string,
  input: {
    titleBn: string;
    titleEn: string;
    bodyBn: string;
    bodyEn: string;
    severity: AnnouncementSeverity;
    isActive: boolean;
  },
  isNew: boolean,
): Promise<void> {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128) || `ann-${Date.now()}`;
  const ref = doc(db, ANNOUNCEMENTS_COL, safeId);
  try {
    if (isNew) {
      await setDoc(ref, {
        titleBn: sanitizeField(input.titleBn, 140),
        titleEn: sanitizeField(input.titleEn, 140),
        bodyBn: sanitizeField(input.bodyBn, 600),
        bodyEn: sanitizeField(input.bodyEn, 600),
        severity: input.severity,
        isActive: input.isActive,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        titleBn: sanitizeField(input.titleBn, 140),
        titleEn: sanitizeField(input.titleEn, 140),
        bodyBn: sanitizeField(input.bodyBn, 600),
        bodyEn: sanitizeField(input.bodyEn, 600),
        severity: input.severity,
        isActive: input.isActive,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `${ANNOUNCEMENTS_COL}/${safeId}`);
  }
}

export async function removeAnnouncement(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, ANNOUNCEMENTS_COL, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${ANNOUNCEMENTS_COL}/${id}`);
  }
}

export async function submitContactMessage(input: {
  senderName: string;
  senderContact: string;
  subject: string;
  message: string;
}): Promise<void> {
  const safeId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const ref = doc(db, MESSAGES_COL, safeId);
  try {
    await setDoc(ref, {
      senderName: sanitizeField(input.senderName, 100),
      senderContact: sanitizeField(input.senderContact, 120),
      subject: sanitizeField(input.subject, 160),
      message: sanitizeField(input.message, 1500),
      status: 'new',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${MESSAGES_COL}/${safeId}`);
  }
}

export async function fetchContactMessages(): Promise<ContactMessageItem[]> {
  try {
    const q = query(collection(db, MESSAGES_COL), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContactMessageItem, 'id'>),
    }));
    return items.sort((a, b) => {
      const ta = a.createdAt?.toMillis?.() ?? 0;
      const tb = b.createdAt?.toMillis?.() ?? 0;
      return tb - ta;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, MESSAGES_COL);
  }
}

export async function markMessageStatus(id: string, status: 'new' | 'read'): Promise<void> {
  try {
    await updateDoc(doc(db, MESSAGES_COL, id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${MESSAGES_COL}/${id}`);
  }
}

export async function removeContactMessage(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, MESSAGES_COL, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${MESSAGES_COL}/${id}`);
  }
}

export async function checkIsAdmin(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email === 'rifattechpoint@gmail.com') return true;
  try {
    const snap = await getDoc(doc(db, ADMINS_COL, uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchAdmins(): Promise<AdminUserItem[]> {
  try {
    const q = query(collection(db, ADMINS_COL), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      uid: d.id,
      ...(d.data() as Omit<AdminUserItem, 'uid'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ADMINS_COL);
  }
}
