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
  document.querySelector('#disc .disc-label span').textContent = 'Z';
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

function renderFilmArtwork(kind) {
  const artwork = {
    profile: `<defs><radialGradient id="profileGlow"><stop stop-color="#ffff96" stop-opacity=".95"/><stop offset=".18" stop-color="#ff804e" stop-opacity=".55"/><stop offset="1" stop-color="#1e0d0c" stop-opacity="0"/></radialGradient><linearGradient id="profileArc" x2="0" y2="1"><stop stop-color="#4b2929"/><stop offset="1" stop-color="#ff804e"/></linearGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#1e0d0c"/><ellipse cx="720" cy="250" rx="760" ry="420" fill="url(#profileArc)" opacity=".72"/><ellipse cx="720" cy="330" rx="650" ry="350" fill="#1e0d0c"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#1e0d0c"/><circle cx="720" cy="405" r="360" fill="none" stroke="#4b2929" stroke-width="92"/><circle cx="720" cy="405" r="260" fill="none" stroke="#ff804e" stroke-opacity=".42" stroke-width="2"/><circle cx="720" cy="405" r="178" fill="none" stroke="#fcffd1" stroke-opacity=".42"/><circle cx="720" cy="405" r="34" fill="url(#profileGlow)"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#1e0d0c"/><circle cx="720" cy="410" r="390" fill="url(#profileGlow)"/><g stroke="#ffff96" stroke-opacity=".6" stroke-width="2"><path d="M720 25v170M720 625v190M335 410h180M925 410h180M448 138l126 126M866 556l126 126M992 138 866 264M574 556 448 682"/></g><circle cx="720" cy="410" r="94" fill="#ffff96" opacity=".8"/></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#1e0d0c"/><circle cx="720" cy="420" r="330" fill="#120b0b" stroke="#ff804e" stroke-width="3"/><circle cx="720" cy="420" r="285" fill="none" stroke="#fcffd1" stroke-opacity=".36" stroke-width="2"/><circle cx="720" cy="420" r="238" fill="none" stroke="#fcffd1" stroke-opacity=".18"/><circle cx="720" cy="420" r="88" fill="#ff804e"/><circle cx="720" cy="420" r="16" fill="#1e0d0c"/></g>`,
    education: `<defs><linearGradient id="educationSky" x2="0" y2="1"><stop stop-color="#fcffd1"/><stop offset="1" stop-color="#e0f2bd"/></linearGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#1e0d0c"/><path d="M0 680Q360 520 720 680T1440 680V900H0Z" fill="#4b2929"/><path d="M720 240v420M210 662q240-145 510 0 270-145 510 0" fill="none" stroke="#fcffd1" stroke-opacity=".55" stroke-width="3"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#fcffd1"/><path d="M0 480Q360 390 720 480T1440 480V900H0Z" fill="#2b328c"/><path d="M0 480Q360 390 720 480T1440 480" fill="none" stroke="#ffff96" stroke-width="22"/><circle cx="720" cy="440" r="210" fill="none" stroke="#4b2929" stroke-opacity=".3" stroke-width="2"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="url(#educationSky)"/><path d="M0 520Q360 455 720 520T1440 520V900H0Z" fill="#2b328c"/><path d="M0 520Q360 455 720 520T1440 520" fill="none" stroke="#fcffd1" stroke-width="12"/><g stroke="#1e0d0c" stroke-opacity=".3"><path d="M240 90v290M420 90v290M600 90v290M840 90v290M1020 90v290M1200 90v290"/></g></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#2b328c"/><path d="M0 610Q360 500 720 610T1440 610V900H0Z" fill="#116dff"/><path d="M170 610Q450 360 720 610Q990 360 1270 610" fill="#fcffd1" stroke="#ffff96" stroke-width="8"/><path d="M720 610v180M330 760h780" stroke="#ff804e" stroke-width="5"/><circle cx="720" cy="430" r="15" fill="#ffff96"/></g>`,
    work: `<defs><linearGradient id="workLand" x2="0" y2="1"><stop stop-color="#ff804e"/><stop offset="1" stop-color="#4b2929"/></linearGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#1e0d0c"/><path d="M0 140 360 0 520 300 790 80 1010 270 1440 60V900H0Z" fill="#4b2929"/><path d="m0 600 300-270 190 190 270-260 220 230 220-310 240 190" fill="none" stroke="#1e0d0c" stroke-width="90"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#1e0d0c"/><path d="M0 140 360 0 520 300 790 80 1010 270 1440 60V900H0Z" fill="#4b2929"/><path d="m0 600 300-270 190 190 270-260 220 230 220-310 240 190" fill="none" stroke="#fcffd1" stroke-width="12"/><circle cx="990" cy="455" r="11" fill="#ffff96"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#4b2929"/><path d="M0 620 280 350 470 540 760 250 980 475 1190 180 1440 390V900H0Z" fill="#ff804e"/><path d="M0 720Q360 620 720 720T1440 720V900H0Z" fill="#707921"/><g fill="#e0f2bd"><rect x="260" y="350" width="120" height="190"/><rect x="680" y="310" width="160" height="280"/><rect x="1100" y="350" width="130" height="210"/></g></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#1e0d0c"/><path d="M0 660 330 310 520 510 780 200 1020 440 1240 150 1440 360V900H0Z" fill="#ff804e"/><path d="M0 690Q330 620 660 690T1440 690V900H0Z" fill="#707921"/><g fill="#1e0d0c"><rect x="260" y="450" width="90" height="110"/><rect x="690" y="365" width="118" height="175"/><rect x="1110" y="410" width="96" height="145"/></g><path d="M140 725h1160M220 755h850" stroke="#e0f2bd" stroke-opacity=".8" stroke-width="3"/></g>`,
    research: `<defs><radialGradient id="researchLight"><stop stop-color="#fcffd1" stop-opacity=".9"/><stop offset="1" stop-color="#116dff" stop-opacity="0"/></radialGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#1e0d0c"/><g fill="none" stroke="#4b2929" stroke-width="3"><path d="m720 100 180 260-180 260-180-260Z"/><path d="m720 230 90 130-90 130-90-130Z"/><path d="M0 620 360 420l360 200 360-200 360 200"/></g></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#2b328c"/><circle cx="720" cy="410" r="360" fill="url(#researchLight)"/><g fill="#116dff" stroke="#fcffd1" stroke-width="3"><path d="m450 630 110-300 170 300Z"/><path d="m690 630 110-430 210 430Z"/><path d="m920 630 120-260 160 260Z"/></g><g stroke="#ffff96" stroke-opacity=".6"><path d="m560 330 170 300M800 200l-40 430M1040 370l-120 260"/></g></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#e0f2bd"/><path d="M0 720 260 500 460 720 720 390 960 720 1200 470 1440 700V900H0Z" fill="#707921"/><g fill="#fcffd1" stroke="#2b328c" stroke-width="4"><path d="m470 600 105-310 130 310Z"/><path d="m690 600 130-390 160 390Z"/></g><circle cx="1090" cy="250" r="64" fill="#ffff96"/></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#1e0d0c"/><g fill="none" stroke="#e0f2bd" stroke-opacity=".8" stroke-width="2"><path d="m720 80 100 170-100 170-100-170Z"/><path d="m520 250 100 170-100 170-100-170Z"/><path d="m920 250 100 170-100 170-100-170Z"/><path d="m720 420 100 170-100 170-100-170Z"/></g><g fill="#ff7aef"><circle cx="720" cy="250" r="14"/><circle cx="520" cy="420" r="14"/><circle cx="920" cy="420" r="14"/><circle cx="720" cy="590" r="14"/></g></g>`,
    portfolio: `<defs><linearGradient id="portfolioSky" x2="0" y2="1"><stop stop-color="#ff7aef"/><stop offset=".58" stop-color="#ff804e"/><stop offset="1" stop-color="#707921"/></linearGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#1e0d0c"/><path d="M0 650Q360 530 720 650T1440 650V900H0Z" fill="#4b2929"/><rect x="180" y="210" width="260" height="330" fill="#2b328c" stroke="#fcffd1" stroke-width="3"/><rect x="590" y="140" width="260" height="400" fill="#ff804e" stroke="#fcffd1" stroke-width="3"/><rect x="1000" y="230" width="260" height="310" fill="#707921" stroke="#fcffd1" stroke-width="3"/></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="url(#portfolioSky)"/><path d="M0 610Q360 500 720 610T1440 610V900H0Z" fill="#707921"/><circle cx="1060" cy="290" r="120" fill="#ffff96"/><path d="M110 610 360 300 600 610M610 610 830 390 1020 610" fill="#ff804e"/><rect x="160" y="190" width="155" height="235" fill="#2b328c"/><rect x="660" y="220" width="168" height="210" fill="#fcffd1"/><rect x="1080" y="130" width="160" height="260" fill="#ff7aef"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#2b328c"/><path d="M0 680Q360 600 720 680T1440 680V900H0Z" fill="#707921"/><g stroke="#fcffd1" stroke-width="4"><rect x="90" y="210" width="300" height="340" fill="#ff804e"/><rect x="430" y="120" width="270" height="430" fill="#e0f2bd"/><rect x="740" y="205" width="270" height="345" fill="#ff7aef"/><rect x="1050" y="155" width="300" height="395" fill="#116dff"/></g><g fill="#1e0d0c"><circle cx="240" cy="380" r="52"/><path d="m500 490 60-210 65 210Z"/><circle cx="875" cy="360" r="82"/><path d="m1120 460 100-160 100 160Z"/></g></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#ff7aef"/><path d="M0 510Q360 450 720 510T1440 510V900H0Z" fill="#707921"/><path d="M0 570Q360 515 720 570T1440 570" fill="none" stroke="#e0f2bd" stroke-width="14"/><g fill="#fcffd1"><circle cx="230" cy="300" r="65"/><circle cx="720" cy="250" r="95"/><circle cx="1210" cy="310" r="58"/></g><g fill="#2b328c"><path d="m400 560 105-190 105 190Z"/><path d="m870 560 120-230 120 230Z"/></g></g>`,
    skills: `<defs><radialGradient id="skillsCore"><stop stop-color="#ffff96"/><stop offset=".3" stop-color="#ff804e"/><stop offset="1" stop-color="#2b328c" stop-opacity="0"/></radialGradient></defs>
      <g class="film-frame film-frame--0"><rect width="1440" height="900" fill="#1e0d0c"/><circle cx="720" cy="420" r="300" fill="none" stroke="#2b328c" stroke-width="90"/><g fill="#116dff"><path d="m250 180 35 90 95 5-75 58 26 93-81-53-81 53 26-93-75-58 95-5Z"/><path d="m1100 260 25 65 70 4-55 43 19 68-59-39-59 39 19-68-55-43 70-4Z"/></g></g>
      <g class="film-frame film-frame--1"><rect width="1440" height="900" fill="#2b328c"/><circle cx="720" cy="420" r="390" fill="url(#skillsCore)"/><g fill="#ffff96" opacity=".8"><circle cx="280" cy="250" r="8"/><circle cx="1150" cy="200" r="8"/><circle cx="390" cy="650" r="8"/><circle cx="1080" cy="690" r="8"/></g><path d="M0 720Q360 620 720 720T1440 720" fill="none" stroke="#116dff" stroke-width="12"/></g>
      <g class="film-frame film-frame--2"><rect width="1440" height="900" fill="#ffff96"/><path d="M0 670 270 420 510 650 760 260 1000 620 1240 350 1440 510V900H0Z" fill="#ff804e"/><path d="M0 730Q360 650 720 730T1440 730V900H0Z" fill="#707921"/><g fill="#2b328c"><rect x="210" y="250" width="120" height="120"/><circle cx="720" cy="420" r="90"/><path d="m1050 420 90-150 90 150Z"/></g></g>
      <g class="film-frame film-frame--3"><rect width="1440" height="900" fill="#ff7aef"/><path d="M0 710Q360 610 720 710T1440 710V900H0Z" fill="#707921"/><path d="M720 300v260M720 360 560 230M720 360 880 230M720 500 600 640M720 500 840 640" fill="none" stroke="#fcffd1" stroke-width="34" stroke-linecap="round"/><circle cx="720" cy="250" r="80" fill="#ff804e"/><g fill="#116dff"><circle cx="440" cy="280" r="18"/><circle cx="1000" cy="300" r="18"/><circle cx="510" cy="670" r="14"/><circle cx="930" cy="670" r="14"/></g></g>`
  };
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
    return `<section class="film-archive film-archive--portfolio" data-reveal>${heading}<div class="chapter-section-heading"><span>CONTACT SHEET / 2020—2026</span><i>SELECT A FRAME TO ENLARGE</i></div><div class="portfolio-gallery">${Array.from({ length: 20 }, (_, itemIndex) => `<button class="portfolio-thumb" type="button" data-image="${itemIndex}" aria-label="打开作品集第 ${itemIndex + 1} 页"><img src="assets/portfolio/portfolio-${String(itemIndex + 1).padStart(2, '0')}.png" alt="作品集第 ${itemIndex + 1} 页" loading="lazy"><span>${String(itemIndex + 1).padStart(2, '0')}</span></button>`).join('')}</div></section>`;
  }
  if (track.kind === 'skills') {
    return `<section class="film-archive film-archive--skills" data-reveal>${heading}<div class="skill-list">${track.skills.map(([label, value], itemIndex) => `<div class="skill-row" data-reveal style="--entry-index:${itemIndex}"><span>${label}</span><strong>${value}</strong><i>0${itemIndex + 1}</i></div>`).join('')}</div></section>`;
  }
  return '';
}

const filmCaptions = {
  profile: ['A personal frequency, somewhere between art and technology.', '“在艺术、服饰、空间与科技之间，持续寻找新的表达方式。”', 'Art · Fashion · Technology', 'Shenzhen → Hong Kong'],
  education: ['2019—2023 / 五邑大学', '服装与服饰设计 · 艺术学学士', '2026— / 岭南大学 · 香港', '艺术科技与商业理学 · 硕士'],
  work: ['From the first sketch to the finished room.', 'Design · Communication · Execution', 'From exhibition space to digital stories.', 'Ideas, shaped through making.'],
  research: ['2022.09—2023.06 / 晶体面料再造', '明矾结晶，成为织物表面的新语言。', '2020.12—2021.06 / 广府服饰', '传统形态，转译为当代穿着。'],
  portfolio: ['Twenty selected frames.', 'Material · Fashion · Image', 'A study of form, light and body.', 'A personal archive, open to explore.'],
  skills: ['LANGUAGES / 普通话 · English · 粤语', 'DESIGN / Photoshop · Illustrator · SAI', '3D / CLOTH-3D · NOMAD · 中国舞八级', 'Selected awards / 大浪杯 · 广东省青少年环保美术大赛']
};

function renderFilmChapter(track, profile, index) {
  const chapterType = track.kind === 'list' ? (track.code === 'C03' ? 'work' : 'research') : track.kind;
  const frames = filmCaptions[chapterType] || filmCaptions.profile;
  const captions = chapterType === 'work'
    ? track.items.slice(0, 4).map(([date, , role]) => `${date} / ${role}`)
    : frames;
  return `<div class="film-chapter chapter-scene chapter-scene--${chapterType}">
    <section class="film-scroll-section" data-film-section data-frame-count="4">
      <div class="film-stage film-stage--${chapterType}" data-frame="0" style="--pointer-x:50%;--pointer-y:45%">
        ${renderFilmArtwork(chapterType)}
        <div class="film-mouse-glow" aria-hidden="true"></div>
        <div class="film-stage-grain" aria-hidden="true"></div>
        <div class="film-stage-topline"><span>CHAPTER ${String(index + 1).padStart(2, '0')} / 06</span><span>${track.type}</span></div>
        <div class="film-caption" aria-label="${track.title.split(' / ')[1]}">
          <span>${track.code} · ${track.subtitle}</span>
          ${captions.map((line, frameIndex) => `<p class="film-caption-line" data-copy-frame="${frameIndex}" aria-hidden="${frameIndex !== 0}">${line}</p>`).join('')}
        </div>
        <div class="film-rail" aria-hidden="true">${captions.map((_, frameIndex) => `<i></i>`).join('')}</div>
        <div class="film-scroll-cue"><span>SCROLL TO REVEAL</span><b>↓</b></div>
      </div>
      <div class="film-beats" aria-hidden="true">${captions.map((_, frameIndex) => `<span data-beat="${frameIndex}"></span>`).join('')}</div>
    </section>
    ${renderFilmArchive(track, profile, index)}
  </div>`;
}

export function renderTrackContent(track, profile, index) {
  if (index < 6) return renderFilmChapter(track, profile, index);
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
      ${renderCover(track, 'portfolio', 'Twenty pages from a practice shaped by cloth, image and place.')}
      <section class="chapter-section portfolio-story">
        <div class="chapter-section-heading" data-reveal><span>CONTACT SHEET / 2020—2026</span><i>SELECT A FRAME TO ENLARGE</i></div>
        <div class="portfolio-gallery">${Array.from({ length: 20 }, (_, index) => `<button class="portfolio-thumb" type="button" data-image="${index}" aria-label="打开作品集第 ${index + 1} 页"><img src="assets/portfolio/portfolio-${String(index + 1).padStart(2, '0')}.png" alt="作品集第 ${index + 1} 页" loading="lazy"><span>${String(index + 1).padStart(2, '0')}</span></button>`).join('')}</div>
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
