# Project log

Read this before changing the site. Add a new dated entry at the top whenever something is implemented or changed.

The public site is a static BestOneKidsHub demo in this folder, viewed at `http://127.0.0.1:5500/`. Port 8080 is used by another app. Do not invent fees, hours, qualifications, student numbers, testimonials, awards, extra approvals, or social URLs. The confirmed age range is 6 months to 8 years. The public email is contact@bestonekidshub.com and the phone is shown as 058 829 7987. Keep the HTML Codex credit in the footer. Do not publish a production domain until one is confirmed.

## 2026-12-08

- Removed the homepage paragraph that explained BestOneKidsHub as the public name of the registered company, with the January 2025 founding and MBZ City location. Files: `index.html`.
- Replaced the public email with contact@bestonekidshub.com and showed the phone as 058 829 7987. Call and WhatsApp links still use +971 58 829 7987. Files: `index.html`, `about.html`, `programs.html`, `facilities.html`, `gallery.html`, `contact.html`.
- Added a homepage section stating the centre serves children from 6 months to 8 years, with a new photo. Removed lines that said ages were unpublished, and added the range to About and Programs. Files: `index.html`, `about.html`, `programs.html`, `img/home-ages.jpg`, `CLIENT_CONFIRMATION.md`.

## 2026-12-07

- Published the site on GitHub Pages from the public repository `psj2001/BestOneKidsHub`. Client link: https://psj2001.github.io/BestOneKidsHub/
- Stopped repeating the same photo on one page. Programs, About, and Facilities no longer show their banner photo again in the content. The three centre room photos each appear once on Facilities. The homepage about, gallery, and closing photos are new scenes, and the gallery page no longer repeats its banner. Files: `programs.html`, `about.html`, `facilities.html`, `index.html`, `gallery.html`, `img/programs-numbers.jpg`, `img/about-explore.jpg`, `img/home-paint.jpg`, `img/home-welcome.jpg`, `img/gallery-music.jpg`, `img/gallery-nature.jpg`, `img/gallery-puzzle.jpg`, `img/gallery-puppet.jpg`, `CLIENT_CONFIRMATION.md`.
- Added a standing rule that every implementation or change is written into this log before the work is finished. A separate note is created only when a new area does not belong here. Files: `.cursor/rules/record-changes.mdc`, `PROJECT_LOG.md`.
- Removed the trade license number from the public pages, the homepage questions, the Programs sentence, and the hidden page data search engines read. The registered name, phone, email, and location stay. Files: `index.html`, `about.html`, `programs.html`, `facilities.html`, `gallery.html`, `contact.html`, `CLIENT_CONFIRMATION.md`.
- Rebuilt the Contact page. The child photo appears once in the banner, with the heading on the left. Phone, WhatsApp, email, and location are four tappable cards. The enquiry form sits beside a short visit note, and the map stays below. Files: `contact.html`, `css/brand.css`.
- Added matching photos to About, Programs, Facilities, Gallery, and Contact. Each inner page uses one banner photo. Facilities still shows the real centre room photos below that banner. Gallery shows the new photos first, then the centre room photos. Files: `about.html`, `programs.html`, `facilities.html`, `gallery.html`, `contact.html`, `css/brand.css`, `img/about-story.jpg`, `img/programs-play.jpg`, `img/facilities-room.jpg`, `img/contact-hello.jpg`, `img/hero-learning.jpg`.
- Restyled the homepage hero to match the requested layout: a child with a picture book, scalloped edges, a script headline, coral and dark buttons, and circular arrows. Slides crossfade. Files: `index.html`, `css/brand.css`, `js/main.js`, `img/carousel-1.jpg`, `img/carousel-2.jpg`, `img/hero-learning.jpg`.
- Rebuilt the Kider template into the BestOneKidsHub demo. Pages: Home, About Us, Programs, Facilities, Gallery, Contact Us, plus Enquire Now. Old template URLs redirect. The enquiry form checks the fields, then opens WhatsApp, and does not claim the message was stored. Files: the six pages above, `classes.html`, `team.html`, `appointment.html`, `call-to-action.html`, `css/brand.css`, `css/style.css`, `js/main.js`, `robots.txt`, `sitemap.xml`, `vercel.json`, `CLIENT_CONFIRMATION.md`.
