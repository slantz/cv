# Security audit — 2026-12-16

## Scope and method

Reviewed this Next.js repository and the public deployment at `https://kblnsk.me/`.
Live checks were limited to anonymous, read-only requests plus one incorrect CV
password. No brute forcing, contact submissions, database writes, or admin logins
were performed. The successful CV download was tested only against a local build;
its PDF bytes and password were not displayed or retained.

The site uses **Cloud Firestore**, not Firebase Realtime Database. Firestore is
queried by the server-side Firebase Admin SDK; the public page renders CV data
from its `cv-data` collection. Firebase Auth provides GitHub admin sign-in and
Cloud Storage holds the protected PDF.

## Findings and disposition

| Severity | Finding and evidence | Disposition |
| --- | --- | --- |
| High | The repository pinned `next@15.5.9`. `npm audit --omit=dev` reported 33 production dependency findings, including Next.js security advisories. The live framework version could not be verified from response headers. | Updated local locks to `next@15.5.31`, `firebase-admin@14.7.0`, and `firebase@13.5.1`. Deploy the changes to protect the live site. |
| High | `next.config.mjs` placed `FIREBASE_SERVICE_ACCOUNT_KEY` in Next.js `env`. [Next.js says values in this configuration are bundled for client use](https://nextjs.org/docs/pages/api-reference/config/next-config-js/env). Exact-key scans of the current live JavaScript and the new local build found no match, so exposure was **not confirmed**. | Removed the entire `env` block. Prefer App Hosting's workload identity over a long-lived service-account key. Rotate the key if a prior build or another channel exposed it. |
| Medium | The deployed CV endpoint accepts a base64-encoded password in a GET query string. Base64 is reversible, and URLs can enter request logs and tracing. The same password is reusable; it is not one-time. There is no attempt rate limit. | Local code now sends the password in a POST body and returns the PDF in that response. It removes the redundant password-check route and uses constant-time hash comparison. Configure upstream rate limiting and rotate the CV password after deployment. |
| Medium | Google Analytics loaded before the consent banner was accepted. Firebase Analytics also initialized on every page load. | Local code gates Google Analytics on explicit consent and removes the unused Firebase Analytics initialization. |
| Medium | The admin GitHub ID check could authorize any Firebase user if both `ALLOWED_GITHUB_ID` and the user's GitHub UID were missing, because `undefined === undefined`. | Local code requires both values to be nonempty and uses the same admin check for `/api/auth/me`. |
| Medium | The browser's Firebase login could remain valid after the five-day server session cookie expired. The admin page then redirected to login, while login redirected straight back based only on browser state. | Local code restores and verifies the server session before treating the user as an admin or redirecting back. Failed restoration stays on login with an error. |
| Medium | The contact endpoint accepted arbitrary JSON types and unbounded field lengths, allowing avoidable Firestore writes and storage costs. | Local code validates string fields and caps request and field sizes. Upstream rate limiting or anti-spam protection remains necessary. |
| Low | The public responses lacked common browser security headers. | Added `nosniff`, frame denial, referrer policy, permissions policy, and HSTS locally. A restrictive Content Security Policy still needs a separate compatibility pass. |
| Low | `public/john-doe-cv.pdf` was downloadable without a password, although it was only a 120-byte placeholder. | Removed the unused placeholder from the local tree. It remains at the live URL until deployment. |

## Live access-control results

- Anonymous `/api/admin/contact-messages` and `/api/cv/get-cv-file` requests
  returned **401**.
- An anonymous Firestore read of `contact-messages` returned **403**.
- Anonymous metadata and media requests for the configured Cloud Storage CV
  object returned **403**.
- The live homepage HTML contained an iCloud address and no Gmail address.
  The 15 JavaScript chunks listed by that page contained neither a Gmail
  address nor the configured service-account key.
- The homepage response had `Cache-Control: no-store` but also
  `x-nextjs-cache: HIT`; the original layout set a 24-hour revalidation period.
  The local change reduces this to five minutes. A database email change can
  therefore still appear briefly late, and an already-open tab
  or browser history may show older content. A Git history search also found
  an old Gmail string in two historical `.cache` commits. This repository's
  history was not rewritten.

These checks do not prove all Firestore and Storage rules safe. The repository
does not contain their deployed rules, and no lower-privilege authenticated
account was available to test. Since the Admin SDK bypasses Firestore rules,
the server must continue to authorize each privileged API request.

## Public data and remaining work

- The site intentionally sends all CV section data to visitors, including
  sections collapsed in the interface. Any fields placed in `cv-data` section
  arrays should be treated as public. Keep private contact details and the
  full PDF in separate protected storage.
- Publish the local fixes, then repeat the response-header, anonymous access,
  analytics-consent, and CV-download checks against production.
- Review the actual deployed Firestore and Storage rules in Firebase Console.
  For this server-rendered design, deny direct client access to private
  collections and the CV object. [Firebase documents the distinction between
  Security Rules and Admin SDK access](https://firebase.google.com/docs/firestore/security/insecure-rules).
- Configure rate limits for the password and contact endpoints. Review old
  request logs for the CV query parameter, then rotate the shared password.
- The final npm audit reports **two** inherited advisories (one high, one
  moderate) from PostCSS pinned inside Next.js 15.5.31. Clearing these via
  npm's automatic fix requires a Next.js 16 migration; test that separately
  with Firebase App Hosting before deployment. The site does not accept
  visitor-supplied CSS, which limits the relevant attack path.

## Local verification

- `bun test`: 28 passing tests, including session restoration cases.
- `tsc --noEmit`: passing.
- `bun run build`: passing with type validation enabled.
- Local protected CV request: **200**, `application/pdf`, `private, no-store`.
- Local browser JavaScript: no configured service-account key or Gmail string.

Deployment status must be verified in Firebase App Hosting after the branch is pushed.
