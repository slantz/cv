# CV Project

This is a Next.js project for creating and displaying a CV/resume.

## Project Setup

This project uses [Bun](https://bun.sh/) as the JavaScript runtime and package manager.

### Prerequisites

- [Bun](https://bun.sh/) (latest version)

### Installation

```bash
# Install dependencies
bun install
```

### Development

```bash
# Start the development server
bun dev
```

### Building for Production

```bash
# Build the project
bun build

# Start the production server
bun start
```

## Migration from pnpm to Bun

This project was migrated from pnpm to Bun. The following changes were made:

1. Removed `pnpm-lock.yaml` file
2. Updated scripts in `package.json` to use Bun:
   - `"dev": "bun --bun run next dev"`
   - `"build": "bun --bun run next build"`
   - `"start": "bun --bun run next start"`
   - `"lint": "bun --bun run next lint"`
3. Added `bun.lockb` to `.gitignore` (was already present)

### Completing the Migration

To complete the migration, run:

```bash
# Install dependencies with Bun
bun install
```

This will generate the `bun.lockb` file and install all dependencies using Bun.

## Technologies Used

- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Firebase](https://firebase.google.com/)

## Use HTTPS for local development

When having a production build locally the session cookie for admin will be set as secure since
```typescript
secure: process.env.NODE_ENV === "production" && 
  (request.headers.get("x-forwarded-proto") === "https" || 
  request.url.startsWith("https://"))
```

so to not have an infinite loop issue locally when going to admin pages logged in as admin, the following should be set up:
1. `brew install mkcert`
2. `mkcert localhost 127.0.0.1 ::1` # or add other local IPs that are used as well, this will generate 2 *.pem files that are already in .gitignore

or another option to avoid the infinite loop for testing only locally would be to set secure: false and login on production build will be working finally over http.

## Firebase APP Hosting

This CV uses the Firebase App Hosting, for this to function several things needs to be done:
- `firebase init apphosting` which will create 3 files: `apphosting.yaml`, `.firebaserc`, `firebase.json`.
- `apphosting.yaml` defines the resources utilized and environment variables names stored in Cloud Secret Manager.
- then each for each environment variable firebase app hosting backend should get access to the cloud manager secret variable, like
`firebase apphosting:secrets:grantaccess --backend <BACKEND_NAME> --project <PROJECT_NAME> --location <PROJECT_LOCATION> ALLOWED_GITHUB_ID`.

## Public CV content

The homepage reads the Firestore collection `cv-data-v2` on the server. It uses
five documents, with no writes or migration on startup.

- `about` contains the hero, social links, contact details, languages, achievements
  and technical skills. Separate paragraphs in `description` with blank lines.
  The first paragraph also serves as the social preview. Each skill has a name
  in `key`, a hands-on experience `level` (1–5) that sets its color and dots,
  an `order` and a `details` array with one technology or concept per string.
  The templates `{{devExperienceYears}}` and `{{manageExperienceYears}}` advance
  each calendar year from 2013 and 2019.
- `professional-experience`, `independent-projects`, `education` and `publications`
  have `meta` (title, subtitle, order) and a `data` array. Use numeric `order`
  on each entry, with zero allowed. Roles include the company, title, description,
  dates, optional highlights (text with an optional label), links and `keyProjects`
  pills. Store dates as YYYY-MM-DD and omit the end date for a current role.

All content in these documents is public, including collapsed panels. Keep
the protected PDF in Cloud Storage. The original `cv-data` collection is
independent of this layout. A local production build reads the same data but
does not publish the site.
