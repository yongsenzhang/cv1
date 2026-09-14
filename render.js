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
  document.querySelector('#disc .disc-label span').textContent = profile.brand;
  document.querySelector('#footerCopyright').textContent = profile.footer;
}

export function renderTracklist(tracks, container) {
  container.innerHTML = tracks.map((track, index) => {
    const [englishTitle, chineseTitle] = track.title.split(' / ');
    return `<button class="track${index === 0 ? ' active' : ''}" type="button" data-track="${index}"><span class="track-index">${String(index + 1).padStart(2, '0')}</span><span><b>${englishTitle}</b><small>${chineseTitle}</small></span><span class="track-arrow">↗</span></button>`;
  }).join('');
}

export function renderTrackContent(track, profile) {
  if (track.kind === 'profile') {
    return `<p class="quote">${track.quote}</p><div class="fact-grid">${track.facts.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join('')}</div>`;
  }
  if (track.kind === 'contact') {
    return `<div class="contact-panel"><p class="quote">${track.quote}</p><div class="contact-details"><a href="mailto:${profile.email}">${profile.email} ↗</a><span>${profile.phone}</span><span>${profile.address}</span></div></div>`;
  }
  if (track.kind === 'skills') {
    return `<div class="skill-list">${track.skills.map(([label, value]) => `<div class="skill-row"><span>${label}</span><strong>${value}</strong></div>`).join('')}</div>`;
  }
  if (track.kind === 'education') {
    return `<div class="work-list">${track.items.map(([date, institution, degree, details]) => `<div class="work-row"><span>${date}</span><b>${institution}<br><span>${degree}<br>${details}</span></b></div>`).join('')}</div>`;
  }
  if (track.kind === 'portfolio') {
    return `<div class="portfolio-grid">${track.projects.map(([number, title, name, description, category]) => `<article class="portfolio-item"><span class="portfolio-number">${number}</span><div><h3>${title}</h3><strong>${name}</strong><p>${description}</p><small>${category}</small></div></article>`).join('')}</div>`;
  }
  return `<div class="work-list">${track.items.map(([date, title, role, description]) => `<div class="work-row"><span>${date}</span><b>${title}<br><span>${role}<br>${description}</span></b></div>`).join('')}</div>`;
}
