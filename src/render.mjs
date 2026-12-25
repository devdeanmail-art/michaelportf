import { SITE, NAV, SOURCES } from './data.mjs';
import { pages } from './data.mjs';
import { homeBody } from './home.mjs';

const esc = (v = '') => String(v).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function header(active = '') {
  const links = NAV.map(([label, href]) => `<a class="nav-link ${href === `/${active}/` ? 'is-active' : ''}" href="${href}">${label}</a>`).join('');
  return `
    <div class="top-ribbon"><span>INDEPENDENT PROFESSIONAL PORTFOLIO</span><span>GLOBAL OPERATIONS <i>·</i> UN PEACEKEEPING SUPPORT</span><a href="/publications/">SOURCE-LED PROFILE ↗</a></div>
    <header class="site-header" id="site-header"><a class="brand" href="/" aria-label="Michael Kitivi home"><span class="brand-symbol"><img src="${SITE.portrait}" alt="" loading="eager" onerror="this.onerror=null;this.src='/photos/home/michael-kitivi-award-presentation.webp'"></span><span class="brand-copy"><b>MICHAEL MULINGE KITIVI</b><small>LEADERSHIP · SERVICE · READINESS</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation"><span></span><span></span></button><nav class="main-nav" id="main-nav" aria-label="Main navigation">${links}<a class="nav-contact" href="/contact/">Contact <span>↗</span></a></nav></header>
  `;
}

function footer() {
  const footerLinks = [...NAV, ["Publications", "/publications/"], ["Insights", "/insights/"], ["Contact", "/contact/"]]
    .filter((x, i, a) => a.findIndex(y => y[1] === x[1]) === i)
    .map(([label, href]) => `<a href="${href}">${label}</a>`).join('');
  return `
    <footer class="site-footer"><div class="footer-main"><div class="footer-brand"><a class="brand brand-light" href="/"><span class="brand-symbol"><img src="${SITE.portrait}" alt="" loading="eager" onerror="this.onerror=null;this.src='/photos/home/michael-kitivi-award-presentation.webp'"></span><span class="brand-copy"><b>MICHAEL MULINGE KITIVI</b><small>LEADERSHIP · SERVICE · READINESS</small></span></a><p>A source-led professional portfolio exploring the work behind uniformed capabilities and peacekeeping support.</p></div><div class="footer-links"><b>EXPLORE</b>${footerLinks}</div><div class="footer-links"><b>INSTITUTIONAL REFERENCE</b><a href="${SITE.officialProfile}" target="_blank" rel="noopener">DOS leadership directory ↗</a><a href="${SITE.officialDivision}" target="_blank" rel="noopener">UCSD overview ↗</a><a href="/publications/">Public source library ↗</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} · Independent professional portfolio concept</span><span>NOT AN OFFICIAL UNITED NATIONS WEBSITE</span><a href="#top">BACK TO TOP ↑</a></div><p class="footer-disclaimer">This website is independently developed and is not operated, approved or endorsed by the United Nations. United Nations names and third-party source materials are referenced for identification and context only. No UN emblem is used.</p></footer>
  `;
}

const pageHeroImages = {
  profile: { main: SITE.portrait, secondary: '/photos/profile/michael-kitivi-award-presentation.webp', mainAlt: 'Official UN portrait of Michael Kitivi', mainSource: SITE.officialProfile, mainCredit: 'UN Department of Operational Support', secondaryAlt: 'Michael Kitivi presenting an award to a uniformed officer' },
  leadership: { main: '/photos/leadership/michael-kitivi-award-presentation.webp', secondary: 'https://police.gov.rw/fileadmin/_processed_/9/b/csm_WhatsApp_Image_2025-09-15_at_15.46.08_6a6b1498_4cd850825d.jpg', mainAlt: 'Michael Kitivi presenting an award to a uniformed officer', mainCredit: 'Photograph supplied for this portfolio', secondaryAlt: 'Michael Kitivi speaking at a Rwanda National Police meeting' },
  career: { main: 'https://peacekeeping.un.org/sites/default/files/28137266562_ae01ebae8c_o.jpg', secondary: SITE.portrait, mainAlt: 'United Nations field support vehicle at a mission base', mainSource: 'https://umoja.un.org/sites/default/files/scm_newsletter_issue_1_version2.pdf#page=5', mainCredit: 'Umoja Supply Chain Management newsletter', secondaryAlt: 'Official UN portrait of Michael Kitivi' },
  fieldwork: { main: 'https://www.kigalitoday.com/IMG/jpg/20240513_233833.jpg', secondary: 'https://www.mod.gov.rw/fileadmin/user_upload/Mod/News_images/13_MAY_2024/3.jpg', mainAlt: 'United Nations delegation and Rwanda Air Force group photograph', mainSource: 'https://www.kigalitoday.com/amakuru/mu-rwanda/article/intumwa-za-un-zasuye-ingabo-z-u-rwanda-zirwanira-mu-kirere', mainCredit: 'Kigali Today', secondaryAlt: 'Meeting at Rwanda Air Force Headquarters' },
  innovation: { main: 'https://umoja.un.org/sites/umoja.un.org/files/ue2_ucm_poster_1-06.jpg', secondary: 'https://umoja.un.org/sites/umoja.un.org/files/styles/panopoly_image_full/public/news_articles/ucm_announcement_poster_photo_collage_iseek_image_16x9_0.png?itok=2vGle5IG', mainAlt: 'Umoja Extension 2 Uniformed Capabilities Management poster', mainSource: 'https://umoja.un.org/en/news/ue2-uniformed-capabilities-management-continues-expand-scope', mainCredit: 'Umoja / United Nations', secondaryAlt: 'Umoja collage showing peacekeeping personnel' },
  welfare: { main: 'https://operationalsupport.un.org/sites/default/files/styles/3_2_lg/public/2026-01/image002.png?h=5fb5c044&itok=tajmfegw', secondary: 'https://umoja.un.org/sites/umoja.un.org/files/styles/panopoly_image_full/public/news_articles/ucm_announcement_poster_photo_collage_iseek_image_16x9_0.png?itok=2vGle5IG', mainAlt: 'UN PTSD support training participants in a group photograph', mainSource: 'https://operationalsupport.un.org/en/news/landmark-training-ptsd-support-peacekeepers', mainCredit: 'UN Department of Operational Support', secondaryAlt: 'United Nations peacekeeping personnel collage' },
  engagements: { main: 'https://police.gov.rw/fileadmin/_processed_/9/b/csm_WhatsApp_Image_2025-09-15_at_15.46.08_6a6b1498_4cd850825d.jpg', secondary: '/photos/engagements/michael-kitivi-award-presentation.webp', mainAlt: 'Michael Kitivi speaking at the Rwanda National Police Quadrennial Survey meeting', mainSource: 'https://police.gov.rw/media/news-detail/news/rwanda-national-police-hosts-un-quadrennial-survey-meeting-on-peacekeeping-operations-1/', mainCredit: 'Rwanda National Police', secondaryAlt: 'Michael Kitivi presenting an award to a uniformed officer' },
  insights: { main: 'https://police.gov.rw/fileadmin/user_upload/WhatsApp_Image_2025-09-15_at_15.46.09_82fe5dde.jpg', secondary: SITE.portrait, mainAlt: 'Rwanda National Police and UN representatives in a working session', mainSource: 'https://police.gov.rw/media/news-detail/news/rwanda-national-police-hosts-un-quadrennial-survey-meeting-on-peacekeeping-operations-1/', mainCredit: 'Rwanda National Police', secondaryAlt: 'Official UN portrait of Michael Kitivi' },
  publications: { main: 'https://umoja.un.org/sites/umoja.un.org/files/ue2_ucm_poster_1-06.jpg', secondary: 'https://operationalsupport.un.org/sites/default/files/styles/3_2_lg/public/2026-01/image002.png?h=5fb5c044&itok=tajmfegw', mainAlt: 'Umoja Extension 2 UCM poster', mainSource: 'https://umoja.un.org/en/news/ue2-uniformed-capabilities-management-continues-expand-scope', mainCredit: 'Umoja / United Nations', secondaryAlt: 'UN PTSD support training group photograph' },
  contact: { main: SITE.portrait, secondary: '/photos/contact/michael-kitivi-award-presentation.webp', mainAlt: 'Official UN portrait of Michael Kitivi', mainSource: SITE.officialProfile, mainCredit: 'UN Department of Operational Support', secondaryAlt: 'Michael Kitivi presenting an award to a uniformed officer' }
};

function interiorHero(page, index) {
  const visual = pageHeroImages[page.slug] || pageHeroImages.profile;
  return `<section class="page-hero"><div class="page-hero-orb"></div><div class="page-hero-lines"></div><div class="page-hero-content" data-reveal><div class="breadcrumbs"><a href="/">HOME</a><span>/</span><span>${esc(page.kicker.toUpperCase())}</span></div><span class="eyebrow"><i class="eyebrow-rule"></i>${esc(page.kicker)}</span><h1>${page.title.replace(/<em>/g,'<em class="heading-em">')}</h1><p>${esc(page.description)}</p><div class="page-hero-bottom"><span>MICHAEL MULINGE KITIVI</span><span>${String(index + 1).padStart(2, '0')} / 11</span></div></div><figure class="hero-photo-stack" data-photo-scene><div class="hero-photo-main"><img src="${esc(visual.main)}" alt="${esc(visual.mainAlt)}" fetchpriority="high" decoding="async" onerror="this.closest('.hero-photo-main').hidden=true"></div><div class="hero-photo-float"><img src="${esc(visual.secondary)}" alt="${esc(visual.secondaryAlt)}" loading="lazy" decoding="async" onerror="this.closest('.hero-photo-float').hidden=true"></div><figcaption class="hero-photo-caption"><span class="caption-pulse"></span><span>A VISUAL RECORD OF SERVICE</span>${visual.mainSource ? `<a href="${esc(visual.mainSource)}" title="Image credit: ${esc(visual.mainCredit || 'Original publisher')}" target="_blank" rel="noopener noreferrer" aria-label="Open original image source and credit">IMAGE SOURCE ↗</a>` : `<small>${esc(visual.mainCredit || 'Photograph supplied for this portfolio')}</small>`}</figcaption><span class="hero-photo-index">${String(index + 1).padStart(2, '0')} <i>/</i> 11</span></figure></section>`;
}

function sourceCards() {
  return SOURCES.map((s, i) => `<article class="source-card" data-reveal><div class="source-card-meta"><span>${esc(s.publisher)}</span><b>${esc(s.year)}</b></div><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p><div class="source-card-bottom"><small>${esc(s.date)}</small><a href="${esc(s.url)}" target="_blank" rel="noopener">Open source <span>↗</span></a></div></article>`).join('');
}

const galleryCopy = {
  home: { kicker: 'Visual archive', title: 'A visual record of <em>service and partnership.</em>', description: 'Selected photographs can be organised across leadership, field operations, institutional milestones and global engagement.' },
  profile: { kicker: 'Portraits & milestones', title: 'The person behind the <em>professional record.</em>', description: 'Portraits, career moments and approved photographs that bring the professional biography to life.' },
  leadership: { kicker: 'Leadership in action', title: 'People, dialogue and <em>institutional leadership.</em>', description: 'Official meetings, briefings, working sessions and moments of collaboration with partners.' },
  career: { kicker: 'Career in pictures', title: 'A professional journey across <em>missions and mandates.</em>', description: 'Photographs that document career milestones, field service and professional engagements.' },
  fieldwork: { kicker: 'Field work gallery', title: 'The operational environments behind <em>mission support.</em>', description: 'Field logistics, mission visits, operational facilities and the teams that sustain peace operations.' },
  innovation: { kicker: 'Innovation gallery', title: 'Digital systems and <em>capability transformation.</em>', description: 'Approved images of workshops, demonstrations, technology milestones and uniformed-capability initiatives.' },
  welfare: { kicker: 'People & welfare', title: 'Recognising the people who <em>serve.</em>', description: 'Training, well-being programmes and people-centred initiatives supporting uniformed personnel.' },
  engagements: { kicker: 'Global engagements', title: 'Partnerships captured across <em>countries and institutions.</em>', description: 'Official visits, delegation photographs and engagements with Member States and UN partners.' },
  insights: { kicker: 'Moments behind the work', title: 'The people and ideas behind <em>the public record.</em>', description: 'Selected photographs connected to published interviews, professional themes and institutional stories.' },
  publications: { kicker: 'Media & publications', title: 'A visual index of <em>publications and events.</em>', description: 'Cover images, event photographs and media assets associated with published institutional material.' },
  contact: { kicker: 'Professional contact', title: 'Connect through the <em>work and the people.</em>', description: 'Selected approved event and professional photographs can also be featured alongside contact information.' }
};

function photoGallery(slug) {
  const copy = galleryCopy[slug] || galleryCopy.home;
  const seed = pageHeroImages[slug] || pageHeroImages.profile;
  const seedImage = seed.main;
  const seedAlt = 'Michael Kitivi presenting an award to a uniformed officer · photograph supplied for this portfolio';
  const seedCaption = 'Professional engagement · photograph supplied for this portfolio';
  return `<section class="photo-gallery-section" data-photo-gallery data-gallery-page="${esc(slug)}"><div class="photo-gallery-heading" data-reveal><div><span class="eyebrow"><i class="eyebrow-rule"></i>${esc(copy.kicker)}</span><h2>${copy.title}</h2></div><p>${esc(copy.description)}</p></div><div class="photo-gallery-grid" data-photo-grid><figure class="gallery-seed"><img src="${esc(seedImage)}" alt="${esc(seed.mainAlt || seedAlt)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/photos/home/michael-kitivi-award-presentation.webp';this.alt='Michael Kitivi presenting an award to a uniformed officer'"><figcaption>${esc(seedCaption)}</figcaption></figure></div><div class="photo-gallery-footer"><span data-photo-count>CURATED PHOTOGRAPHIC COLLECTION</span><span>SELECTED IMAGES · TAP TO ENLARGE</span></div></section>`;
}

function renderPage(page, index, isHome = false) {
  const body = isHome ? homeBody : page.body.replace('${"__SOURCE_CARDS__"}', sourceCards()).replace('__SOURCE_CARDS__', sourceCards());
  const slug = isHome ? 'home' : page.slug;
  const title = isHome ? `${SITE.name} | Peacekeeping Support & Uniformed Capabilities` : `${page.title.replace(/<[^>]+>/g, '')} | ${SITE.shortName}`;
  const desc = isHome ? SITE.description : page.description;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title><link rel="canonical" href="${esc(SITE.url + (isHome ? '/' : `/${page.slug}/`))}"><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#0b2945">
  <meta property="og:type" content="website"><meta property="og:url" content="${esc(SITE.url + (isHome ? '/' : `/${page.slug}/`))}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc(SITE.portrait)}">
  <meta name="twitter:card" content="summary_large_image"><meta name="author" content="Michael Mulinge Kitivi portfolio project"><meta name="format-detection" content="telephone=no"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}">
  <link rel="icon" type="image/png" sizes="256x256" href="/assets/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/portfolio-v23.css"><script defer src="/assets/site.js"></script>
</head>
<body class="${isHome ? 'home-page' : 'interior-page page-' + page.slug}"><div class="scroll-progress" id="scroll-progress"></div><a class="skip-link" href="#main-content">Skip to content</a>
${header(isHome ? '' : page.slug)}
<main id="main-content">${isHome ? `${body}${photoGallery(slug)}` : `${interiorHero(page, index)}<div class="page-content">${body}</div>${photoGallery(slug)}`}</main>
${footer()}
</body></html>`;
}

export function buildPages() {
  const entries = [{ slug: '', page: { title: SITE.name, description: SITE.description }, home: true }, ...pages.map(p => ({ slug: p.slug, page: p, home: false }))];
  return entries.map((entry, index) => ({
    file: entry.slug ? `${entry.slug}/index.html` : 'index.html',
    html: renderPage(entry.page, index, entry.home)
  }));
}
