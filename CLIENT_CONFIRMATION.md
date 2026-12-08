# Client confirmation

This file lists facts that are still missing and demo content that should be approved before the website is treated as final. Nothing in this list has been invented on the public pages.

Confirmed contact and ages: the public email is contact@bestonekidshub.com, the phones are shown as 058 829 7987 and 055 723 2040, and the centre serves children from 6 months to 8 years. The street address shown is Musaffa Shabia 10, opposite Etihad Rail, Mohammed Bin Zayed City, Abu Dhabi, with coordinates 24.3340874, 54.5315323.

## Missing business details

- Production website domain. Open Graph URLs, canonical links and `sitemap.xml` locations are root-relative until a domain is confirmed.
- Building name and unit number, if any, beyond Musaffa Shabia 10, opposite Etihad Rail.
- Opening hours and holiday closures.
- Admission fees, registration fees and what is included.
- Session days and times, including times for Mental Calculation Education Training.
- Group size or capacity.
- Teacher names, photographs and qualifications.
- Student numbers.
- Parent testimonials and permission to publish them.
- Awards, ratings or inspection results.
- Other government approvals. Only Mental Calculation Education Training is confirmed.
- Whether daycare, preschool or any service other than Mental Calculation Education Training is licensed.
- Social media profile URLs. None are linked.
- A privacy notice if enquiries will later be stored on a server. The current form only opens WhatsApp.

## Logo wording

The supplied logo includes the tagline “Daycare & Preschool”. Page copy uses “early learning centre” until daycare and preschool services are confirmed. Decide whether the logo tagline should stay, be cropped, or be replaced.

## Proposed content that needs approval

These categories appear with a “Proposed” label. They are not described as current services:

- Early Learning
- Creative Activities
- Play-Based Learning
- Educational Games
- Social Development

Confirmed and labeled as such:

- Mental Calculation Education Training

Also confirm the homepage heading, about copy, facility captions and brand-value statements before publication.

## Photographs

Only three centre photographs were supplied. They are used for the learning room, activity tables, educational materials, indoor foam play and the rest area. Additional finished-centre photos can replace them. The current captions do not claim safety certifications.

The homepage hero currently uses the template demo photos of children (`img/carousel-1.jpg` and `img/carousel-2.jpg`) because that look was requested for the home screen. Those stock photos are not owned by the centre. Other child photos, including `img/hero-learning.jpg`, `img/about-story.jpg`, `img/about-explore.jpg`, `img/programs-play.jpg`, `img/programs-numbers.jpg`, `img/facilities-room.jpg`, `img/contact-hello.jpg`, `img/home-paint.jpg`, `img/home-welcome.jpg`, and the `img/gallery-*.jpg` files, are generated illustrations. Each page uses a photo only once. Replace them with owned photographs before the site is published.

## Technical follow-up

- Replace each `sitemap.xml` address with an absolute `https` URL when the domain is known.
- Update the `Sitemap` line in `robots.txt` to that absolute URL.
- Choose whether the live site should stay indexable. Proposed programs are still visible, so the client may prefer `noindex` until they are approved.
- The enquiry form validates in the browser and opens `https://wa.me/971588297987`. It does not post to a backend.
- Deploy the static files on Vercel. `vercel.json` redirects the old template URLs and sets basic response headers. Original photo files in `assets/` are ignored on deploy because optimized WebP copies are used.
