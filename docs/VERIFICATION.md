# Website verification — 4–5 October 2026

## Verbatimly pages — 31 December 2026

Added `/verbatimly/`, `/verbatimly/privacy/` and `/verbatimly/support/` with the existing document layout and published contact, in a separate worktree from origin/main. The policy was written from the app and server source: what is uploaded, OpenRouter and the model makers, the 30-day limit on text and reports, operator review of stored text, iCloud sync being on from the start, on-device practice, permissions, deletion and export. Euthymo and KidsCare pages are unchanged.

ESLint, the production export, TypeScript and `release:check` passed. In Chrome at 1280 and 390 px the three pages had no sideways scrolling, no browser errors, correct titles and canonical URLs, and no broken internal, fragment or external links. No accessibility audit was done.

## KidsCare pages — 30 October 2026

Added `/kidscare/`, `/kidscare/privacy/` and `/kidscare/support/` using the existing document layout and published developer contact. The policy describes the current KidsCare 1.0 beta: local records, optional consented OpenRouter requests, selected-thread history, optional names/derived age, 30-day readable-chat retention, exports, recovery copies, deletion and demonstration services. Existing Euthymo policy content is unchanged.

Verified in an isolated worktree from origin/main to preserve unrelated edits in the original website checkout. Frozen-lockfile install, ESLint, production static export, TypeScript and publication checks passed. Served the actual export locally on 127.0.0.1:3013: all three routes returned200 with distinct KidsCare titles, exact canonical URLs and no broken internal page/fragment links. Native Chrome desktop screenshots of privacy/support were visually reviewed; titles, contents navigation, cross-links and support cards rendered correctly. No mobile/assistive audit claimed. Build/probe evidence is in the local KidsCare project at `artifacts/2026-10-30-2035-apple-beta-family-setup/website-check-final.log` and `website-route-check.json`; screenshots are visible in the CUA tool output, not included in this public repository.

User explicitly authorized pushing to main for existing server deployment. Live deployment verification follows the push; a successful local build is not a deployed-site claim. No native Euthymo source, family records, credentials or private tester lists are included.

Scope: the standalone website for www.euthymo.com. The native Swift app was not changed, rebuilt, or tested as part of this website task.

## Build and route evidence

- Next.js 16.3.8, React 19.3.0, Tailwind CSS 4.3.3, Node 24.12.0, Bun 1.3.13.
- ESLint passed without warnings; production static export passed; TypeScript passed.
- Served the actual `out/` build locally with `serve`, not just the development server.
- `/`, `/privacy/`, `/support/`, and `/terms/` returned HTTP 200 with distinct correct page titles. `/privacy/` has `https://www.euthymo.com/privacy/` as its canonical URL.
- All internal page and fragment links in the four exported pages resolved to exported pages and existing IDs.
- `sitemap.xml`, `robots.txt`, logo icons, and social image returned HTTP 200. A nonexistent path returned HTTP 404.
- Three font licenses are included in the static export. Optimized site assets total approximately 288 KB; the full export is approximately 2 MB.

## Browser review

Reviewed in Chrome through the connected browser, at effective CSS widths of 320, 390, 768, 1049, and 1280 px. The browser had an existing zoom setting, so actual `innerWidth` was measured rather than assuming the viewport override equaled CSS pixels.

- Desktop hero, feature panel, mobile hero, mobile feature panel, and mobile privacy page visually inspected.
- Fixed crowding in the narrow header, heading wrapping, a few pixels of horizontal overflow from the rotated decorative backdrop, and bottom spacing in the illustrative phone.
- Verified the page does not overflow horizontally at 320, 390, 768, or 1280 CSS px.
- Mood selection changed the selected state and explanatory message.
- The habit example toggled completion and updated its count.
- All five feature panels could be opened. Arrow-key navigation moved selection and focus between tabs.
- Mobile menu opened and closed on section navigation. The FAQ opened the selected answer and closed the prior answer.
- No browser errors or warnings were observed during the checks.
- Local review screenshots are in ignored `artifacts/` (desktop, mobile, and feature views). They are not included in the public Git repository.

This is visual and interaction review, not a full accessibility audit or device test matrix. Reduced-motion styles and visible keyboard focus are implemented; assistive-technology behavior has not been comprehensively audited. No native app UI test suite was run.

## Hostinger deployment — 5 October 2026 (Australia/Sydney)

- Published developer name `bijbrin` and contact `bijbrin@gmail.com`, as supplied by the developer. Updated the policy to reflect Hostinger hosting, actual web/proxy logging configuration, and Gmail contact processing. `bun run release:check` passes.
- Pushed deployment commit `c21b060` to `bjadhs/euthymo`. Its GitHub Actions build passed: https://github.com/bjadhs/euthymo/actions/runs/37205499973.
- Cloned the repository into `/opt/euthymo` on the Hostinger VPS. Built the production Docker image there using Node 24 and Bun 1.3.13; lint, static export, TypeScript, and publication checks all passed inside the build.
- Deployed container `euthymo-web` through the existing Traefik proxy on `dokploy-network`. No host ports were added and no existing applications or shared proxy were restarted. Container health and `nginx -t` passed.
- Both base and HTTPS Compose configurations validate. The website container's technical logs rotate at 1 MB per file with a maximum of three files; routine Nginx access logs are disabled.
- Tested the public server at `72.62.72.132` using `curl --resolve` with the intended domain. `/`, `/privacy/`, `/support/`, `/terms/`, `/robots.txt`, `/sitemap.xml`, logo, social image, and hashed CSS returned HTTP 200. Privacy HTML includes the supplied developer name, email, and intended canonical URL. The apex host also returned the homepage.
- `/privacy` redirects to `/privacy/`; a nonexistent page returns 404. Requests for `.env` and `.git/config` return 403. Security headers and one-year hashed-asset caching are present.
- After the developer updated the apex A record, both `euthymo.com` and `www.euthymo.com` resolved to `72.62.72.132`; the existing `www` CNAME points to the apex. Ran the HTTPS activation helper successfully. A trusted Let’s Encrypt certificate covers both names, with expiry 2 January 2027 and renewal managed by the existing Traefik resolver.
- Verified normal public HTTPS requests (without resolver overrides or disabling certificate checks): home, privacy, support, and terms returned 200. HTTP redirects to HTTPS, the apex redirects to `www`, and the privacy path and query string are preserved.
- Live browser review exposed a remaining prelaunch hosting paragraph; replaced it with the verified production logging details and removed the prelaunch wording.

## Still required before public launch

- Recheck the policy against the final shipping app if its data handling changes before release.
- Keep the coming-soon state until a real App Store listing is available. The site has no fabricated downloads, ratings, testimonials, or working email collection form.
- Only after the final policy is live, set `ProLinks.privacyPolicy`, add the policy URL to App Store Connect, and provide an easily accessible privacy entry point in the app (for example Settings).

The privacy draft was based on implementation evidence, not a claim of legal certification or guaranteed App Review approval.

## KidsCare live deployment and routing recovery — 30 October 2026

Pushed pages in bd5ae81 and routing fix in5135aba to main. Both GitHub builds passed (runs41038465886 and41039576292). The server had not pulled the new main revision, so deployed the verified changes over its existing Tailscale SSH connection at the owner’s instruction. Only the Euthymo website container was rebuilt/recreated; other apps and the proxy were not restarted. Automatic GitHub-to-server pulling was not observed or newly configured.

Diagnosed the existing HTTPS timeout: the host-mode Traefik process could not reach the website’s Swarm overlay address (host route went out the public interface), while the page returned200 inside Nginx. Changed only the website’s Compose network/Traefik network label to a dedicated local bridge, with no published host port. Compose configuration validation passed; the recreated container is healthy and local proxy HTTPS returns200. The proxy’s certificate was valid and was not bypassed or replaced.

Independent public HTTPS GETs returned200 with the correct titles and canonical URLs for `/kidscare/`, `/kidscare/privacy/`, `/kidscare/support/`, and the existing `/privacy/`. Evidence in local KidsCare project: `artifacts/2026-10-30-2035-apple-beta-family-setup/website-live-verified.json`, `website-server-deploy.log`, `website-routing-fix.log`. This establishes live route/content delivery, not a full mobile or accessibility audit.
