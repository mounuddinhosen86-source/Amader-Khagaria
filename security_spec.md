# Security Specification: Amader Khagaria APK Download Portal

## 1. Data Invariants

1. **Global Public Config (`settings/appConfig`)**: Readable by everyone; writable ONLY by verified administrators (`isAdmin()`, requiring `request.auth.token.email_verified == true` and either the bootstrapped owner email or presence in `/admins/{uid}`). `apkUrl` and `facebookUrl` must be empty or begin with `https://`.
2. **Real Download Counter (`stats/downloads`)**: Readable by everyone (`get` only, no `list`). Public users may only create the initial doc with `totalDownloads == 1` and `lastDownloadAt == request.time`, or increment `totalDownloads` by **exactly +1** with `lastDownloadAt == request.time`. Arbitrary jumps, decrements, or extra keys are rejected.
3. **Screenshots (`screenshots/{screenshotId}`)**: Publicly readable gallery. Only verified admins can create, update, or delete. `presetKey` is strictly enumerated (`home | services | emergency | market | custom`), `order` is an integer between `0` and `100`, and `imageUrl` is empty or `https://`.
4. **Announcements (`announcements/{announcementId}`)**: Publicly readable. Only verified admins can create, update, or delete. `severity` is strictly enumerated (`info | update | urgent`).
5. **Contact Messages (`contactMessages/{messageId}`)**: Strictly PII-isolated. Public visitors can ONLY `create` a message with `status == 'new'` and `createdAt == request.time`. Reading (`get`, `list`), updating (`status` only), and deleting are restricted strictly to verified administrators.
6. **Administrator Roster (`admins/{uid}`)**: Readable by the user themselves (`request.auth.uid == uid`) or verified admins; listable and writable ONLY by verified admins. Self-promotion by ordinary signed-in users is mathematically impossible.
7. **Temporal Integrity & Strict Keys**: Every document enforces exact `keys().hasAll(...) && keys().hasOnly(...)` on `create`, strict `affectedKeys().hasOnly(...)` on `update`, and `request.time` validation on `createdAt`/`updatedAt`/`lastDownloadAt`.
8. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) validates `isValidId(...)` matching `^[a-zA-Z0-9_-]+$` and `size() <= 128`.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Unauthenticated Config Overwrite** (`settings/appConfig`): Guest attempts to replace `apkUrl` with a malware URL. -> `PERMISSION_DENIED`.
2. **Unverified Admin Email Spoof** (`settings/appConfig`): User with matching admin email string but `email_verified: false` writes config. -> `PERMISSION_DENIED`.
3. **Non-HTTPS / JavaScript APK URL Injection** (`settings/appConfig`): Admin attempts to set `apkUrl: "javascript:alert(1)"` or `http://evil.example/app.apk`. -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Announcement** (`announcements/a1`): Admin sends an extra ghost field `isPinnedOverride: true`. -> `PERMISSION_DENIED`.
5. **Inflated Download Counter Jump** (`stats/downloads`): Visitor tries to update `totalDownloads` from `5` to `99999`. -> `PERMISSION_DENIED`.
6. **Download Counter Decrement / Reset** (`stats/downloads`): Visitor tries to update `totalDownloads` from `5` to `0`. -> `PERMISSION_DENIED`.
7. **Spoofed Contact Message Timestamp** (`contactMessages/m1`): Visitor submits `createdAt` in the past or future instead of `serverTimestamp()`. -> `PERMISSION_DENIED`.
8. **Pre-Marked Read Contact Message** (`contactMessages/m2`): Visitor tries to create a message with `status: "read"`. -> `PERMISSION_DENIED`.
9. **Unauthorized PII Read** (`contactMessages`): Ordinary signed-in non-admin tries to `list` or `get` `contactMessages`. -> `PERMISSION_DENIED`.
10. **Self-Assigned Admin Escalation** (`admins/{selfUid}`): Non-admin user tries to create `/admins/{theirOwnUid}` to become admin. -> `PERMISSION_DENIED`.
11. **Oversized ID Poisoning** (`screenshots/aaaa...150chars`): Client attempts to write a doc with ID > 128 chars or illegal characters. -> `PERMISSION_DENIED`.
12. **Invalid Screenshot Preset & Value Poisoning** (`screenshots/s1`): Admin sends `presetKey: "invalid"` or a 10KB `titleBn`. -> `PERMISSION_DENIED`.
