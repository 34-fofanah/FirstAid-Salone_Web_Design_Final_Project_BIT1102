<div align="center">

<img src="images/logo.png" alt="FirstAid Salone logo" width="380">

### Help in the first 5 minutes.

**Step-by-step first aid for Sierra Leone. English and Krio, read aloud, and it works with no internet.**

[**Live website**](https://firstaid-salone.vercel.app) · [Report a problem](https://wa.me/23234821518) · Helpline **+232 34 821518**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/Works%20offline-PWA-0E9F6E)
![No frameworks](https://img.shields.io/badge/Frameworks-none-0B2A3B)
![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

<img src="images/screenshot-desktop-home.jpg" alt="FirstAid Salone home page on a laptop" width="760">

</div>

---

## At a glance

| | |
|---|---|
| **What** | A first-aid helper website for Sierra Leone |
| **Who it's for** | Anyone who is first on the scene: parents, students, drivers, traders, teachers |
| **Pages** | 13 (12 + a 404 page), each with its own `.html`, `.css` and `.js` |
| **Emergencies** | 10, each in English and Krio, with 5 steps and a "Do NOT" list |
| **Works offline** | Yes, after the first visit |
| **Frameworks** | None: pure HTML, CSS and JavaScript |
| **Tested** | 411 links, 61 buttons and 20 functional tests on laptop and phone, with 0 errors |
| **Team** | Alusine Fofanah · Henry Melvin Manning |

## How this project meets the brief

A quick checklist for the marker, showing where each requirement of the DCOMP 204 final project is met.

| Brief requirement | Where to find it |
|---|---|
| Clear problem and proposal | [The problem](#1-the-problem) · [Our solution](#2-our-solution) · the A3 documentation |
| Research and existing solutions | [What makes it different](#3-what-makes-it-different) · documentation chapter "Review of existing solutions" |
| Multi-page website | [13 pages](#4-pages), with a separate HTML, CSS and JS file for each page |
| Responsive, mobile-friendly design | Mobile-first layout, phone app bar, swipe, tested at 390 px and 1366 px ([Testing](#12-testing)) |
| Interactivity with JavaScript | Voice, CPR Coach, swipe, pop-ups, search, quiz, kit checklist, share, near-me ([Features](#5-features)) |
| Consistent visual design | [Design system](#7-design-system): logo, flag colours, Inter fonts, one icon set |
| Forms and validation | Contact form on `contact.html` (checks empty fields) |
| Accessibility | [Accessibility](#13-accessibility-and-seo): keyboard, focus, 44 px targets, reduced motion |
| Testing | [Testing](#12-testing): automated link and button audit plus functional tests |
| Version control and deployment | GitHub, plus Vercel ([Deploy](#11-deploy-to-vercel)) |
| Documentation | This README, the A3 documentation (Word) and the 4 A3 portfolio boards |

## 2-minute demo script

1. **Home:** point out the moving **LIVE TIPS** ticker, then type **"snake"** in the search bar.
2. **Guide:** press **Read aloud**, swipe to the next step on a phone, and show the **Do NOT** box.
3. Tap **Krio** at the top: the whole guide switches language.
4. **CPR Coach:** tap the heart so the room hears the beat at 110 per minute.
5. **Offline:** turn off Wi-Fi or data and open another page. It still works.
6. **Quiz:** answer a question and show the instant feedback, then the certificate.

## Contents

1. [The problem](#1-the-problem)
2. [Our solution](#2-our-solution)
3. [What makes it different](#3-what-makes-it-different)
4. [Pages](#4-pages)
5. [Features](#5-features)
6. [Screenshots](#6-screenshots)
7. [Design system](#7-design-system)
8. [How it works (technical)](#8-how-it-works-technical)
9. [Project structure](#9-project-structure)
10. [Run it on your computer](#10-run-it-on-your-computer)
11. [Deploy to Vercel](#11-deploy-to-vercel)
12. [Testing](#12-testing)
13. [Accessibility and SEO](#13-accessibility-and-seo)
14. [How to update the content](#14-how-to-update-the-content)
15. [Roadmap](#15-roadmap)
16. [Credits and sources](#16-credits-and-sources)
17. [Team](#17-team)
18. [Acknowledgements](#18-acknowledgements)
19. [FAQ](#19-faq)
20. [Changelog](#20-changelog)
21. [License](#21-license)

---

## 1. The problem

When someone collapses at Lumley Beach, gets burned in a kitchen in Kissy, or is bitten by a snake on a farm in Bo, **what happens in the first five minutes can decide whether they live.**

In Sierra Leone:

- **Help can be far away.** Ambulances are few and can be slow or unavailable, especially outside Freetown.
- **Harmful home remedies are common.** Palm oil or toothpaste on burns, tying a snake bite, or putting a spoon in the mouth during a seizure can all make things worse.
- **First-aid information is rarely in Krio,** the language most people speak every day.
- **Mobile data is expensive and the network drops,** so a website that needs internet can fail exactly when it is needed.

## 2. Our solution

**FirstAid Salone** is a free, mobile-first website that turns a phone into a calm first-aid coach:

> Tap what happened → follow **one step at a time** → **listen** while your hands help the person.

It works on any smartphone or computer browser. Nobody has to install it: after the first visit it **keeps working offline.**

## 3. What makes it different

| Typical first-aid site | FirstAid Salone |
|---|---|
| Long articles to read in a panic | One large instruction per screen, with a progress bar |
| English only | **English and Krio** with one tap |
| Needs internet | **Works offline** after the first visit |
| Text only | **Voice reads each step aloud** |
| Advice for Europe or the USA | Local numbers, **Sierra Leone hospitals**, local myths corrected |
| No practice | **Quiz** with a downloadable certificate |
| Generic metronome apps | Built-in **CPR Coach** with a beat, counter and timer |

## 4. Pages

The site has **13 pages**. Every page has its own **HTML, CSS and JavaScript file**.

| # | Page | Files | Purpose |
|---|---|---|---|
| 1 | **Home** | `index.html` · `index.css` · `index.js` | Live safety-tips ticker, search, most common emergencies, emergency numbers, how it works |
| 2 | **Emergencies** | `emergencies.*` | All 10 emergencies as photo cards, with instant search |
| 3 | **Step-by-step guide** | `guide.*` | One step at a time, read aloud, English/Krio, a "Do NOT" list and a share button (`guide.html?t=burns`) |
| 4 | **CPR Coach** | `cpr.*` | A pulsing heart and beat at 100–120 per minute, push counter, timer, full screen, keeps the screen awake |
| 5 | **Hospitals** | `hospitals.*` | 12 hospitals in Freetown and the regions, filters, details pop-up, map directions, "near me" |
| 6 | **First-aid kit** | `kit.*` | Interactive checklist saved on the phone, progress ring, print |
| 7 | **Quiz** | `quiz.*` | 10 questions with instant feedback and a downloadable certificate |
| 8 | **About us** | `about.*` | Mission, values, the team (Alusine Fofanah and Henry Melvin Manning), sources |
| 9 | **Contact us** | `contact.*` | Call, WhatsApp, a **live map** of Freetown and a validated contact form |
| 10 | **FAQ** | `faq.*` | 12 questions in 3 groups, opening in place, with search |
| 11 | **Privacy Policy** | `privacy.*` | No accounts, no tracking: what is stored on the device |
| 12 | **Terms & Conditions** | `terms.*` | Medical disclaimer, acceptable use, governing law |
| 13 | **Page not found** | `404.*` | A friendly 404 page that sends people to help quickly |

**The 10 emergencies covered:** heavy bleeding · burns · choking · not breathing (CPR) · snake bite · seizure · fainting · broken bone · drowning · poisoning.

## 5. Features

**For people in an emergency**
- 🔊 **Voice guide:** steps are read aloud using the phone's own voice, with no extra app.
- 🗣️ **English and Krio:** switch with one tap. The site remembers your choice.
- 🚫 **"Do NOT" box** on every guide, correcting dangerous local myths.
- 📞 **One-tap calling:** the helpline (+232 34 821518), 112, 117 and 113, plus WhatsApp.
- ❤️ **CPR Coach** with sound, a vibration on each push, a push counter and a "breathe" reminder every 30 pushes.

**For phones**
- 📱 **App-style bottom bar** with Home, Help, a pulsing **SOS** button, CPR and More.
- 👆 **Swipe** between steps and through the emergency cards.
- 📤 **Share** any guide or hospital to WhatsApp (Web Share API).
- 📍 **Hospitals near me** using the phone's location.
- 🔆 The CPR Coach keeps the **screen awake** (Wake Lock API).
- 📴 **Offline mode:** a badge shows when there is no internet, and everything still works.

**For learning and preparing**
- 🎓 **Quiz** with a certificate drawn with the Canvas API, ready to download as a PNG.
- 🧰 **First-aid kit checklist** saved on the device (localStorage) and printable.

**For everyone**
- 🌙 **Dark mode** that follows the phone's setting.
- 💬 **Information cards that open in place**: tap for more detail, with no pop-ups.
- ⬅️ **Back button** on every page.
- ✨ Smooth animations that switch off automatically for people who prefer reduced motion.

## 6. Screenshots

| Desktop: step-by-step guide | Desktop: CPR Coach |
|---|---|
| <img src="images/screenshot-desktop-guide.jpg" alt="Guide page on desktop" width="420"> | <img src="images/screenshot-desktop-cpr.jpg" alt="CPR Coach on desktop" width="420"> |

| Phone: home | Phone: guide | Phone: CPR | Phone: quiz |
|---|---|---|---|
| <img src="images/screenshot-phone-home.jpg" width="180" alt="Home on phone"> | <img src="images/screenshot-phone-guide.jpg" width="180" alt="Guide on phone"> | <img src="images/screenshot-phone-cpr.jpg" width="180" alt="CPR on phone"> | <img src="images/screenshot-phone-quiz.jpg" width="180" alt="Quiz on phone"> |

## 7. Design system

The colours come from the **Sierra Leone flag**: green, white and blue. Coral is used **only for emergency actions,** so the call buttons always stand out.

| Role | Colour | Used for |
|---|---|---|
| Primary green | `#0E9F6E` | Buttons, links, active menu |
| Flag blue | `#1769E0` | Secondary buttons, highlights |
| Brand gradient | `#1DB954 → #0E9F6E → #1769E0` | Main buttons, logo, call-to-action |
| Emergency coral | `#FF4D6D` | Helpline, SOS, CPR heart, "Do NOT" |
| Ink | `#0B2A3B` | Text, footer, ticker |

- **Typography:** *Inter* from Google Fonts – ExtraBold for headings, Regular to Bold for body text. The offline mode keeps a copy after the first visit.
- **Logo:** a shield (protection) holding a heart (care) with a first-aid cross, in the flag gradient.
- **Icons:** one consistent hand-drawn line-icon set (inline SVG), no emoji in the interface.
- **Illustrations:** 10 original illustrations in `/images`, used whenever there is no photo for a topic.
- **Layout:** mobile-first, with tap targets of at least 44 px and large text for stressful moments.

## 8. How it works (technical)

Built with **plain HTML, CSS and JavaScript**, with no frameworks and no build step.

```mermaid
flowchart LR
  A[Visitor opens the site] --> B[Service worker sw.js]
  B -->|first visit| C[Saves pages, CSS, JS, fonts and photos in the browser cache]
  B -->|no internet| D[Serves everything from the cache]
  A --> E[data.js: 10 emergencies in English and Krio]
  E --> F[Emergencies page]
  E --> G[Guide page]
  E --> H[Home search]
  G --> I[Web Speech API: read aloud]
  G --> J[Web Share API: share to WhatsApp]
  K[CPR Coach] --> L[Web Audio API: beat]
  K --> M[Wake Lock API: screen stays on]
  N[Kit and settings] --> O[localStorage]
  P[Quiz] --> Q[Canvas API: certificate PNG]
```

| Browser feature | Where | What it does |
|---|---|---|
| Service Worker + Cache API | `sw.js` | Offline mode |
| Web App Manifest | `manifest.json` | Name, icon and colour on phones |
| Web Speech API | Guide | Reads steps aloud |
| Web Audio API | CPR Coach | Plays the push beat |
| Screen Wake Lock API | CPR Coach | Keeps the screen on |
| Fullscreen API | CPR Coach | Full-screen coach |
| Vibration API | CPR, guide, quiz | Touch feedback on phones |
| Web Share API | Guide, hospitals | Share to WhatsApp and other apps |
| Geolocation API | Hospitals | "Find hospitals near me" |
| Canvas API | Quiz | Draws the certificate |
| localStorage | All pages | Language, dark mode, kit list |
| IntersectionObserver | All pages | Cards slide in on scroll |

## 9. Project structure

```
FirstAid-Salone/
├── index.html / index.css / index.js            Home
├── emergencies.html / .css / .js                All emergencies
├── guide.html / .css / .js                      Step-by-step guide (?t=topic)
├── cpr.html / .css / .js                        CPR Coach
├── hospitals.html / .css / .js                  Hospitals
├── kit.html / .css / .js                        First-aid kit
├── quiz.html / .css / .js                       Quiz + certificate
├── about.html / .css / .js                      About us + team
├── contact.html / .css / .js                    Contact + live map
├── faq.html / .css / .js                        Frequently asked questions
├── privacy.html / .css / .js                    Privacy Policy
├── terms.html / .css / .js                      Terms & Conditions
├── 404.html / .css / .js                        Page not found
├── data.js            First-aid content (English + Krio) and the photo list
├── sw.js              Offline mode (service worker)
├── manifest.json      Phone name, icon and colours
├── sitemap.xml        For search engines
├── robots.txt         For search engines
└── images/            Every picture: logo, photos, illustrations, kit and hospital pictures, CPR diagrams, README screenshots
```

## 10. Run it on your computer

1. Download or clone this repository.
2. Open the folder in **VS Code**.
3. Right-click `index.html` and choose **Open with Live Server**.

> Opening `index.html` by double-clicking also works, but **offline mode only runs on a server** (Live Server or Vercel).

## 11. Deploy to Vercel

1. Push the folder to GitHub.
2. On **vercel.com**, choose **Add New → Project**, pick this repository and click **Deploy**. There's no build command, because it's a static site.
3. If your address is not `firstaid-salone.vercel.app`, update `SITE` in the SEO tags and in `sitemap.xml`.

## 12. Testing

Every release is tested in a real browser engine on **desktop (1366 × 850)** and on a **simulated iPhone 13 with touch.**

| Test | Result |
|---|---|
| All 13 pages load with **no JavaScript errors** | ✅ |
| **411 links** checked: no broken or empty links | ✅ |
| **61 buttons** clicked: every one does something | ✅ |
| Phone bottom bar, menu open/close, tap outside to close | ✅ |
| Search → guide, **swipe** between steps, Next/Back, Krio switch | ✅ |
| CPR Coach counts pushes | ✅ |
| Kit ticks are **remembered after reload** | ✅ |
| Quiz → certificate | ✅ |
| Hospital filters, details and live map open in place | ✅ |
| Contact form rejects empty fields, then sends | ✅ |
| **Nothing is cut off** at the edge of a 390 px phone screen on any page | ✅ |
| Keyboard: arrow keys change steps, number keys answer the quiz, Esc closes pop-ups | ✅ |
| Home ticker scrolls (pauses on hover) | ✅ |

## 13. Accessibility and SEO

**Accessibility**
- A "Skip to content" link, semantic landmarks (`header`, `nav`, `main`, `footer`) and `aria-label`s on icon buttons.
- Full keyboard use with visible focus outlines, and pop-ups that close with Esc.
- Large tap targets (44 px or more) and high-contrast text in light and dark mode.
- Respects **reduced motion**: the ticker and animations stop.

**SEO**
- A unique title and description on every page, plus keywords, author and a canonical link.
- **Open Graph and Twitter cards** with a custom share image, so links look professional on WhatsApp and Facebook.
- **Structured data** (schema.org JSON-LD) with the site name, logo and helpline.
- `sitemap.xml` and `robots.txt`. The 404 page is set to `noindex`.

## 14. How to update the content

| I want to… | Edit |
|---|---|
| Change a first-aid step or a Krio translation | `data.js` → `TOPICS` |
| Add a real photo | Put `name.jpg` in `images/`, then add `"name"` to `PHOTOS` at the top of `data.js` |
| Change an emergency number | `data.js` → `NUMBERS` |
| Add a hospital | `hospitals.js` → `H` list |
| Contact-form emails | Already connected to Formspree (`FORM_URL` in `contact.js`) and sent to the team inbox |
| Add social media pages | Replace the links in the footer of each page |

## 15. Roadmap

- [ ] Krio **audio recordings** by native speakers, so the voice sounds natural
- [ ] More languages: **Temne and Mende**
- [ ] Topics for **pregnancy emergencies, malaria danger signs and heat stroke**
- [ ] A live hospital map with opening hours
- [ ] SMS version for basic phones

## 16. Credits and sources

**First-aid content** is based on:
- International Federation of Red Cross and Red Crescent Societies (IFRC) first-aid guidelines
- World Health Organization (WHO) emergency care guidance
- British Red Cross first-aid advice
- Sierra Leone National Communications Authority (NatCA) emergency short codes, 2026

**Photos:** stock photography (Pexels and similar libraries). Illustrations, logo and icons are original work made for this project.

> ⚠️ **Disclaimer:** FirstAid Salone is for information only. It does not replace a doctor, a nurse or a certified first-aid course. In an emergency, always call for medical help.

## 17. Team

<table>
  <tr>
    <td align="center" width="220">
      <img src="images/team-alusine.jpg" alt="Alusine Fofanah" width="160" style="border-radius:50%"><br>
      <b>Alusine Fofanah</b><br>
      <sub>UI/UX Designer &amp; Front-end Developer</sub><br>
      <a href="https://github.com/34-fofanah">@34-fofanah</a>
    </td>
    <td align="center" width="220">
      <b>Henry Melvin Manning</b><br>
      <sub>Research, Content &amp; Testing</sub><br>
      <a href="https://github.com/dchief229-creator">@dchief229-creator</a>
    </td>
  </tr>
</table>

| Member | Role | Main contributions |
|---|---|---|
| **Alusine Fofanah** | UI/UX Designer & Front-end Developer | Concept, logo and brand, illustrations, page design, HTML/CSS/JavaScript, offline mode, deployment |
| **Henry Melvin Manning** | Research, Content & Testing | First-aid research, English and Krio content, hospital list, quiz questions, testing on phones |

DCOMP 204 Web Design · Limkokwing University of Creative Technology, Sierra Leone · 2026

📞 +232 34 821518 · 💬 [WhatsApp](https://wa.me/23234821518) · ✉️ [fofanahalusine015@gmail.com](mailto:fofanahalusine015@gmail.com)

## 18. Acknowledgements

We sincerely thank our lecturer, **Mr Amadu Kamara (Amkam)**, for his guidance, patience and support throughout the DCOMP 204 Web Design 1 module. His clear teaching, practical examples and honest feedback gave us the skills and confidence to design and build FirstAid Salone from the first wireframe to the live website. Thank you, sir.

We also thank **Limkokwing University of Creative Technology, Sierra Leone**, and our classmates for their ideas and for testing the site on their phones.

## 19. FAQ

**Do I need to download or install anything?**
No. FirstAid Salone is a normal website. Open the link once with internet, and your browser keeps a copy so it also works offline.

**Does it cost data?**
Only the first visit, about 2 MB including photos. After that it opens from your phone's memory.

**Is the advice from doctors?**
The steps follow international Red Cross / Red Crescent and WHO first-aid guidance, written in simple language. The site does not replace a doctor or a first-aid course.

**Why is the Krio voice not perfect?**
The site uses the phone's built-in voice, which reads Krio with an English accent. Recorded Krio audio is planned (see the [Roadmap](#15-roadmap)).

**Does the site collect my information?**
No. There are no accounts and no tracking. Your language, dark mode and kit list are saved only on your own device.

## 20. Changelog

| Version | Changes |
|---|---|
| 1.0 | 9 pages, 10 emergencies in English and Krio, voice, CPR Coach, offline mode |
| 1.1 | Sierra Leone flag colours, logo, original illustrations, real photos |
| 1.2 | Phone app bar with SOS, swipe, share, hospitals near me, screen wake lock |
| 1.3 | Inter fonts, one icon set, pop-up information cards, back buttons, live tips ticker |
| 1.4 | Full SEO (Open Graph, structured data, sitemap) and the link and button audit |
| 1.5 | Separate About and Contact pages, live map, FAQ, Privacy Policy, Terms & Conditions, pictures for the kit and hospitals, moving emergency-numbers strip, one images folder |

## 21. License

The code is released under the **MIT License**: you may use and adapt it with credit. The first-aid content is for education only. Photos belong to their photographers, and the illustrations and logo © 2026 FirstAid Salone.

<div align="center"><sub>Made with care in Freetown 🇸🇱 by Alusine Fofanah &amp; Henry Melvin Manning. Because the first five minutes matter.</sub></div>
