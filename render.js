export function renderProfile(profile) {
  document.querySelector('#brandMark').textContent = profile.brand;
  document.querySelector('#serial').textContent = profile.serial;
  document.querySelector('#topStatus').textContent = profile.status;
  document.querySelector('#eyebrow').textContent = profile.eyebrow;
  document.querySelector('#profileName').textContent = profile.name;
  document.querySelector('#profileSurname').textContent = profile.surname;
  document.querySelector('#profileRole').textContent = profile.role;
  document.querySelector('#profileTagline').textContent = profile.tagline;
  document.querySelector('#talkLink').href = `mailto:${profile.email}`;
  document.querySelector('#disc .disc-label span').textContent = '';
  document.querySelector('#footerCopyright').textContent = profile.footer;
}

export function renderTracklist(tracks, container) {
  container.innerHTML = tracks.map((track, index) => {
    const [englishTitle, chineseTitle] = track.title.split(' / ');
    return `<button class="track${index === 0 ? ' active' : ''}" type="button" data-track="${index}"><span class="track-index">${String(index + 1).padStart(2, '0')}</span><span><b>${englishTitle}</b><small>${chineseTitle}</small></span><span class="track-arrow">↗</span></button>`;
  }).join('');
}

function renderCover(track, variant, description) {
  const [englishTitle, chineseTitle] = track.title.split(' / ');
  return `<section class="chapter-cover chapter-cover--${variant}" data-reveal>
    <span class="chapter-cover-index">${track.code} <i> / 2026</i></span>
    <div class="chapter-cover-copy">
      <p class="chapter-overline">SIDE ${track.code.slice(0, 1)} · ${track.type}</p>
      <h2>${englishTitle}<span>${chineseTitle}</span></h2>
      <p class="chapter-description">${description}</p>
    </div>
    <span class="chapter-cover-mark" aria-hidden="true">${String(track.code.slice(-2))}</span>
    <span class="chapter-scroll-cue">SCROLL TO LISTEN <i>↓</i></span>
  </section>`;
}

function renderDetails(details) {
  return Array.isArray(details) ? `<ul>${details.map(detail => `<li>${detail}</li>`).join('')}</ul>` : details;
}

function renderEntries(track, variant) {
  return `<div class="chapter-entries chapter-entries--${variant}">${track.items.map(([date, title, role, description], index) => `
    <article class="chapter-entry" data-reveal style="--entry-index:${index}">
      <span class="chapter-entry-index">${String(index + 1).padStart(2, '0')}</span>
      <div class="chapter-entry-date">${date}</div>
      <div class="chapter-entry-copy">
        <h3>${title}</h3>
        <p class="chapter-entry-role">${role}</p>
        ${renderDetails(description)}
      </div>
    </article>`).join('')}</div>`;
}

function renderPortfolioImageButton(project, image, className, imageIndex, ariaLabel, loading = 'lazy', buttonText = 'OPEN / HIGH-RES ↗') {
  const hasGallery = Array.isArray(project.images);
  const preview = hasGallery ? image.preview : `assets/portfolio/previews/portfolio-${String(project.finalPage).padStart(2, '0')}.jpg`;
  const alt = hasGallery ? image.alt : `${project.title} — ${project.detail}`;
  const fetchPriority = loading === 'eager' ? 'high' : 'auto';
  const dataAttributes = hasGallery
    ? `data-gallery="${project.gallery}" data-gallery-index="${imageIndex}" data-gallery-title="${project.title}" data-preview="${image.preview}" data-full="${image.full}" data-download-name="${image.downloadName}"`
    : `data-image="${project.finalPage - 1}"`;
  return `<button class="portfolio-thumb ${className}" type="button" ${dataAttributes} aria-label="${ariaLabel}">
    <img src="${preview}" alt="${alt}" loading="${loading}" fetchpriority="${fetchPriority}" decoding="async">
    <span>${buttonText}</span>
  </button>`;
}

function renderPortfolioGallery(projects) {
  return `<div class="portfolio-gallery">${projects.map((project, index) => `
    <article class="portfolio-project" data-reveal style="--entry-index:${index}">
      <div class="portfolio-project-copy">
        <span class="portfolio-project-index">PROJECT ${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}</span>
        <h3>${project.title}</h3>
        <p>${project.detail}</p>
        <span class="portfolio-project-cue">SCROLL TO CONTINUE <b>↓</b></span>
      </div>
      <div class="portfolio-project-media">
        ${renderPortfolioImageButton(project, project.images?.[0], 'portfolio-project-cover', 0, `打开 ${project.title} 的高清作品`)}
        ${project.images ? `<div class="portfolio-project-image-rail">${project.images.slice(1).map((image, imageIndex) => renderPortfolioImageButton(project, image, 'portfolio-project-image-thumb', imageIndex + 1, `打开 ${project.title} 第 ${imageIndex + 2} 张作品`)).join('')}</div>` : ''}
      </div>
    </article>`).join('')}</div>`;
}

function renderFilmArtwork(kind) {
  const artwork = {
    profile: `<defs>
        <radialGradient id="profileCore"><stop stop-color="#fff5c7"/><stop offset=".08" stop-color="#ffd178"/><stop offset=".24" stop-color="#e87843" stop-opacity=".72"/><stop offset="1" stop-color="#321b16" stop-opacity="0"/></radialGradient>
        <radialGradient id="profileMoon" cx=".35" cy=".28"><stop stop-color="#fff1ce"/><stop offset=".28" stop-color="#d89a68"/><stop offset=".72" stop-color="#77432f"/><stop offset="1" stop-color="#241511"/></radialGradient>
        <linearGradient id="profileSmoke" x2="0" y2="1"><stop stop-color="#d99a63" stop-opacity=".02"/><stop offset=".5" stop-color="#a84f32" stop-opacity=".42"/><stop offset="1" stop-color="#321b16" stop-opacity=".02"/></linearGradient>
        <filter id="profileSoft"><feGaussianBlur stdDeviation="28"/></filter>
        <filter id="profileDistort" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".006 .035" numOctaves="3" seed="12" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="34"/></filter>
      </defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#140d0b"/><ellipse cx="720" cy="130" rx="830" ry="410" fill="url(#profileMoon)" opacity=".82"/><ellipse cx="720" cy="226" rx="760" ry="360" fill="#140d0b"/><path d="M-60 480C170 384 310 560 512 463s352-147 516-52 286 114 480 4" fill="none" stroke="url(#profileSmoke)" stroke-width="170" filter="url(#profileDistort)"/><circle cx="720" cy="530" r="22" fill="url(#profileCore)"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#140d0b"/><circle cx="720" cy="455" r="390" fill="url(#profileCore)"/><g fill="none" filter="url(#profileDistort)"><ellipse cx="720" cy="470" rx="630" ry="310" stroke="#743a2a" stroke-width="72" opacity=".58"/><ellipse cx="720" cy="464" rx="545" ry="270" stroke="#c26b3e" stroke-width="28" opacity=".44"/><ellipse cx="720" cy="470" rx="440" ry="218" stroke="#f4b474" stroke-width="3" opacity=".64"/><ellipse cx="720" cy="470" rx="330" ry="162" stroke="#ffe0a2" stroke-width="2" opacity=".34"/></g><circle cx="720" cy="455" r="85" fill="#ffb663" opacity=".2" filter="url(#profileSoft)"/><circle cx="720" cy="455" r="12" fill="#fff5c7"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#140d0b"/><rect width="1440" height="900" fill="url(#profileCore)" opacity=".42"/><path d="M0 548Q188 464 382 532T760 526 1120 480 1440 516V900H0Z" fill="#48231f"/><path d="M0 632Q218 515 444 603t450-13 546-22v332H0Z" fill="#9a4f3d"/><path d="M0 702Q256 581 490 685t452-8 498-22v245H0Z" fill="#351d1b"/><ellipse cx="966" cy="656" rx="282" ry="64" fill="#382423"/><ellipse cx="966" cy="644" rx="250" ry="42" fill="#70907a"/><ellipse cx="966" cy="644" rx="212" ry="24" fill="#94b7a0" opacity=".72"/><path d="M966 639v-176m0 48q-83-86-143-70 46 69 143 83m0-60q73-95 137-84-30 76-137 98" fill="none" stroke="#6b4a39" stroke-width="13" stroke-linecap="round"/><path d="M964 470q-66-60-122-48m125 73q58-71 112-66" fill="none" stroke="#758b5f" stroke-width="10" stroke-linecap="round"/><circle cx="966" cy="634" r="13" fill="#f3c978"/><g fill="#e7c77f"><circle cx="267" cy="231" r="3"/><circle cx="1095" cy="198" r="2"/><circle cx="1268" cy="348" r="3"/></g></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#140d0b"/><rect width="1440" height="900" fill="url(#profileCore)" opacity=".48"/><path d="M0 482Q234 396 454 470t432-7 554-17V900H0Z" fill="#b56a54"/><path d="M0 576Q212 470 442 559t455-4 543-26v371H0Z" fill="#71382f"/><path d="M0 690Q270 540 528 661t458-4 454-35v278H0Z" fill="#3c2220"/><path d="M0 784Q256 684 512 774t456-4 472-23v149H0Z" fill="#211614"/><ellipse cx="902" cy="675" rx="376" ry="84" fill="#30201d"/><ellipse cx="902" cy="660" rx="339" ry="56" fill="#8bb4a0"/><ellipse cx="902" cy="655" rx="288" ry="32" fill="#b3d2b7"/><path d="M1120 647V290m0 96q-105-123-193-96 67 95 193 116m0-79q105-121 194-91-46 97-194 128" fill="none" stroke="#73513b" stroke-width="18" stroke-linecap="round"/><path d="M1118 391q-83-89-163-90m171 58q81-86 157-76" fill="none" stroke="#7d9867" stroke-width="14" stroke-linecap="round"/><circle cx="902" cy="651" r="18" fill="#f4d184"/><g fill="#f3dba7" opacity=".72"><circle cx="330" cy="256" r="3"/><circle cx="710" cy="186" r="2"/><circle cx="1312" cy="306" r="3"/></g></g>`,
    education: `<defs>
        <linearGradient id="educationSky" x2="0" y2="1"><stop stop-color="#061421"/><stop offset=".55" stop-color="#102c4a"/><stop offset="1" stop-color="#07111d"/></linearGradient>
        <linearGradient id="educationPaper" x2=".12" y2="1"><stop stop-color="#f4fbff"/><stop offset=".58" stop-color="#c5ddec"/><stop offset="1" stop-color="#718ba6"/></linearGradient>
        <linearGradient id="educationPage" x2="1" y2=".8"><stop stop-color="#f8fcff"/><stop offset=".72" stop-color="#bfd4e4"/><stop offset="1" stop-color="#68839c"/></linearGradient>
        <linearGradient id="educationCover" x2="0" y2="1"><stop stop-color="#3976a3"/><stop offset=".5" stop-color="#153c61"/><stop offset="1" stop-color="#071a2c"/></linearGradient>
        <filter id="educationShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="url(#educationSky)"/><path d="M0 706Q336 598 720 710t720-2V900H0Z" fill="#0b2035"/><ellipse cx="720" cy="710" rx="430" ry="48" fill="#020812" opacity=".68" filter="url(#educationShadow)"/><path d="M356 582q175-104 364 0 189-104 364 0l-20 142q-176-76-344 10-172-86-344-10Z" fill="url(#educationCover)" stroke="#8bb4d3" stroke-opacity=".72" stroke-width="4"/><path d="M720 586v154" stroke="#d9e8f4" stroke-opacity=".65" stroke-width="5"/><path d="M396 582q168-86 324 0 166-86 325 0" fill="none" stroke="#eaf4fb" stroke-opacity=".82" stroke-width="8"/><g fill="#b9d8ec" opacity=".7"><circle cx="292" cy="270" r="2"/><circle cx="1052" cy="210" r="3"/><circle cx="1186" cy="450" r="2"/><circle cx="205" cy="530" r="2"/></g></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="url(#educationSky)"/><path d="M0 720Q350 611 720 717t720 0V900H0Z" fill="#0a1a2c"/><ellipse cx="720" cy="684" rx="466" ry="62" fill="#020812" opacity=".8" filter="url(#educationShadow)"/><path d="M720 646Q548 530 332 430q-20 102 21 207 154-8 367 89Z" fill="url(#educationPage)" stroke="#eff8ff" stroke-width="4"/><path d="M720 646Q887 530 1106 430q20 102-21 207-154-8-365 89Z" fill="url(#educationPaper)" stroke="#f8fcff" stroke-width="4"/><path d="M720 646v118" stroke="#3a5b78" stroke-width="11"/><g fill="none" stroke="#577797" stroke-opacity=".52" stroke-width="3"><path d="M410 490q130-54 252 8M395 528q138-45 264 16M382 567q145-35 276 21M765 500q119-69 255-15M764 540q129-57 274-10M765 580q139-43 267-4"/></g><path d="M720 646Q540 460 284 378" fill="none" stroke="#d8e7f2" stroke-width="8" opacity=".55"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="url(#educationSky)"/><path d="M0 735Q370 610 720 720t720 0V900H0Z" fill="#0a1a2c"/><path d="M720 680Q522 540 300 390q35-95 139-119 96 138 281 282Z" fill="url(#educationPage)" stroke="#f7fcff" stroke-width="5"/><path d="M720 680Q910 544 1152 410q8 121-70 221-176-3-362 98Z" fill="url(#educationPaper)" stroke="#f7fcff" stroke-width="5"/><path d="M438 287q134 89 282 393" fill="none" stroke="#5b7a99" stroke-opacity=".62" stroke-width="4"/><path d="M720 680Q510 500 190 415M720 680Q970 475 1230 420" fill="none" stroke="#b8d2e6" stroke-opacity=".28" stroke-width="2"/><g stroke="#7193b0" stroke-opacity=".55" stroke-width="3"><path d="M350 469q127 8 250 71M390 512q119 8 230 66M790 608q136-80 270-91M793 645q125-70 253-77"/></g><g fill="#d9edf9" opacity=".8"><circle cx="235" cy="318" r="3"/><circle cx="1128" cy="268" r="2"/><circle cx="1008" cy="185" r="3"/><circle cx="308" cy="602" r="2"/></g></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="url(#educationSky)"/><path d="M0 666Q310 520 720 674t720-8V900H0Z" fill="#0c3150"/><path d="M0 744Q340 644 720 750t720-3V900H0Z" fill="#071624"/><path d="M720 648Q541 560 352 510q153 4 368 93 219-89 368-93-186 54-368 138Z" fill="url(#educationPaper)" stroke="#f3f9ff" stroke-width="4"/><path d="M0 666Q310 520 720 674t720-8" fill="none" stroke="#a9d8f3" stroke-opacity=".82" stroke-width="6"/><path d="M720 676v118M320 770q190-88 400 12 211-99 401-12" fill="none" stroke="#dceefa" stroke-opacity=".5" stroke-width="3"/><g fill="none" stroke="#8ec4e6" stroke-opacity=".42"><path d="M146 540q230-152 432-39M1030 500q162-104 285 6M268 398q132-95 252-53M925 359q137-93 256-19"/></g><circle cx="720" cy="456" r="8" fill="#f3fbff"/></g>`,
    work: `<defs>
        <radialGradient id="workGlow"><stop stop-color="#ffd893" stop-opacity=".86"/><stop offset=".28" stop-color="#b87549" stop-opacity=".32"/><stop offset="1" stop-color="#0b1717" stop-opacity="0"/></radialGradient>
        <linearGradient id="workPetal" x2=".18" y2="1"><stop stop-color="#f4d6a5"/><stop offset=".32" stop-color="#bc815b"/><stop offset=".74" stop-color="#75513f"/><stop offset="1" stop-color="#263b35"/></linearGradient>
        <linearGradient id="workPetalLight" x2=".85" y2=".9"><stop stop-color="#f7e0b4"/><stop offset=".45" stop-color="#d29a6b"/><stop offset="1" stop-color="#654638"/></linearGradient>
      </defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#0a1413"/><ellipse cx="720" cy="510" rx="510" ry="390" fill="url(#workGlow)"/><path d="M720 836V511" stroke="#7d9a74" stroke-width="13"/><path d="M715 706q-135-110-242-54 91 127 242 110m9-152q131-113 248-48-84 131-248 114" fill="#4e6850" stroke="#91a279" stroke-width="3"/><g fill="url(#workPetal)" stroke="#e6c18d" stroke-opacity=".72" stroke-width="3"><path d="M720 520C652 435 655 312 720 225c65 87 68 210 0 295Z"/><path d="M720 520C652 435 655 312 720 225c65 87 68 210 0 295Z" transform="rotate(58 720 520)"/><path d="M720 520C652 435 655 312 720 225c65 87 68 210 0 295Z" transform="rotate(-58 720 520)"/></g><circle cx="720" cy="500" r="35" fill="#e9b86f"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#0a1413"/><circle cx="720" cy="470" r="420" fill="url(#workGlow)"/><path d="M720 850V488" stroke="#829c72" stroke-width="14"/><path d="M714 720q-159-149-288-66 105 153 285 127m9-167q158-143 296-56-99 153-296 126" fill="#405f4d" stroke="#a2ad7c" stroke-width="3"/><g fill="url(#workPetal)" stroke="#f0d7a8" stroke-opacity=".82" stroke-width="4"><path d="M720 535C620 441 600 284 720 170c120 114 100 271 0 365Z"/><path d="M720 535C622 443 635 326 720 250c98 82 92 197 0 285Z" transform="rotate(67 720 535)"/><path d="M720 535C622 443 635 326 720 250c98 82 92 197 0 285Z" transform="rotate(-67 720 535)"/></g><g fill="none" stroke="#ffe8b5" stroke-opacity=".62" stroke-width="3"><path d="M720 522 720 216m0 306 162-196m-162 196L558 326"/></g><circle cx="720" cy="500" r="44" fill="#efc775"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#0a1413"/><circle cx="720" cy="445" r="475" fill="url(#workGlow)"/><path d="M720 860V476" stroke="#879d70" stroke-width="14"/><path d="M715 722q-160-137-292-63 106 151 289 124m15-124q161-139 293-61-102 151-293 124" fill="#405f4d" stroke="#a7b283" stroke-width="3"/><g fill="url(#workPetal)" stroke="#f1d8ae" stroke-width="4"><path d="M720 508C607 415 580 258 720 130c140 128 113 285 0 378Z"/><path d="M720 508C607 415 580 258 720 130c140 128 113 285 0 378Z" transform="rotate(90 720 508)"/><path d="M720 508C607 415 580 258 720 130c140 128 113 285 0 378Z" transform="rotate(180 720 508)"/><path d="M720 508C607 415 580 258 720 130c140 128 113 285 0 378Z" transform="rotate(270 720 508)"/></g><g fill="none" stroke="#fff0cc" stroke-opacity=".55" stroke-width="3"><path d="M720 492 720 169m0 323 272-172m-272 172 272 173m-272-173-271-172m271 172-1 319"/></g><circle cx="720" cy="492" r="61" fill="url(#workPetalLight)" stroke="#ffe6aa" stroke-width="4"/><g fill="#fff0bd"><circle cx="720" cy="466" r="8"/><circle cx="743" cy="488" r="7"/><circle cx="719" cy="512" r="8"/><circle cx="697" cy="489" r="7"/></g></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#0a1413"/><circle cx="720" cy="430" r="540" fill="url(#workGlow)"/><g fill="none" stroke="#a6ad82" stroke-opacity=".34"><circle cx="720" cy="460" r="375" stroke-width="2"/><circle cx="720" cy="460" r="430" stroke-width="1"/><circle cx="720" cy="460" r="485" stroke-width="1"/></g><g fill="url(#workPetalLight)" stroke="#f4d8a6" stroke-width="5"><path d="M720 492C574 414 526 250 720 98c194 152 146 316 0 394Z"/><path d="M720 492C574 414 526 250 720 98c194 152 146 316 0 394Z" transform="rotate(90 720 492)"/><path d="M720 492C574 414 526 250 720 98c194 152 146 316 0 394Z" transform="rotate(180 720 492)"/><path d="M720 492C574 414 526 250 720 98c194 152 146 316 0 394Z" transform="rotate(270 720 492)"/></g><circle cx="720" cy="492" r="83" fill="#edc47a" stroke="#fff1c8" stroke-width="5"/><g fill="none" stroke="#fff1cf" stroke-width="3" opacity=".72"><path d="M720 418v-264m45 339 209-168m-284 168L481 325m239 242v210m73-230 227 144m-373-144L420 468"/></g></g>`,
    research: `<defs>
        <linearGradient id="researchSpace" x2="0" y2="1"><stop stop-color="#071323"/><stop offset=".5" stop-color="#102b4c"/><stop offset="1" stop-color="#06101d"/></linearGradient>
        <radialGradient id="researchNebula"><stop stop-color="#3286c8" stop-opacity=".42"/><stop offset=".56" stop-color="#244a9a" stop-opacity=".2"/><stop offset="1" stop-color="#071323" stop-opacity="0"/></radialGradient>
        <radialGradient id="crystalPlanet" cx=".32" cy=".23" r=".82"><stop stop-color="#effaff"/><stop offset=".12" stop-color="#9de4f4"/><stop offset=".34" stop-color="#3d93ca"/><stop offset=".68" stop-color="#1e4f91"/><stop offset="1" stop-color="#07172c"/></radialGradient>
        <radialGradient id="garmentPlanet" cx=".3" cy=".24" r=".84"><stop stop-color="#f1e4c4"/><stop offset=".15" stop-color="#a8d7e8"/><stop offset=".4" stop-color="#477fb0"/><stop offset=".74" stop-color="#213f78"/><stop offset="1" stop-color="#08172c"/></radialGradient>
        <filter id="planetAura" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="35"/></filter>
        <filter id="planetTexture"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="9" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="16"/></filter>
      </defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="url(#researchSpace)"/><ellipse cx="720" cy="426" rx="790" ry="360" fill="url(#researchNebula)"/><g fill="#d8f0ff"><circle cx="82" cy="190" r="2"/><circle cx="234" cy="348" r="2"/><circle cx="1105" cy="156" r="3"/><circle cx="1290" cy="365" r="2"/><circle cx="1020" cy="720" r="2"/><circle cx="340" cy="744" r="2"/><circle cx="864" cy="240" r="2"/></g><g fill="none" stroke="#63a6d4" stroke-opacity=".24"><ellipse cx="720" cy="448" rx="620" ry="220" transform="rotate(-13 720 448)" stroke-width="2"/><ellipse cx="720" cy="448" rx="700" ry="288" transform="rotate(14 720 448)" stroke-width="1"/></g><path d="M0 680q360-88 720 0t720 0" fill="none" stroke="#4789bb" stroke-opacity=".22" stroke-width="2"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="url(#researchSpace)"/><ellipse cx="700" cy="430" rx="810" ry="410" fill="url(#researchNebula)"/><g fill="#e0f1ff"><circle cx="142" cy="250" r="2"/><circle cx="398" cy="124" r="2"/><circle cx="1160" cy="248" r="2"/><circle cx="1290" cy="645" r="3"/><circle cx="868" cy="760" r="2"/></g><g fill="none" stroke="#74bce6" stroke-opacity=".28"><ellipse cx="720" cy="440" rx="580" ry="300" transform="rotate(-18 720 440)" stroke-width="2"/><ellipse cx="720" cy="440" rx="420" ry="196" transform="rotate(13 720 440)" stroke-width="1"/></g><path d="M-70 602q390-140 740 0t845-18" fill="none" stroke="#b0e5f7" stroke-opacity=".4" stroke-width="3"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="url(#researchSpace)"/><ellipse cx="738" cy="440" rx="800" ry="410" fill="url(#researchNebula)"/><g fill="#d8f0ff"><circle cx="182" cy="180" r="3"/><circle cx="370" cy="636" r="2"/><circle cx="952" cy="154" r="2"/><circle cx="1234" cy="451" r="2"/><circle cx="1060" cy="723" r="3"/></g><g fill="none" stroke="#8fd0ed" stroke-opacity=".31"><ellipse cx="720" cy="430" rx="680" ry="250" transform="rotate(11 720 430)" stroke-width="2"/><ellipse cx="720" cy="430" rx="502" ry="184" transform="rotate(-20 720 430)" stroke-width="1"/></g><path d="M0 735q354-106 720 0t720-10" fill="none" stroke="#4a91c6" stroke-opacity=".28" stroke-width="3"/></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="url(#researchSpace)"/><ellipse cx="720" cy="420" rx="740" ry="390" fill="url(#researchNebula)"/><g fill="#eaf7ff"><circle cx="128" cy="408" r="2"/><circle cx="300" cy="188" r="2"/><circle cx="554" cy="754" r="3"/><circle cx="980" cy="168" r="2"/><circle cx="1268" cy="310" r="2"/><circle cx="1140" cy="704" r="2"/></g><g fill="none" stroke="#8bc9e9" stroke-opacity=".4"><ellipse cx="720" cy="438" rx="626" ry="302" transform="rotate(-11 720 438)" stroke-width="3"/><ellipse cx="720" cy="438" rx="474" ry="215" transform="rotate(18 720 438)" stroke-width="1"/></g><path d="M-20 615q354-90 740 0t740-4" fill="none" stroke="#c6efff" stroke-opacity=".42" stroke-width="3"/></g>
      <g data-orbit-planet="crystal" transform="translate(-270 430) scale(.42)"><circle r="286" fill="#41a7db" opacity=".22" filter="url(#planetAura)"/><ellipse rx="330" ry="103" transform="rotate(-20)" fill="none" stroke="#a5e8fb" stroke-opacity=".65" stroke-width="5"/><ellipse rx="310" ry="72" transform="rotate(16)" fill="none" stroke="#588fbd" stroke-opacity=".6" stroke-width="3"/><circle r="220" fill="url(#crystalPlanet)" filter="url(#planetTexture)" stroke="#d7f6ff" stroke-opacity=".76" stroke-width="4"/><path d="M-162-100-50-206 5-66-58 82-184 35Zm91-82 93-20 68 98-102 44ZM4 44l135-92 83 105-132 92Z" fill="#c6f4ff" fill-opacity=".26" stroke="#d7f4ff" stroke-opacity=".54" stroke-width="3"/><path d="M-136-25q54-106 118-74t123-36m-204 194q83-55 189-47" fill="none" stroke="#ecfbff" stroke-opacity=".5" stroke-width="5"/><circle cx="-88" cy="-106" r="18" fill="#f1fdff" opacity=".74"/></g>
      <g data-orbit-planet="garment" transform="translate(1620 430) scale(.38)"><circle r="286" fill="#428fc6" opacity=".2" filter="url(#planetAura)"/><ellipse rx="342" ry="112" transform="rotate(22)" fill="none" stroke="#d3f0ff" stroke-opacity=".62" stroke-width="5"/><ellipse rx="306" ry="72" transform="rotate(-14)" fill="none" stroke="#6eaed0" stroke-opacity=".68" stroke-width="3"/><circle r="220" fill="url(#garmentPlanet)" filter="url(#planetTexture)" stroke="#e0f3ff" stroke-opacity=".78" stroke-width="4"/><path d="M-188-95q86-83 150-19t82-17q44-55 137 20M-172 44q111-93 183-19 62 63 161-3M-112 168q96-79 195-27" fill="none" stroke="#c1e4f0" stroke-opacity=".6" stroke-width="13"/><path d="M-212-12q93-133 191-112m21 189q104 83 195 13" fill="none" stroke="#fbf0d5" stroke-opacity=".7" stroke-width="4"/><circle cx="104" cy="-114" r="20" fill="#fff2d6" opacity=".84"/></g>`,
    portfolio: `<defs><radialGradient id="portfolioGlow"><stop stop-color="#8ecde3" stop-opacity=".36"/><stop offset=".5" stop-color="#285d91" stop-opacity=".2"/><stop offset="1" stop-color="#07111e" stop-opacity="0"/></radialGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#07111e"/><ellipse cx="720" cy="420" rx="820" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#dab987" stroke-opacity=".28" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#a9d8e8" stroke-opacity=".2" stroke-width="1"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#07111e"/><ellipse cx="720" cy="420" rx="820" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#8ecde3" stroke-opacity=".3" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#dab987" stroke-opacity=".2" stroke-width="1"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#07111e"/><ellipse cx="720" cy="420" rx="820" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#dab987" stroke-opacity=".3" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#8ecde3" stroke-opacity=".2" stroke-width="1"/></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#07111e"/><ellipse cx="720" cy="420" rx="820" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#8ecde3" stroke-opacity=".3" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#dab987" stroke-opacity=".2" stroke-width="1"/></g>
      <g class="film-frame film-frame--4"><rect width="1440" height="900" fill="#07111e"/><ellipse cx="720" cy="420" rx="820" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#dab987" stroke-opacity=".3" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#8ecde3" stroke-opacity=".2" stroke-width="1"/></g>
      <g class="film-frame film-frame--5"><rect width="1440" height="900" fill="#07111e"/><ellipse cx="720" cy="420" rx="820" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#8ecde3" stroke-opacity=".3" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#dab987" stroke-opacity=".2" stroke-width="1"/></g>`,
    skills: `<defs><radialGradient id="skillsCore"><stop stop-color="#ffff96"/><stop offset=".3" stop-color="#ff804e"/><stop offset="1" stop-color="#2b328c" stop-opacity="0"/></radialGradient><radialGradient id="skillsBackdrop" cx=".53" cy=".38" r=".85"><stop stop-color="#18345d"/><stop offset=".56" stop-color="#0d1e39"/><stop offset="1" stop-color="#071421"/></radialGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#1e0d0c"/><circle class="skills-ring-pulse" cx="720" cy="420" r="300" fill="none" stroke="#2b328c" stroke-width="90"/><g class="skills-stars" fill="#116dff"><path d="m250 180 35 90 95 5-75 58 26 93-81-53-81 53 26-93-75-58 95-5Z"/><path d="m1100 260 25 65 70 4-55 43 19 68-59-39-59 39 19-68-55-43 70-4Z"/></g></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#2b328c"/><circle class="skills-core-glow" cx="720" cy="420" r="390" fill="url(#skillsCore)"/><g class="skills-stars" fill="#ffff96" opacity=".8"><circle cx="280" cy="250" r="8"/><circle cx="1150" cy="200" r="8"/><circle cx="390" cy="650" r="8"/><circle cx="1080" cy="690" r="8"/></g><path class="skills-waveform" d="M0 720Q360 620 720 720T1440 720" fill="none" stroke="#116dff" stroke-width="12"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#091a2b"/><circle class="skills-core-glow" cx="720" cy="430" r="410" fill="url(#skillsCore)"/><g class="skills-orbit-rings skills-orbit-rings--frame2" fill="none" stroke="#6ea9ca" stroke-opacity=".62"><ellipse cx="720" cy="438" rx="470" ry="260" transform="rotate(-18 720 438)" stroke-width="3"/><ellipse cx="720" cy="438" rx="354" ry="191" transform="rotate(16 720 438)" stroke-width="2"/></g><path class="skills-waveform" d="M0 690q360-112 720 0t720 0" fill="none" stroke="#5ca5cf" stroke-opacity=".48" stroke-width="3"/><g class="skills-gold-wave" fill="none" stroke="#f1c47b" stroke-width="12" stroke-linecap="round"><path d="M489 501q63-96 128 0t128 0 128 0 128 0"/><path d="M508 547q65-83 130 0t130 0 130 0 90-8"/></g><circle class="skills-core-pulse" cx="720" cy="443" r="62" fill="#b6e4ef" fill-opacity=".7" stroke="#fff0c3" stroke-width="3"/></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#071421"/><circle class="skills-core-glow" cx="720" cy="410" r="462" fill="url(#skillsCore)"/><g class="skills-orbit-rings skills-orbit-rings--frame3" fill="none" stroke="#90c8df" stroke-opacity=".55"><ellipse cx="720" cy="436" rx="580" ry="286" transform="rotate(-14 720 436)" stroke-width="2"/><ellipse cx="720" cy="436" rx="456" ry="212" transform="rotate(17 720 436)" stroke-width="2"/></g><g class="skills-core-pulse"><circle cx="720" cy="425" r="176" fill="#183d59" stroke="#dfc089" stroke-width="4"/><circle cx="720" cy="425" r="138" fill="url(#skillsCore)"/><path d="M720 274v304M569 425h302M613 318l214 214m0-214L613 532" stroke="#f2d293" stroke-opacity=".72" stroke-width="3"/></g></g>`,
    contact: `<defs><radialGradient id="contactGlow"><stop stop-color="#f3d9a0" stop-opacity=".78"/><stop offset=".32" stop-color="#548db2" stop-opacity=".28"/><stop offset="1" stop-color="#071421" stop-opacity="0"/></radialGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#071421"/><ellipse cx="720" cy="450" rx="610" ry="350" fill="url(#contactGlow)"/><g fill="none" stroke="#83bdd8" stroke-opacity=".58"><ellipse cx="720" cy="470" rx="520" ry="230" transform="rotate(-12 720 470)" stroke-width="2"/><ellipse cx="720" cy="470" rx="420" ry="180" transform="rotate(14 720 470)" stroke-width="1"/></g><path d="M0 462h260l74-85 96 172 102-118 79 52h220l78-80 104 138 85-79h342" fill="none" stroke="#d9e8ed" stroke-opacity=".72" stroke-width="4"/><circle cx="720" cy="458" r="11" fill="#f5d992"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#071421"/><ellipse cx="720" cy="430" rx="770" ry="470" fill="url(#contactGlow)"/><circle cx="720" cy="430" r="260" fill="none" stroke="#b0d8e5" stroke-opacity=".35" stroke-width="2"/><circle cx="720" cy="430" r="205" fill="none" stroke="#e7d09c" stroke-opacity=".64" stroke-width="3"/><path d="M520 414q200-165 400 0v226q-200-157-400 0Z" fill="#183b55" stroke="#d9e8ed" stroke-opacity=".76" stroke-width="4"/><path d="M520 414 720 582l200-168M720 582v198" fill="none" stroke="#f0d9a6" stroke-width="4"/><circle cx="720" cy="430" r="17" fill="#fff5d4"/><g fill="#d7f1f8" opacity=".78"><circle cx="300" cy="270" r="3"/><circle cx="1110" cy="230" r="2"/><circle cx="1040" cy="677" r="3"/><circle cx="392" cy="686" r="2"/></g></g>`
  };
  const preservedProfile = artwork.profile.split('<g class="film-frame film-frame--2">')[0];
  const desertFrames = `<defs>
      <linearGradient id="oasisDune" x2="0" y2="1"><stop stop-color="#b97053"/><stop offset="1" stop-color="#4a2421"/></linearGradient>
      <linearGradient id="oasisWater" x2="0" y2="1"><stop stop-color="#a8bf9c"/><stop offset=".55" stop-color="#607f73"/><stop offset="1" stop-color="#345c58"/></linearGradient>
    </defs>
    <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#180e0c"/><circle cx="1050" cy="250" r="220" fill="url(#profileCore)" opacity=".55"/><path d="M0 516Q250 420 476 508t472-2 492-26V900H0Z" fill="#74382c"/><path d="M0 616Q250 500 514 600t446-4 480-26V900H0Z" fill="url(#oasisDune)"/><path d="M0 724Q255 608 514 710t438-6 488-23V900H0Z" fill="#291817"/><ellipse cx="966" cy="666" rx="244" ry="62" fill="#241615"/><ellipse cx="966" cy="652" rx="211" ry="37" fill="url(#oasisWater)"/><ellipse cx="966" cy="647" rx="166" ry="19" fill="#bacb9e" opacity=".58"/><path d="M966 648V470m0 54q-76-79-133-66 44 61 133 78m0-52q65-86 124-75-28 68-124 89" fill="none" stroke="#67472f" stroke-width="12" stroke-linecap="round"/><path d="M966 486q-63-55-115-44m119 64q56-64 107-57" fill="none" stroke="#718454" stroke-width="9" stroke-linecap="round"/><circle cx="966" cy="645" r="11" fill="#f3cb79"/><g fill="#e8c37e" opacity=".65"><circle cx="250" cy="241" r="3"/><circle cx="1160" cy="194" r="2"/><circle cx="1326" cy="364" r="3"/></g></g>
    <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#170e0d"/><circle cx="1080" cy="227" r="256" fill="url(#profileCore)" opacity=".62"/><path d="M0 485Q230 387 477 474t469-5 494-26V900H0Z" fill="#c17a5d"/><path d="M0 584Q250 454 508 566t444-4 488-28V900H0Z" fill="#824437"/><path d="M0 700Q247 563 502 690t450-5 488-26V900H0Z" fill="#38201e"/><path d="M0 800Q248 680 509 792t443-4 488-27v139H0Z" fill="#211614"/><ellipse cx="888" cy="676" rx="354" ry="78" fill="#291a18"/><ellipse cx="888" cy="660" rx="318" ry="48" fill="url(#oasisWater)"/><ellipse cx="888" cy="654" rx="254" ry="26" fill="#c4d2a4" opacity=".68"/><path d="M1092 649V323m0 76q-94-109-174-85 61 83 174 104m0-70q91-106 164-79-42 84-164 111" fill="none" stroke="#765039" stroke-width="16" stroke-linecap="round"/><path d="M1090 380q-76-76-148-73m154 49q75-75 144-66" fill="none" stroke="#7f925f" stroke-width="12" stroke-linecap="round"/><g fill="#f1d49a" opacity=".74"><circle cx="337" cy="266" r="3"/><circle cx="690" cy="190" r="2"/><circle cx="1303" cy="322" r="3"/></g></g>`;
  artwork.profile = `${preservedProfile}${desertFrames}`;
  artwork.education = `<defs>
      <linearGradient id="educationSky" x2="0" y2="1"><stop stop-color="#74a6c2"/><stop offset=".52" stop-color="#f2c879"/><stop offset="1" stop-color="#cc7c77"/></linearGradient>
      <linearGradient id="educationPage" x2=".12" y2="1"><stop stop-color="#fff8d8"/><stop offset=".58" stop-color="#efdfb5"/><stop offset="1" stop-color="#c59d67"/></linearGradient>
      <linearGradient id="educationCover" x2=".8" y2="1"><stop stop-color="#466b83"/><stop offset=".55" stop-color="#294459"/><stop offset="1" stop-color="#182b3c"/></linearGradient>
      <linearGradient id="educationGold"><stop stop-color="#fff0b0"/><stop offset=".52" stop-color="#d7a747"/><stop offset="1" stop-color="#9d7135"/></linearGradient>
      <filter id="educationShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="20"/></filter>
    </defs>
    <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="url(#educationSky)"/><circle cx="1134" cy="206" r="96" fill="#fff0b7" opacity=".8"/><path d="M0 673Q306 560 590 652t432-4 418-16V900H0Z" fill="#995359"/><path d="M0 739Q288 650 585 725t434-3 421-17V900H0Z" fill="#504050"/><ellipse cx="720" cy="718" rx="435" ry="58" fill="#2b2330" opacity=".55" filter="url(#educationShadow)"/><path d="m384 535 326-58 347 64-337 77Z" fill="#e9c977" stroke="#ffedb4" stroke-width="5"/><path d="m398 530 311-54v174l-301-49Z" fill="url(#educationCover)" stroke="#d7af5f" stroke-width="5"/><path d="m709 476 331 62-8 168-323-56Z" fill="#304d63" stroke="#d7af5f" stroke-width="5"/><path d="m421 539 275-47v139l-267-43Zm307-48 287 54-7 130-280-49Z" fill="url(#educationPage)" stroke="#fff4cc" stroke-width="3"/><path d="m432 562 256-43m-250 60 250-40m-242 57 241-37m55-39 257 51m-256-31 253 49m-252-28 251 47" fill="none" stroke="#a29c87" stroke-opacity=".48" stroke-width="2"/><path d="M709 477v173" stroke="url(#educationGold)" stroke-width="9"/><path d="M715 646q28 20 52 5" fill="none" stroke="#d5aa55" stroke-width="5"/></g>
    <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="url(#educationSky)"/><circle cx="1134" cy="206" r="88" fill="#fff0b7" opacity=".72"/><path d="M0 733Q360 604 720 721t720 0V900H0Z" fill="#55414e"/><ellipse cx="720" cy="705" rx="472" ry="60" fill="#2b2330" opacity=".6" filter="url(#educationShadow)"/><path d="M720 650Q541 526 351 454L378 671Q549 650 720 756Z" fill="url(#educationPage)" stroke="#fff4d2" stroke-width="5"/><path d="M720 650Q899 526 1089 454L1062 671Q891 650 720 756Z" fill="url(#educationPage)" stroke="#fff4d2" stroke-width="5"/><path d="M720 650v106" stroke="#41546a" stroke-width="14"/><path d="M720 650Q540 526 351 454m369 196q180-124 369-196" fill="none" stroke="#d8ae5b" stroke-width="5"/><g fill="none" stroke="#9c998b" stroke-opacity=".52" stroke-width="3"><path d="M405 497q137 18 280 116M396 529q136 17 288 117M389 560q145 15 300 119M754 612q145-94 281-115M754 643q152-94 273-116M754 673q147-89 265-113"/></g><path d="M719 649v108" stroke="#b48b48" stroke-width="4"/></g>
    <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="url(#educationSky)"/><circle cx="1134" cy="206" r="88" fill="#fff0b7" opacity=".72"/><path d="M0 744Q347 617 720 733t720 0V900H0Z" fill="#51404d"/><path d="M720 688Q529 537 339 439q20 189 68 247 160-17 313 78Z" fill="url(#educationPage)" stroke="#fff4d2" stroke-width="5"/><path d="M720 688Q911 537 1101 439q-20 189-68 247-160-17-313 78Z" fill="url(#educationPage)" stroke="#fff4d2" stroke-width="5"/><path d="M720 688v72" stroke="#41546a" stroke-width="13"/><path d="M378 467q160 30 330 145m-318-111q154 29 318 140m-311-107q151 27 304 135m344-53q151-95 315-121m-312 156q155-95 305-119" fill="none" stroke="#9b9686" stroke-opacity=".52" stroke-width="3"/><path d="M357 440q176 32 363 164m364-164q-176 33-364 164" fill="none" stroke="url(#educationGold)" stroke-width="6"/><path d="M720 693q-22-17-44 0t-44 0m88 0q25-16 50 0t50 0" fill="none" stroke="#bd9650" stroke-width="3"/></g>
    <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="url(#educationSky)"/><circle cx="1134" cy="206" r="88" fill="#fff0b7" opacity=".68"/><path d="M0 738Q344 611 720 729t720-1V900H0Z" fill="#51404d"/><path d="M720 643Q544 539 370 495q150 6 350 82 204-76 350-82-176 45-350 150Z" fill="url(#educationPage)" stroke="#fff3cd" stroke-width="5"/><path d="M720 644Q538 558 370 538m350 106q184-86 350-106" fill="none" stroke="#c09a55" stroke-width="5"/><path d="M720 644v112" stroke="#41546a" stroke-width="12"/><path d="M422 543q130 9 250 64m-230-36q120 11 230 61m113-24q126-50 230-61m-220 85q110-46 206-54" fill="none" stroke="#9f9989" stroke-opacity=".52" stroke-width="3"/><path d="M720 645v-127" stroke="#d5ac56" stroke-width="6"/><path d="M722 520q16 13 0 30" fill="none" stroke="#b57965" stroke-width="5"/></g>`;
  const swimmer = (className, x, y, range, phase, direction, scale, shape) =>
    `<g class="${className}" data-swim-creature data-swim-x="${x}" data-swim-y="${y}" data-swim-range="${range}" data-swim-phase="${phase}" data-swim-direction="${direction}" data-swim-scale="${scale}">${shape}</g>`;
  const sharkMarkup = swimmer('research-shark', .34, 560, .13, 1.1, 1, .72, `
    <path d="M-106 0-152-34-143-3-158 24-108 12Q-61 36-8 22L20 58 45 24Q91 20 132 0 92-23 47-26L20-68-2-27Q-61-37-106 0Z" fill="#466a81" stroke="#b3c9c0" stroke-opacity=".48" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-43 17Q21 27 91 8 57 34-18 25Z" fill="#b9c9b9" fill-opacity=".72"/>
    <path d="M51-9v21m12-23v24m12-23v22" stroke="#24364b" stroke-opacity=".75" stroke-width="3"/>
    <rect x="101" y="-8" width="7" height="7" fill="#18253a"/><rect x="103" y="-8" width="2" height="2" fill="#f3d18b"/>`);
  const mantaMarkup = swimmer('research-manta', .68, 395, .1, 3.2, -1, .78, `
    <path d="M-108 0Q-60-29-24-17Q-5-61 25-74L20-42 40-20Q75-34 119-13 94 4 69 11 40 17 20 43 7 61-7 42-25 17-57 15-88 13-108 0Z" fill="#577c88" stroke="#b7c8bb" stroke-opacity=".48" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-60 4Q0-18 56 3Q27 14 3 39-12 19-60 4Z" fill="#d2c49a" fill-opacity=".48"/>
    <path d="M-21-9Q-13 2-17 14m-12-19Q-20 7-25 17M42-11Q58-17 75-15" fill="none" stroke="#263b4c" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>
    <circle cx="73" cy="-13" r="3" fill="#17243a"/>`);
  const crystalPalette = [
    { x: 310, y: 775, scale: .85, base: '#3e5e79', light: '#91abb3', shade: '#293f5d' },
    { x: 720, y: 790, scale: 1.05, base: '#514765', light: '#b08b9e', shade: '#302f50' },
    { x: 1120, y: 775, scale: .8, base: '#3d6175', light: '#a1aaa0', shade: '#263c57' }
  ];
  const crystalMarkup = crystalPalette.map(crystal => `<g class="research-crystal" transform="translate(${crystal.x} ${crystal.y}) scale(${crystal.scale})" stroke="#c3cdb8" stroke-opacity=".58" stroke-width="2">
    <path d="M-92 0-69-111-44-154-17-112-4 0Z" fill="${crystal.base}"/>
    <path d="M-69-111-44-154-42 0-92 0Z" fill="${crystal.light}" fill-opacity=".72"/>
    <path d="M-17-112-4 0-42 0-44-154Z" fill="${crystal.shade}" fill-opacity=".84"/>
    <path d="M4 0 26-86 49-126 73-82 85 0Z" fill="${crystal.light}" fill-opacity=".6"/>
    <path d="M26-86 49-126 48 0 4 0Z" fill="${crystal.base}" fill-opacity=".92"/>
    <path d="M49-126 73-82 85 0 48 0Z" fill="${crystal.shade}"/>
    <path d="M81 0 99-59 117-88 136-54 146 0Z" fill="${crystal.base}"/>
    <path d="M99-59 117-88 117 0 81 0Z" fill="${crystal.light}" fill-opacity=".7"/>
    <path d="M117-88 136-54 146 0 117 0Z" fill="${crystal.shade}"/>
  </g>`).join('');
  const seaweedMarkup = `
    <g class="research-seaweed" transform="translate(280 900)" fill="#607b79" fill-opacity=".82" stroke="#b1b8a0" stroke-opacity=".46" stroke-width="3">
      <path d="M0 0Q22-110 7-224T26-390" fill="none" stroke="#84968a" stroke-width="8"/>
      <path d="M8-114Q-45-148-48-204-8-185 8-144ZM14-226Q60-269 53-325 18-298 12-253ZM5-297Q-28-341-10-383 18-355 18-319Z"/>
      <path d="M-24 0Q-6-79-39-149T-57-277" fill="none" stroke="#84968a" stroke-width="7"/>
      <path d="M-34-101Q-83-124-91-173-54-158-34-130ZM-46-206Q-11-241-22-286-52-261-49-221Z"/>
    </g>
    <g class="research-seaweed" transform="translate(1150 900) scale(-.82 .82)" fill="#607b79" fill-opacity=".82" stroke="#b1b8a0" stroke-opacity=".46" stroke-width="3">
      <path d="M0 0Q22-110 7-224T26-390" fill="none" stroke="#84968a" stroke-width="8"/>
      <path d="M8-114Q-45-148-48-204-8-185 8-144ZM14-226Q60-269 53-325 18-298 12-253ZM5-297Q-28-341-10-383 18-355 18-319Z"/>
      <path d="M-24 0Q-6-79-39-149T-57-277" fill="none" stroke="#84968a" stroke-width="7"/>
      <path d="M-34-101Q-83-124-91-173-54-158-34-130ZM-46-206Q-11-241-22-286-52-261-49-221Z"/>
    </g>`;
  artwork.research = `<defs>
      <linearGradient id="researchOcean" x2="0" y2="1">
        <stop stop-color="#111a30"/>
        <stop offset=".52" stop-color="#18324a"/>
        <stop offset="1" stop-color="#111c30"/>
      </linearGradient>
      <radialGradient id="researchWaterGlow">
        <stop stop-color="#9bbdb0" stop-opacity=".24"/>
        <stop offset=".48" stop-color="#638e9b" stop-opacity=".14"/>
        <stop offset="1" stop-color="#18243a" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="researchLightBeam" x2="0" y2="1">
        <stop stop-color="#d7d4b0" stop-opacity=".12"/>
        <stop offset="1" stop-color="#a1c5b7" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#researchOcean)"/>
    <ellipse cx="720" cy="270" rx="790" ry="440" fill="url(#researchWaterGlow)"/>
    <path d="M170 0h150l256 622H400ZM700 0h95l192 510h-88ZM1090 0h120l-78 408h-84Z" fill="url(#researchLightBeam)" opacity=".55"/>
    <path d="M0 672Q190 625 360 665t360-2 360-3 360 6V900H0Z" fill="#101c30"/>
    <path d="M0 748Q240 691 464 748t420-4 556-13V900H0Z" fill="#0c1729"/>
    <path d="M0 672Q190 625 360 665t360-2 360-3 360 6" fill="none" stroke="#a9b5a2" stroke-opacity=".2" stroke-width="2"/>
    <g fill="none" stroke="#c6d4c2" stroke-opacity=".32" stroke-width="2">
      <circle cx="172" cy="187" r="5"/><circle cx="382" cy="326" r="3"/>
      <circle cx="1134" cy="178" r="5"/><circle cx="1282" cy="350" r="3"/>
      <circle cx="1008" cy="610" r="4"/><circle cx="460" cy="560" r="3"/>
    </g>
    ${seaweedMarkup}
    ${crystalMarkup}
    ${mantaMarkup}
    ${sharkMarkup}`;
  const outerFlowerPetal = 'M0 24C-24 6-54-39-51-96C-48-151-20-190 0-214C20-190 48-151 51-96C54-39 24 6 0 24Z';
  const innerFlowerPetal = 'M0 18C-22 2-43-32-41-77C-39-119-18-151 0-172C18-151 39-119 41-77C43-32 22 2 0 18Z';
  artwork.work = `<defs>
      <linearGradient id="flowerBackdrop" x2="1" y2="1"><stop stop-color="#17141b"/><stop offset=".52" stop-color="#30202a"/><stop offset="1" stop-color="#19151d"/></linearGradient>
      <radialGradient id="flowerLight" cx=".5" cy=".38" r=".72"><stop stop-color="#d66b86" stop-opacity=".2"/><stop offset=".58" stop-color="#773248" stop-opacity=".08"/><stop offset="1" stop-color="#17141b" stop-opacity="0"/></radialGradient>
      <linearGradient id="flowerPetal" x1=".22" y1="0" x2=".82" y2=".96"><stop stop-color="#fff0df"/><stop offset=".38" stop-color="#f5c0c5"/><stop offset=".76" stop-color="#df8298"/><stop offset="1" stop-color="#a84467"/></linearGradient>
      <linearGradient id="flowerPetalInner" x1=".15" y1=".08" x2=".85" y2="1"><stop stop-color="#fff0dc"/><stop offset=".52" stop-color="#f4a8b5"/><stop offset="1" stop-color="#c45679"/></linearGradient>
      <linearGradient id="flowerBud" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#f8d3b3"/><stop offset=".68" stop-color="#df8791"/><stop offset="1" stop-color="#a84a65"/></linearGradient>
      <linearGradient id="flowerLeaf" x2="1" y2="1"><stop stop-color="#9ca17a"/><stop offset=".58" stop-color="#697052"/><stop offset="1" stop-color="#373c34"/></linearGradient>
      <radialGradient id="flowerCenter" cx=".38" cy=".3" r=".8"><stop stop-color="#ffe3a0"/><stop offset=".62" stop-color="#efbd67"/><stop offset="1" stop-color="#c87954"/></radialGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#flowerBackdrop)"/>
    <rect width="1440" height="900" fill="url(#flowerLight)"/>
    <g class="work-sparkles" fill="#f2c45f" opacity=".48">
      <circle cx="240" cy="226" r="2.5"/><circle cx="1172" cy="192" r="2"/><circle cx="1264" cy="622" r="2.5"/>
      <circle cx="356" cy="714" r="1.8"/><circle cx="1052" cy="740" r="2"/>
    </g>
    <g class="work-soil">
      <path d="M0 662Q360 642 720 651T1440 648V900H0Z" fill="#19151a"/>
      <path d="M0 662Q360 642 720 651T1440 648" fill="none" stroke="#ad805f" stroke-opacity=".44" stroke-width="2"/>
      <ellipse cx="720" cy="652" rx="188" ry="15" fill="#34232a" stroke="#c49169" stroke-opacity=".34" stroke-width="2"/>
      <path d="M560 651Q720 640 880 651" fill="none" stroke="#e0b078" stroke-opacity=".42" stroke-width="2"/>
    </g>
    <g class="work-buried-seed" transform="translate(720 655) rotate(-28)">
      <ellipse rx="13" ry="7" fill="#d9a25e"/>
      <path d="M-5-2Q1-6 7-3" fill="none" stroke="#ffe0a2" stroke-opacity=".72" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="work-bloom" transform="translate(720 310) scale(.8)">
      <g class="work-stem" fill="none" stroke-linecap="round">
        <path d="M0 130C-4 230 8 330 0 426" stroke="#373d32" stroke-width="19"/>
        <path d="M-3 141C-5 240 5 330 1 410" stroke="#b1aa7a" stroke-opacity=".42" stroke-width="3"/>
      </g>
      <g class="work-leaves">
        <path class="work-leaf work-leaf--left" d="M-4 267C-88 203-177 176-248 194C-208 274-115 322-8 291Z" fill="url(#flowerLeaf)" stroke="#c5bd91" stroke-opacity=".38" stroke-width="2.5"/>
        <path class="work-leaf work-leaf--right" d="M4 238C78 166 171 136 244 158C208 246 113 291 7 263Z" fill="url(#flowerLeaf)" stroke="#c5bd91" stroke-opacity=".38" stroke-width="2.5"/>
        <path class="work-leaf-veins" d="M-12 282Q-124 220-220 200M12 255Q126 178 216 163" fill="none" stroke="#d8cca0" stroke-opacity=".42" stroke-width="2.5"/>
      </g>
      <g class="work-calyx"><g transform="scale(.45)" fill="#5b604a" stroke="#858064" stroke-width="2.5">
        <path d="M0 153C-62 138-153 103-238 109C-186 175-92 222 0 207Z"/>
        <path d="M0 153C62 138 153 103 238 109C186 175 92 222 0 207Z"/>
        <path d="M-176 133 0 209 176 133 122 232 0 259-122 232Z"/>
      </g></g>
      <g class="work-flower-head">
        <g class="work-petal-layer work-petal-layer--outer">
          ${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45})"><path d="${outerFlowerPetal}" transform="translate(0 5)" fill="#672b45" opacity=".3"/><path d="${outerFlowerPetal}" fill="url(#flowerPetal)" stroke="#70384d" stroke-opacity=".5" stroke-width="2"/><path d="M0 7C-2-42-2-135 0-195" fill="none" stroke="#fff2df" stroke-opacity=".42" stroke-width="2" stroke-linecap="round"/></g>`).join('')}
        </g>
        <g class="work-petal-layer work-petal-layer--middle">
          ${Array.from({ length: 7 }, (_, i) => `<g transform="rotate(${i * 51.43 + 25})"><path d="${innerFlowerPetal}" transform="translate(0 4)" fill="#742f4b" opacity=".25"/><path d="${innerFlowerPetal}" fill="url(#flowerPetalInner)" stroke="#793b53" stroke-opacity=".42" stroke-width="1.8"/><path d="M0 5C-2-30-2-94 0-151" fill="none" stroke="#fff0df" stroke-opacity=".36" stroke-width="1.8" stroke-linecap="round"/></g>`).join('')}
        </g>
        <g class="work-petal-layer work-petal-layer--inner">
          ${Array.from({ length: 5 }, (_, i) => `<g transform="rotate(${i * 72})"><path d="M0 12C-17-1-31-28-29-59C-27-87-13-111 0-126C13-111 27-87 29-59C31-28 17-1 0 12Z" fill="url(#flowerPetal)" stroke="#8b4057" stroke-opacity=".38" stroke-width="1.5"/></g>`).join('')}
        </g>
        <g class="work-center">
          <circle r="35" fill="#793a4d" opacity=".3" transform="translate(0 4)"/>
          <circle r="32" fill="url(#flowerCenter)" stroke="#a85d55" stroke-opacity=".54" stroke-width="2"/>
          <g fill="#9b574c" opacity=".58"><circle cx="-11" cy="-6" r="2.4"/><circle cx="1" cy="-13" r="2.2"/><circle cx="12" cy="-5" r="2.6"/><circle cx="-15" cy="7" r="2"/><circle cx="-3" cy="2" r="2.3"/><circle cx="9" cy="10" r="2.1"/><circle cx="2" cy="16" r="1.8"/><circle cx="18" cy="5" r="1.8"/></g>
        </g>
        <g class="work-bud">
          <path d="M0-112C42-78 61-30 52 28Q43 89 0 105-43 89-52 28-61-30 0-112Z" fill="url(#flowerBud)" stroke="#824058" stroke-opacity=".64" stroke-width="3"/>
          <path d="M-5-94C-27-48-28 13-9 68M5-94C27-48 28 13 9 68" fill="none" stroke="#fff0dc" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
        </g>
      </g>
    </g>
    `;
  artwork.portfolio = `<defs><radialGradient id="portfolioGlow"><stop stop-color="#e7a772" stop-opacity=".3"/><stop offset=".56" stop-color="#91506f" stop-opacity=".22"/><stop offset="1" stop-color="#201320" stop-opacity="0"/></radialGradient></defs><g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#211522"/><ellipse cx="720" cy="430" rx="830" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#e4c990" stroke-opacity=".22" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#d98ea6" stroke-opacity=".16" stroke-width="1"/></g><g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#211522"/><ellipse cx="720" cy="430" rx="830" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#d98ea6" stroke-opacity=".22" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#e4c990" stroke-opacity=".16" stroke-width="1"/></g><g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#211522"/><ellipse cx="720" cy="430" rx="830" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#e4c990" stroke-opacity=".22" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#d98ea6" stroke-opacity=".16" stroke-width="1"/></g><g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#211522"/><ellipse cx="720" cy="430" rx="830" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#d98ea6" stroke-opacity=".22" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#e4c990" stroke-opacity=".16" stroke-width="1"/></g><g class="film-frame film-frame--4"><rect width="1440" height="900" fill="#211522"/><ellipse cx="720" cy="430" rx="830" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#e4c990" stroke-opacity=".22" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#d98ea6" stroke-opacity=".16" stroke-width="1"/></g><g class="film-frame film-frame--5"><rect width="1440" height="900" fill="#211522"/><ellipse cx="720" cy="430" rx="830" ry="480" fill="url(#portfolioGlow)"/><ellipse cx="720" cy="440" rx="520" ry="290" fill="none" stroke="#d98ea6" stroke-opacity=".22" stroke-width="2"/><ellipse cx="720" cy="440" rx="610" ry="340" fill="none" stroke="#e4c990" stroke-opacity=".16" stroke-width="1"/></g>`;
  artwork.contact = `<defs><radialGradient id="contactGlow"><stop stop-color="#f5d399" stop-opacity=".74"/><stop offset=".33" stop-color="#ac6bb8" stop-opacity=".34"/><stop offset="1" stop-color="#21142b" stop-opacity="0"/></radialGradient></defs>
    <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#21142b"/><ellipse class="contact-glow-pulse" cx="720" cy="444" rx="680" ry="410" fill="url(#contactGlow)"/><g class="contact-orbit-rings contact-orbit-rings--frame0" fill="none" stroke="#bd92d4" stroke-opacity=".42"><path d="M0 606Q330 412 720 588t720-2" stroke-width="3"/><path d="M0 646Q340 474 720 627t720-3" stroke="#f0d091" stroke-opacity=".46" stroke-width="2"/></g><circle class="contact-signal-point" cx="720" cy="428" r="14" fill="#ffe5a8"/><g class="contact-stars" fill="#eddbff"><circle cx="274" cy="226" r="3"/><circle cx="1050" cy="188" r="2"/><circle cx="1234" cy="374" r="3"/><circle cx="381" cy="706" r="2"/></g></g>
    <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#21142b"/><ellipse class="contact-glow-pulse" cx="720" cy="410" rx="790" ry="490" fill="url(#contactGlow)"/><g class="contact-orbit-rings contact-orbit-rings--frame1" fill="none"><circle cx="720" cy="430" r="285" stroke="#dfb6ed" stroke-opacity=".42" stroke-width="3"/><circle cx="720" cy="430" r="226" stroke="#f0d091" stroke-opacity=".68" stroke-width="3"/></g><g class="contact-message-float"><path d="M520 412Q720 250 920 412V635Q720 494 520 635Z" fill="#573e70" stroke="#e6c6ec" stroke-opacity=".82" stroke-width="4"/><path d="M520 412 720 578l200-166M720 578v206" fill="none" stroke="#f0d091" stroke-width="4"/><circle cx="720" cy="430" r="18" fill="#fff1c8"/></g><g class="contact-stars" fill="#efdfff" opacity=".8"><circle cx="300" cy="270" r="3"/><circle cx="1110" cy="230" r="2"/><circle cx="1040" cy="677" r="3"/><circle cx="392" cy="686" r="2"/></g></g>`;
  artwork.profile = `<defs>
    <radialGradient id="profileSolarGlow"><stop stop-color="#fff8b8" stop-opacity=".96"/><stop offset=".14" stop-color="#ffc86d" stop-opacity=".76"/><stop offset=".42" stop-color="#f27851" stop-opacity=".34"/><stop offset="1" stop-color="#c54d43" stop-opacity="0"/></radialGradient>
    <radialGradient id="profileSolarCore" cx=".35" cy=".3"><stop stop-color="#fffbd0"/><stop offset=".48" stop-color="#ffe080"/><stop offset="1" stop-color="#f48b52"/></radialGradient>
    <radialGradient id="profileSunDisk" cx=".36" cy=".3"><stop stop-color="#fff9aa"/><stop offset=".7" stop-color="#f7e891"/><stop offset="1" stop-color="#e4ca6b"/></radialGradient>
    <radialGradient id="profileDawn"><stop stop-color="#ffe392" stop-opacity=".78"/><stop offset=".3" stop-color="#f98c53" stop-opacity=".42"/><stop offset=".72" stop-color="#884133" stop-opacity=".18"/><stop offset="1" stop-color="#1b100e" stop-opacity="0"/></radialGradient>
    <filter id="profileRipple" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency=".009 .024" numOctaves="2" seed="6" result="wave"/><feDisplacementMap in="SourceGraphic" in2="wave" scale="12" xChannelSelector="R" yChannelSelector="G"/></filter>
    <filter id="profileBloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="30"/></filter>
  </defs>
  <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#140d0b"/><ellipse class="profile-horizon-glow" cx="720" cy="448" rx="930" ry="370" fill="url(#profileDawn)"/><g class="profile-horizon-drift"><path d="M0 510Q142 482 274 507t237-4q156-35 291-1t260 0q153-44 378 9V900H0Z" fill="#351d18"/><path d="M0 572Q176 535 335 565t264-8q141-47 290 0t264-3q119-29 287 9V900H0Z" fill="#241715"/><path d="M0 628Q194 584 356 627t293-9q144-39 282 1t292-6q111-28 217 2V900H0Z" fill="#190f0e"/></g><circle cx="720" cy="497" r="42" fill="#ffb65f" opacity=".42" filter="url(#profileBloom)"/><circle class="profile-sun" cx="720" cy="497" r="22" fill="url(#profileSolarCore)"/></g>
  <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#140d0b"/><circle class="profile-solar-halo" cx="720" cy="450" r="400" fill="url(#profileSolarGlow)"/><g class="profile-ripple-rings" fill="none" filter="url(#profileRipple)"><ellipse cx="720" cy="450" rx="780" ry="280" stroke="#6b3b2e" stroke-opacity=".86" stroke-width="66"/><ellipse cx="720" cy="450" rx="700" ry="238" stroke="#9e5e40" stroke-opacity=".72" stroke-width="30"/><ellipse cx="720" cy="450" rx="600" ry="198" stroke="#e0a96b" stroke-opacity=".7" stroke-width="6"/><ellipse cx="720" cy="450" rx="480" ry="156" stroke="#c8875b" stroke-opacity=".55" stroke-width="4"/></g><circle cx="720" cy="450" r="54" fill="#ffb65f" opacity=".42" filter="url(#profileBloom)"/><circle class="profile-sun" cx="720" cy="450" r="15" fill="#fff5c7"/></g>
  <g class="film-frame film-frame--2">
    <rect width="1440" height="900" fill="#1b100e"/>
    <circle class="profile-solar-halo" cx="720" cy="400" r="438" fill="url(#profileSolarGlow)"/>
    <g class="profile-sun-ring" fill="none" stroke="#f4d28a" stroke-opacity=".42" stroke-width="2">
      <circle cx="720" cy="400" r="112" stroke-dasharray="2 12"/>
      <circle cx="720" cy="400" r="121" stroke-opacity=".2"/>
    </g>
    <g class="profile-sun-rays" fill="none" stroke="#f5d992" stroke-opacity=".68" stroke-width="3" stroke-linecap="round">
      <path d="M720 280v-24M805 315l17-17M840 400h24M805 485l17 17M720 520v24M635 485l-17 17M600 400h-24M635 315l-17-17"/>
    </g>
    <circle cx="720" cy="400" r="112" fill="#ffdc80" opacity=".3" filter="url(#profileBloom)"/>
    <circle class="profile-sun-core" cx="720" cy="400" r="97" fill="url(#profileSunDisk)" stroke="#fff1bc" stroke-opacity=".7" stroke-width="2"/>
    <g class="profile-sun-stars" fill="#e2c36e"><circle cx="683" cy="334" r="2.5"/><circle cx="1092" cy="630" r="2.5"/><circle cx="317" cy="510" r="2"/><circle cx="1080" cy="180" r="1.5"/><circle cx="204" cy="752" r="1.5"/></g>
  </g>
  <g class="film-frame film-frame--3">
    <rect width="1440" height="900" fill="#1b100e"/>
    <circle class="profile-solar-halo" cx="720" cy="456" r="370" fill="url(#profileSolarGlow)"/>
    <g class="profile-sun-rings" fill="none" stroke="#f4b77a" stroke-opacity=".28" stroke-width="1.5">
      <circle cx="720" cy="456" r="164"/>
      <circle cx="720" cy="456" r="220"/>
      <circle cx="720" cy="456" r="276"/>
      <circle cx="720" cy="456" r="332"/>
      <g fill="#f4d28a" stroke="none">
        <circle cx="720" cy="292" r="4"/>
        <circle cx="874" cy="299" r="3.5"/>
        <circle cx="444" cy="456" r="4"/>
        <circle cx="720" cy="124" r="3.5"/>
      </g>
    </g>
    <circle cx="720" cy="456" r="106" fill="url(#profileSunDisk)" stroke="#fff1bc" stroke-opacity=".78" stroke-width="3"/>
  </g>`;
  artwork.education = `<defs>
    <linearGradient id="educationSky" x2="0" y2="1"><stop stop-color="#45334d"/><stop offset=".52" stop-color="#bd7180"/><stop offset="1" stop-color="#f1bc72"/></linearGradient>
    <radialGradient id="educationHalo"><stop stop-color="#fff8d5" stop-opacity=".9"/><stop offset=".16" stop-color="#ffe5a0" stop-opacity=".72"/><stop offset=".38" stop-color="#ffce80" stop-opacity=".48"/><stop offset=".66" stop-color="#f49a9d" stop-opacity=".3"/><stop offset="1" stop-color="#df8493" stop-opacity="0"/></radialGradient>
    <radialGradient id="educationMoon" cx=".34" cy=".26"><stop stop-color="#fffdeb"/><stop offset=".62" stop-color="#f9e4b7"/><stop offset="1" stop-color="#e7bc8c"/></radialGradient>
  </defs>
  <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="url(#educationSky)"/><circle class="education-moon-halo" cx="720" cy="420" r="390" fill="url(#educationHalo)"/><circle class="education-moon" cx="720" cy="420" r="116" fill="url(#educationMoon)"/><ellipse cx="720" cy="850" rx="620" ry="180" fill="#a9546d" opacity=".18"/></g>
  <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="url(#educationSky)"/><circle class="education-moon-halo" cx="720" cy="310" r="420" fill="url(#educationHalo)"/><circle class="education-moon" cx="720" cy="310" r="124" fill="url(#educationMoon)"/><circle cx="680" cy="284" r="16" fill="#dcae86" opacity=".18"/><circle cx="770" cy="348" r="24" fill="#dcae86" opacity=".14"/></g>
  <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="url(#educationSky)"/><circle class="education-moon-halo" cx="720" cy="210" r="440" fill="url(#educationHalo)"/><circle class="education-moon" cx="720" cy="210" r="130" fill="url(#educationMoon)"/><circle cx="678" cy="182" r="18" fill="#dcae86" opacity=".17"/><circle cx="768" cy="248" r="27" fill="#dcae86" opacity=".13"/><circle cx="731" cy="164" r="9" fill="#dcae86" opacity=".16"/></g>
  <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="url(#educationSky)"/><circle class="education-moon-halo" cx="720" cy="120" r="470" fill="url(#educationHalo)"/><circle class="education-moon" cx="720" cy="120" r="136" fill="url(#educationMoon)"/><circle cx="677" cy="91" r="19" fill="#dcae86" opacity=".17"/><circle cx="770" cy="159" r="29" fill="#dcae86" opacity=".14"/><circle cx="729" cy="70" r="10" fill="#dcae86" opacity=".16"/></g>`;

  const profileOrbitDetails = `<g class="profile-orbit-spin" fill="none" pointer-events="none">
    <ellipse cx="720" cy="450" rx="520" ry="148" transform="rotate(-17 720 450)" stroke="#e0b174" stroke-opacity=".34" stroke-width="2" stroke-dasharray="238 18 42 36"/>
    <circle cx="1218" cy="302" r="8" fill="#f2d394" stroke="#fff0c1" stroke-width="2"/>
    <circle cx="235" cy="589" r="5" fill="#d78a60" stroke="#f4d6a0" stroke-width="2"/>
    <circle cx="869" cy="326" r="3" fill="#fff0bb"/>
  </g>`;
  artwork.profile = artwork.profile.replace('<g class="film-frame film-frame--2">', `${profileOrbitDetails}<g class="film-frame film-frame--2">`);

  const educationCloudLayer = `<g class="education-clouds" fill="#fff2df" opacity=".62">
    <ellipse cx="184" cy="354" rx="150" ry="24"/><ellipse cx="263" cy="331" rx="98" ry="42"/><ellipse cx="355" cy="354" rx="143" ry="27"/>
    <ellipse cx="1052" cy="450" rx="168" ry="24"/><ellipse cx="1154" cy="427" rx="105" ry="42"/><ellipse cx="1268" cy="452" rx="146" ry="26"/>
    <ellipse cx="648" cy="546" rx="116" ry="17"/><ellipse cx="746" cy="532" rx="92" ry="26"/><ellipse cx="832" cy="548" rx="118" ry="18"/>
  </g>`;
  artwork.education = artwork.education.replace(/<circle class="education-moon"/g, `${educationCloudLayer}<circle class="education-moon"`);

  return `<svg class="film-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${artwork[kind] || artwork.profile}</svg>`;
}

function renderFilmArchive(track, profile, index) {
  const title = track.title.split(' / ')[1];
  const heading = `<header class="film-archive-heading"><span>TRACK ${String(index + 1).padStart(2, '0')} / FIELD NOTES</span><span>${track.type}</span></header><h2>${title}</h2>`;
  if (track.kind === 'profile') {
    return `<section class="film-archive film-archive--profile" data-reveal>${heading}<p class="film-archive-quote">${track.quote}</p><div class="chapter-facts">${track.facts.map(([label, value], itemIndex) => `<div class="chapter-fact" data-reveal style="--entry-index:${itemIndex}"><span>${label}</span><strong>${value}</strong><i>0${itemIndex + 1}</i></div>`).join('')}</div></section>`;
  }
  if (track.kind === 'education') {
    return `<section class="film-archive film-archive--education" data-reveal>${heading}<div class="chapter-side-note"><span>FIELD NOTES / LEARNING</span><p>Learning is a collection of rooms, questions and new ways to look.</p></div>${renderEntries(track, 'timeline')}</section>`;
  }
  if (track.kind === 'list') {
    const variant = track.code === 'C03' ? 'work' : 'research';
    return `<section class="film-archive film-archive--${variant}" data-reveal>${heading}<div class="chapter-section-heading"><span>SELECTED RECORDS</span><i>${String(track.items.length).padStart(2, '0')} ENTRIES</i></div>${renderEntries(track, variant)}</section>`;
  }
  if (track.kind === 'portfolio') {
    return `<section class="film-archive film-archive--portfolio" data-reveal>${heading}<div class="chapter-section-heading"><span>FINAL OUTCOMES / 2020—2026</span><i>SCROLL TO EXPLORE / SELECT TO VIEW HIGH-RES</i></div>${renderPortfolioGallery(track.projects)}</section>`;
  }
  if (track.kind === 'skills') {
    return `<section class="film-archive film-archive--skills" data-reveal>${heading}<div class="skill-list">${track.skills.map(([label, value], itemIndex) => `<div class="skill-row" data-reveal style="--entry-index:${itemIndex}"><span>${label}</span><strong>${value}</strong><i>0${itemIndex + 1}</i></div>`).join('')}</div></section>`;
  }
  if (track.kind === 'contact') {
    return `<section class="film-archive film-archive--contact" data-reveal>${heading}<p class="film-archive-quote">${track.quote}</p><div class="contact-panel"><a href="mailto:${profile.email}">${profile.email} <span>↗</span></a><div class="contact-details"><span>${profile.phone}</span>${profile.secondaryPhone ? `<span>${profile.secondaryPhone}</span>` : ''}${profile.address ? `<span>${profile.address}</span>` : ''}</div></div><span class="contact-end-mark" aria-hidden="true">END<br>OF SIDE A</span></section>`;
  }
  return '';
}

const filmCaptions = {
  profile: ['Visual design, culture and technology.', '从服装设计出发，连接空间、品牌与数字视觉。', '30+ commercial visual packages', 'Hong Kong · Shenzhen'],
  education: ['2019—2023 / 五邑大学', '服装与服饰设计 · 艺术学学士', '2026— / 岭南大学 · 香港', '艺术科技与商业理学 · 硕士'],
  work: ['迪士尼幻想工程 · 创意实践', '中昇设计院 · 方案设计', '电商视觉 · 独立项目', '河源普泰 · 宣传设计', 'TNT · 展览策划', '小红书 · 内容创作'],
  research: ['CRYSTAL / MATERIAL PRACTICE', 'GUANGFU / CULTURAL TRANSLATION'],
  portfolio: [],
  skills: ['LANGUAGES / 普通话 · 粤语 · English', 'VISUAL / Photoshop · Illustrator · Procreate', '3D / Nomad · SketchUp · Clo3D · 富怡 CAD', 'VIDEO / Premiere Pro · 剪映 · Office · Keynote · Canva'],
  contact: ['OPEN CHANNEL / 联系方式', '留下一个信号，让想法有机会继续生长。']
};

function renderFilmChapter(track, profile, index) {
  const chapterType = track.kind === 'list' ? (track.code === 'C03' ? 'work' : 'research') : track.kind;
  const frames = filmCaptions[chapterType] || filmCaptions.profile;
  const captions = chapterType === 'portfolio'
    ? track.projects.map(project => project.title)
    : frames;
  const frameCount = captions.length;
  const projectFrames = chapterType === 'portfolio'
    ? `<div class="portfolio-project-deck">${track.projects.map((project, frameIndex) => `<figure class="portfolio-project-frame" data-project-frame="${frameIndex}" aria-hidden="${frameIndex !== 0}"${frameIndex !== 0 ? ' inert' : ''}>
        ${renderPortfolioImageButton(project, project.images?.[0], 'portfolio-project-image', 0, `预览 ${project.title} 并下载高清作品`, frameIndex === 0 ? 'eager' : 'lazy', 'OPEN PREVIEW / HIGH-RES DOWNLOAD')}
        <figcaption><span>PROJECT ${String(frameIndex + 1).padStart(2, '0')} / FINAL OUTCOME</span><strong>${project.title}</strong><small>${project.detail}</small></figcaption>
      </figure>`).join('')}</div>`
    : '';
  return `<div class="film-chapter chapter-scene chapter-scene--${chapterType}">
    <section class="film-scroll-section" data-film-section data-frame-count="${frameCount}" style="--film-scroll-height:${frameCount * 75}svh;--film-frame-count:${frameCount}">
      <div class="film-stage film-stage--${chapterType}" data-frame="0" style="--pointer-x:50%;--pointer-y:45%">
        ${renderFilmArtwork(chapterType)}
        ${projectFrames}
        ${chapterType === 'contact' ? `<div class="contact-model">
          <model-viewer class="contact-model-viewer" src="assets/models/cat3d/model.glb" alt="A stylized 3D cat model" camera-controls touch-action="pan-y" interaction-prompt="none" environment-image="neutral" shadow-intensity="1.1" shadow-softness=".85" exposure="1.05" tone-mapping="neutral" camera-orbit="22deg 79deg 112%" min-camera-orbit="auto 40deg auto" max-camera-orbit="auto 140deg auto" loading="eager"></model-viewer>
          <div class="contact-model-speech" role="img" aria-label="小猫说：hi！">hi！</div>
          <p class="contact-model-loading" role="status" aria-live="polite">LOADING 3D MODEL / 模型加载中</p>
          <div class="contact-model-toolbar">
            <div class="contact-model-instructions"><span>CAT / 3D STUDY</span><small>DRAG TO ROTATE · 拖动旋转</small></div>
            <button class="contact-model-reset" type="button" aria-label="重置猫咪模型视角" disabled>RESET VIEW <span aria-hidden="true">↺</span></button>
          </div>
          <a class="contact-model-download" href="assets/models/cat3d/model.glb" download>DOWNLOAD MODEL ↗</a>
        </div>` : ''}
        <div class="film-mouse-glow" aria-hidden="true"></div>
        <div class="film-stage-grain" aria-hidden="true"></div>
        ${chapterType === 'work' ? `<button class="work-seed-button" type="button" aria-label="点击种下种子">
          <span class="work-seed" aria-hidden="true"></span>
          <span class="work-seed-label"><b>PLANT THE SEED</b><small>点击种下种子</small></span>
        </button>
        <p class="work-seed-status" role="status" tabindex="-1" aria-live="polite" aria-hidden="true">
          <span>SEED PLANTED</span>
          <small>SCROLL DOWN TO GROW · 向下滑动继续生长</small>
          <b aria-hidden="true">↓</b>
        </p>` : ''}
        <div class="film-stage-topline"><span>CHAPTER ${String(index + 1).padStart(2, '0')} / 07</span><span>${track.type}</span></div>
        <div class="film-caption" aria-label="${track.title.split(' / ')[1]}">
          <span>${track.code} · ${track.subtitle}</span>
          ${captions.map((line, frameIndex) => `<p class="film-caption-line" data-copy-frame="${frameIndex}" aria-hidden="${frameIndex !== 0}">${line}</p>`).join('')}
        </div>
        <div class="film-rail" aria-hidden="true">${captions.map((_, frameIndex) => `<i></i>`).join('')}</div>
        <div class="film-scroll-cue"><span>SCROLL TO REVEAL</span><b>↓</b></div>
      </div>
      <div class="film-beats" aria-hidden="true">${captions.map((_, frameIndex) => `<span data-beat="${frameIndex}"></span>`).join('')}</div>
    </section>
    ${chapterType === 'portfolio' ? '' : renderFilmArchive(track, profile, index)}
  </div>`;
}

export function renderTrackContent(track, profile, index) {
  if (index < 7) return renderFilmChapter(track, profile, index);
  if (track.kind === 'profile') {
    return `<div class="chapter-scene chapter-scene--profile">
      ${renderCover(track, 'profile', 'A personal frequency, somewhere between art, fashion and technology.')}
      <section class="chapter-section profile-story" data-reveal>
        <span class="chapter-section-label">A NOTE FROM THE STUDIO</span>
        <p class="chapter-statement">${track.quote}</p>
        <div class="chapter-facts">${track.facts.map(([label, value], index) => `<div class="chapter-fact" data-reveal style="--entry-index:${index}"><span>${label}</span><strong>${value}</strong><i>0${index + 1}</i></div>`).join('')}</div>
      </section>
    </div>`;
  }

  if (track.kind === 'education') {
    return `<div class="chapter-scene chapter-scene--education">
      ${renderCover(track, 'education', 'Two places, one ongoing practice of learning and making.')}
      <section class="chapter-section education-story">
        <div class="chapter-side-note" data-reveal><span>FIELD NOTES / 01</span><p>Learning is not a straight line. It is a collection of rooms, questions and new ways to look.</p></div>
        ${renderEntries(track, 'timeline')}
      </section>
    </div>`;
  }

  if (track.kind === 'list') {
    const variant = track.code === 'C03' ? 'work' : 'research';
    const description = variant === 'work'
      ? 'A working archive of ideas carried from first sketch to the finished room.'
      : 'Material experiments, cultural memory and the questions behind each piece.';
    return `<div class="chapter-scene chapter-scene--${variant}">
      ${renderCover(track, variant, description)}
      <section class="chapter-section ${variant}-story">
        <div class="chapter-section-heading" data-reveal><span>SELECTED RECORDS</span><i>${String(track.items.length).padStart(2, '0')} ENTRIES</i></div>
        ${renderEntries(track, variant)}
      </section>
    </div>`;
  }

  if (track.kind === 'portfolio') {
    return `<div class="chapter-scene chapter-scene--portfolio">
      ${renderCover(track, 'portfolio', 'Six final outcomes across illustration, book form, sculpture and installation.')}
      <section class="chapter-section portfolio-story">
        <div class="chapter-section-heading" data-reveal><span>CONTACT SHEET / 2020—2026</span><i>SELECT A FRAME TO ENLARGE</i></div>
        ${renderPortfolioGallery(track.projects)}
      </section>
    </div>`;
  }

  if (track.kind === 'skills') {
    return `<div class="chapter-scene chapter-scene--skills">
      ${renderCover(track, 'skills', 'Tools, languages and practices in the current mix.')}
      <section class="chapter-section skills-story" data-reveal>
        <div class="chapter-section-heading"><span>THE WORKING MIX</span><i>TOOLS / LANGUAGE / PRACTICE</i></div>
        <div class="skill-list">${track.skills.map(([label, value], index) => `<div class="skill-row" data-reveal style="--entry-index:${index}"><span>${label}</span><strong>${value}</strong><i>0${index + 1}</i></div>`).join('')}</div>
      </section>
    </div>`;
  }

  if (track.kind === 'contact') {
    return `<div class="chapter-scene chapter-scene--contact">
      ${renderCover(track, 'contact', 'If an idea is taking shape, the line is open.')}
      <section class="chapter-section contact-story" data-reveal>
        <span class="chapter-section-label">AFTER THE LAST TRACK</span>
        <p class="chapter-statement">${track.quote}</p>
        <div class="contact-panel">
          <a href="mailto:${profile.email}">${profile.email} <span>↗</span></a>
          <div class="contact-details"><span>${profile.phone}</span>${profile.secondaryPhone ? `<span>${profile.secondaryPhone}</span>` : ''}${profile.address ? `<span>${profile.address}</span>` : ''}</div>
        </div>
        <span class="contact-end-mark" aria-hidden="true">END<br>OF SIDE A</span>
      </section>
    </div>`;
  }

  return '';
}
