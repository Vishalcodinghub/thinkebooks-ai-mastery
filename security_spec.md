# ThinkEbooks Firestore Security Spec

## Data Invariants
1. A `UserProfile` document at `/users/{userId}` can only be read, created, or updated by the verified owning user (`request.auth.uid == userId && request.auth.token.email_verified == true`). Collection listing is denied to prevent PII enumeration.
2. A `WishlistItem` at `/users/{userId}/wishlist/{slug}` can only exist when the parent `/users/{userId}` document exists, `ownerId == request.auth.uid`, and `slug == {slug}` matches `^[a-zA-Z0-9_\-]+$`.
3. `PurchaseRecord` documents at `/users/{userId}/purchases/{purchaseId}` are read-only for the owning user; all client writes (`create`, `update`, `delete`) are strictly denied so purchases cannot be spoofed from the browser.
4. All timestamps (`createdAt`, `updatedAt`) must equal `request.time`. `createdAt` and `ownerId` are immutable on update.
5. Every string field enforces strict `.size()` limits, and `hasAll` / `hasOnly` block shadow fields.

## Dirty Dozen Adversarial Payloads (all must be DENIED)
1. Unauthenticated read of `/users/alice`.
2. Authenticated user `bob` reading `/users/alice` (PII cross-account leak).
3. Any user running a `list` query on `/users` (PII scraping).
4. Unverified user (`email_verified: false`) creating `/users/alice`.
5. Shadow field on profile create: `{ ownerId: "alice", displayName: "Alice", email: "a@b.com", photoURL: "", createdAt: T, updatedAt: T, isAdmin: true }`.
6. Spoofed `ownerId` on profile create: `{ ownerId: "bob", ... }` at `/users/alice`.
7. Client-forged `createdAt` timestamp (not equal to `request.time`).
8. Oversized `displayName` (>100 chars) or `photoURL` (>500 chars).
9. Update attempting to mutate immutable `ownerId` or `createdAt` on `/users/alice`.
10. Orphaned wishlist write `/users/alice/wishlist/mastering-claude-2027` when `/users/alice` does not exist.
11. Poisoned document ID (>128 chars or containing spaces/slashes) on `/users/alice/wishlist/{badId}`.
12. Client attempting to create a fake purchase at `/users/alice/purchases/fake-order`.

## Red Team Audit Summary
- **Identity Spoofing**: Blocked via `ownerId == request.auth.uid` and path wildcard checks on every create/update.
- **Shadow Updates**: Blocked via `keys().hasAll(...) && keys().hasOnly(...)` on create and `diff(existing()).affectedKeys().hasOnly(...)` on update.
- **Email Spoofing**: Blocked via `request.auth.token.email_verified == true`.
- **PII Isolation**: `/users/{userId}` forbids `list` and restricts `get` strictly to `isOwner(userId)`.
- **Purchase Forgery**: `/users/{userId}/purchases/{purchaseId}` sets `allow write: if false;`.
- **Resource Poisoning**: All IDs checked with `isValidId()`, all strings strictly bounded with `.size()`.
