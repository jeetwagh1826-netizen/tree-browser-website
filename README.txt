TREE BROWSER — STATIC HTML WEBSITE

This package is a static website. It does not require a database, backend, Node.js, or a build step.

Files:
- index.html (homepage)
- features.html
- security.html
- customization.html
- download.html
- about.html
- contact.html
- faq.html
- privacy.html
- changelog.html
- assets/ (CSS, JavaScript, fonts, images, icons)
- vercel.json (Vercel configuration)

LOCAL PREVIEW:
You can open index.html directly in a browser. For best results, use VS Code Live Server and open this folder.

VERCEL DEPLOY:
Upload this folder to a Git repository and import it into Vercel, or deploy this folder with Vercel CLI.
No build command is required. Set Output Directory to ./ (or leave default for static deployment).

This is frontend-only. Contact forms or other features that need a server/database will not persist or send data unless connected to a backend service later.


CUSTOMIZATION PAGE UPDATE
The customization page now includes a live web-test preview. Enter a URL or search phrase in the preview address bar and press Go. Some websites block embedding in previews; use Open in new tab for those sites. This is a website-based demo, not a full standalone browser engine.


FIREBASE ADMIN CONNECTION
- Firebase Authentication Email/Password provider must be enabled.
- Admin page: /admin (Vercel rewrite) or /admin.html.
- Admin account UID is restricted to the Firebase UID configured in assets/js/firebase-admin.js.
- Dashboard writes to Firestore collections: announcements, downloads/desktop, changelog.
- firebase-firestore.rules contains the matching rules. Your Firebase console already had the same rules published in the setup conversation; compare before publishing again.
- Do not add public write permissions. Firestore rules are the real security boundary; hiding the admin URL is not security.
- Firebase web config is public by design. Never add a service-account private key to this website.
- The homepage and existing pages/design are retained; this integration adds the admin panel without redesigning the site.


TREE BROWSER CONTROL STUDIO (Firebase)
--------------------------------------
Admin route: /admin (also /admin.html). The admin page is not a secret URL; it is protected by Firebase Authentication and an exact administrator UID check. Firestore security rules remain the actual write-security boundary. The page also sends noindex/nofollow headers.

Google sign-in setup (one-time):
1. Open Firebase Console > Authentication > Sign-in method.
2. Enable Google and save.
3. In Authentication > Settings > Authorized domains, add tree-browser-website.vercel.app (and localhost only if testing locally).
4. Deploy this package. Open /admin and sign in with the existing administrator email/password account.
5. In Control Studio > Overview or Account & security, click Link Google to this admin account and choose the Google account you want to use. Linking from the existing admin session keeps the same Firebase UID. After that, Google sign-in can be used.

Website customizer:
- Brand name, tagline, logo URL, footer note and site-wide colors
- Dark forest appearance toggle
- Homepage heading, description, primary/secondary button labels and URLs
- Announcement banner toggle/message
- Firebase announcements, desktop download URL and changelog publishing
- Public pages read the shared siteContent/global settings from Firestore. The public site also displays the latest published announcement and uses the saved desktop installer URL on download.html.

Security note: Never place Firebase service-account keys in this static website. The Firebase web config is public by design. Keep Firestore rules published and restrict writes to the configured administrator UID.
