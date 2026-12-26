/**
 * Security Rules Verification Suite (Payload-First TDD Spec)
 * Documents expected outcomes for the "Dirty Dozen" adversarial payloads
 * against firestore.rules for Amader Khagaria.
 */

export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    name: 'Unauthenticated config overwrite',
    path: 'settings/appConfig',
    operation: 'update',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified admin email spoof',
    path: 'settings/appConfig',
    operation: 'update',
    auth: { uid: 'spoof', email: 'rifattechpoint@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Non-HTTPS / javascript APK URL injection',
    path: 'settings/appConfig',
    operation: 'update',
    payload: { apkUrl: 'javascript:alert(1)' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field injection on announcement',
    path: 'announcements/a1',
    operation: 'create',
    payload: { isPinnedOverride: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Inflated download counter jump',
    path: 'stats/downloads',
    operation: 'update',
    payload: { totalDownloads: 99999 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Download counter decrement',
    path: 'stats/downloads',
    operation: 'update',
    payload: { totalDownloads: 0 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Spoofed contact message timestamp',
    path: 'contactMessages/m1',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Pre-marked read contact message',
    path: 'contactMessages/m2',
    operation: 'create',
    payload: { status: 'read' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Unauthorized PII read on contactMessages',
    path: 'contactMessages',
    operation: 'list',
    auth: { uid: 'visitor-1', email: 'user@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Self-assigned admin escalation',
    path: 'admins/visitor-1',
    operation: 'create',
    auth: { uid: 'visitor-1', email: 'user@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Oversized ID poisoning',
    path: `screenshots/${'a'.repeat(150)}`,
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Invalid screenshot preset & value poisoning',
    path: 'screenshots/s1',
    operation: 'create',
    payload: { presetKey: 'invalid', titleBn: 'x'.repeat(500) },
    expected: 'PERMISSION_DENIED',
  },
] as const;
