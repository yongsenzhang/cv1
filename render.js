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

export function renderTrackContent(track, profile) {
  const renderDetails = details => Array.isArray(details) ? `<ul>${details.map(detail => `<li>${detail}</li>`).join('')}</ul>` : details;
  if (track.kind === 'profile') {
    return `<p class="quote">${track.quote}</p><div class="fact-grid">${track.facts.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join('')}</div>`;
  }
  if (track.kind === 'contact') {
    return `<div class="contact-panel"><p class="quote">${track.quote}</p><div class="contact-details"><a href="mailto:${profile.email}">${profile.email} ↗</a><span>${profile.phone}</span>${profile.secondaryPhone ? `<span>${profile.secondaryPhone}</span>` : ''}${profile.address ? `<span>${profile.address}</span>` : ''}</div></div>`;
  }
  if (track.kind === 'skills') {
    return `<div class="skill-list">${track.skills.map(([label, value]) => `<div class="skill-row"><span>${label}</span><strong>${value}</strong></div>`).join('')}</div>`;
  }
  if (track.kind === 'education') {
    return `<div class="work-list">${track.items.map(([date, institution, degree, details]) => `<div class="work-row"><span>${date}</span><b>${institution}<br><span>${degree}<br>${renderDetails(details)}</span></b></div>`).join('')}</div>`;
  }
  if (track.kind === 'portfolio') {
    return `<div class="portfolio-gallery">${Array.from({ length: 20 }, (_, index) => `<button class="portfolio-thumb" type="button" data-image="${index}" aria-label="打开作品集第 ${index + 1} 页"><img src="assets/portfolio/portfolio-${String(index + 1).padStart(2, '0')}.png" alt="作品集第 ${index + 1} 页" loading="lazy"><span>${String(index + 1).padStart(2, '0')}</span></button>`).join('')}</div>`;
  }
  return `<div class="work-list">${track.items.map(([date, title, role, description]) => `<div class="work-row"><span>${date}</span><b>${title}<br><span>${role}<br>${renderDetails(description)}</span></b></div>`).join('')}</div>`;
}
