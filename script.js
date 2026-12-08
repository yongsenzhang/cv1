import { resumeContent } from './content.js';
import { renderProfile, renderTracklist, renderTrackContent } from './render.js';

const { profile, tracks } = resumeContent;
const tracklist = document.querySelector('#tracklist');
const contentPanel = document.querySelector('#contentPanel');
const panelContent = document.querySelector('#panelContent');
const entryScreen = document.querySelector('#entryScreen');
const entryPlanet = document.querySelector('#entryPlanet');
const lightbox = document.querySelector('#portfolioLightbox');
const lightboxImage = document.querySelector('#lightboxImage');
const lightboxIndex = document.querySelector('#lightboxIndex');
const lightboxDownload = document.querySelector('#lightboxDownload');
const lightboxClose = document.querySelector('#lightboxClose');
const lightboxPrev = document.querySelector('#lightboxPrev');
const lightboxNext = document.querySelector('#lightboxNext');

renderProfile(profile);
renderTracklist(tracks, tracklist);

const disc = document.querySelector('#disc');
const tonearm = document.querySelector('#tonearm');
const playMain = document.querySelector('#playMain');
const visualizer = document.querySelector('#visualizer');
const progress = document.querySelector('#progress');
const currentTime = document.querySelector('#currentTime');
const totalTime = document.querySelector('#totalTime');
let activeTrack = 0;
let isPlaying = false;
let elapsed = 0;
let timer;
let audioContext;
let cueNodes = [];
let cueTrack = -1;
let chapterObserver;
let filmFrameRequest = 0;

const musicThemes = [
	{ root: 60, intro: [[0, 4, 7, 12], [7, 11, 14, 19], [12, 16, 19, 24], [7, 4, 2, 0]], motif: [[0, 2, 4, 7], [9, 7, 5, 4], [2, 4, 7, 9], [12, 11, 9, 7]], outro: [[7, 5, 4, 2], [0, 4, 7, 5], [4, 2, 0, -5], [0, 7, 4, 0]] },
	{ root: 62, intro: [[0, 5, 9, 14], [12, 9, 5, 2], [4, 7, 11, 16], [14, 11, 7, 4]], motif: [[2, 5, 9, 7], [4, 2, 0, -3], [7, 9, 12, 14], [11, 9, 7, 5]], outro: [[14, 12, 9, 7], [5, 7, 9, 5], [2, 0, -3, -5], [2, 9, 5, 2]] },
	{ root: 57, intro: [[0, 3, 7, 10], [12, 10, 7, 3], [5, 8, 12, 15], [10, 7, 3, 0]], motif: [[0, 3, 5, 8], [10, 8, 5, 3], [7, 5, 3, 0], [12, 10, 8, 5]], outro: [[8, 5, 3, 0], [3, 7, 10, 7], [5, 3, 0, -4], [0, 7, 3, 0]] },
	{ root: 65, intro: [[0, 3, 7, 12], [10, 7, 3, 0], [5, 9, 12, 17], [12, 9, 5, 3]], motif: [[0, 3, 7, 10], [12, 10, 7, 5], [3, 5, 8, 12], [10, 8, 5, 3]], outro: [[12, 10, 8, 5], [7, 5, 3, 0], [3, 0, -2, -5], [0, 7, 3, 0]] },
	{ root: 59, intro: [[0, 2, 7, 11], [14, 11, 7, 4], [9, 12, 16, 19], [14, 12, 9, 7]], motif: [[0, 4, 7, 11], [9, 7, 4, 2], [7, 11, 14, 16], [12, 9, 7, 4]], outro: [[16, 14, 11, 9], [7, 4, 2, 0], [4, 2, 0, -4], [0, 7, 4, 0]] },
	{ root: 55, intro: [[0, 7, 12, 19], [16, 12, 7, 4], [7, 11, 14, 19], [12, 7, 4, 0]], motif: [[0, 4, 7, 12], [11, 9, 7, 4], [7, 12, 16, 19], [14, 11, 9, 7]], outro: [[19, 16, 12, 7], [11, 7, 4, 0], [7, 4, 0, -5], [0, 7, 12, 0]] },
	{ root: 64, intro: [[0, 5, 9, 12], [16, 12, 9, 5], [7, 11, 14, 19], [12, 9, 5, 2]], motif: [[0, 2, 5, 9], [12, 9, 7, 5], [4, 7, 11, 14], [12, 11, 7, 4]], outro: [[14, 12, 9, 7], [5, 9, 12, 9], [4, 2, 0, -3], [0, 9, 5, 0]] }
];

function formatTime(seconds) { const minutes = Math.floor(seconds / 60); const remainingSeconds = seconds % 60; return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`; }
function paintProgress() { const percent = (elapsed / tracks[activeTrack].duration) * 100; progress.value = elapsed; progress.max = tracks[activeTrack].duration; progress.style.background = `linear-gradient(to right, var(--orange) 0%, var(--orange) ${percent}%, rgba(22,25,19,.18) ${percent}%)`; currentTime.textContent = formatTime(elapsed); totalTime.textContent = formatTime(tracks[activeTrack].duration); }
function paintStatus() { document.querySelector('#topStatus').textContent = isPlaying ? `PLAYING / ${formatTime(elapsed)}` : 'PAUSED / ARCHIVE READY'; }
function stopCue() { cueNodes.forEach(node => { try { node.stop(); } catch {} }); cueNodes = []; cueTrack = -1; }
function playTrackCue(index) {
	audioContext ??= new AudioContext();
	if (audioContext.state === 'suspended') audioContext.resume();
	stopCue();
	cueTrack = index;
	const theme = musicThemes[index];
	const now = audioContext.currentTime;
	const output = audioContext.createGain();
	output.gain.setValueAtTime(0.0001, now);
	output.gain.exponentialRampToValueAtTime(0.065, now + 1.6);
	output.gain.setValueAtTime(0.065, now + 84);
	output.gain.exponentialRampToValueAtTime(0.0001, now + 87.8);
	output.connect(audioContext.destination);

	const scheduleTone = (frequency, start, duration, volume) => {
		const oscillator = audioContext.createOscillator();
		const noteGain = audioContext.createGain();
		oscillator.type = 'triangle';
		oscillator.frequency.value = frequency;
		noteGain.gain.setValueAtTime(0.0001, start);
		noteGain.gain.exponentialRampToValueAtTime(volume, start + 0.04);
		noteGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
		oscillator.connect(noteGain).connect(output);
		oscillator.start(start);
		oscillator.stop(start + duration + 0.05);
		cueNodes.push(oscillator);
	};

	for (let bar = 0; bar < 22; bar += 1) {
		const barStart = now + bar * 4;
		const phrase = bar < 4 ? theme.intro[bar] : bar >= 18 ? theme.outro[bar - 18] : theme.motif[(bar - 4) % theme.motif.length];
		const bass = theme.root + (bar % 4 === 2 ? -5 : 0);
		scheduleTone(440 * 2 ** ((bass - 69) / 12), barStart, 3.5, 0.12);
		scheduleTone(440 * 2 ** ((bass + 7 - 69) / 12), barStart + 2, 1.6, 0.065);
		phrase.forEach((interval, beat) => {
			const octave = bar % 8 === 7 && beat === 3 ? 12 : 0;
			const noteDuration = beat === 3 ? 0.9 : 0.68;
			scheduleTone(440 * 2 ** ((theme.root + interval + octave - 69) / 12), barStart + beat, noteDuration, bar < 4 || bar >= 18 ? 0.14 : 0.105);
		});
	}
}
function setPlaying(nextState) { isPlaying = nextState; disc.classList.toggle('playing', isPlaying); tonearm.classList.toggle('playing', isPlaying); visualizer.classList.toggle('active', isPlaying); playMain.querySelector('.play-icon').textContent = isPlaying ? 'Ⅱ' : '▶'; playMain.querySelector('span:last-child').textContent = isPlaying ? 'PAUSE INTRO' : 'PLAY INTRO'; paintStatus(); if (isPlaying) { if (cueTrack !== activeTrack) playTrackCue(activeTrack); clearInterval(timer); timer = setInterval(() => { elapsed += 1; if (elapsed >= tracks[activeTrack].duration) { elapsed = 0; stopCue(); setPlaying(false); } paintProgress(); paintStatus(); }, 1000); } else { clearInterval(timer); stopCue(); } }
function watchChapterReveals() {
	chapterObserver?.disconnect();
	const revealItems = panelContent.querySelectorAll('[data-reveal]');
	if (!('IntersectionObserver' in window)) {
		revealItems.forEach(item => item.classList.add('is-visible'));
		return;
	}
	chapterObserver = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				chapterObserver.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
	revealItems.forEach(item => chapterObserver.observe(item));
}
function setupContactModel() {
	const container = panelContent.querySelector('.contact-model');
	if (!container) return;
	const model = container.querySelector('model-viewer');
	const status = container.querySelector('.contact-model-loading');
	const download = container.querySelector('.contact-model-download');
	const reset = container.querySelector('.contact-model-reset');
	let settled = false;
	const loadingTimeout = window.setTimeout(() => {
		if (!container.isConnected || settled) return;
		status.textContent = customElements.get('model-viewer')
			? 'MODEL COULD NOT LOAD / 模型加载失败'
			: '3D VIEWER UNAVAILABLE / 查看器加载失败';
		container.classList.add('has-error');
	}, 20000);
	model.addEventListener('load', () => {
		settled = true;
		window.clearTimeout(loadingTimeout);
		status.textContent = 'MODEL READY / 拖动旋转';
		container.classList.remove('has-error');
		container.classList.add('is-loaded');
		reset.disabled = false;
	}, { once: true });
	model.addEventListener('error', () => {
		settled = true;
		window.clearTimeout(loadingTimeout);
		status.textContent = 'MODEL COULD NOT LOAD / 模型加载失败';
		container.classList.add('has-error');
	}, { once: true });
	reset.addEventListener('click', () => {
		model.cameraOrbit = '22deg 79deg 112%';
		model.fieldOfView = 'auto';
		model.jumpCameraToGoal();
	});
}
function updateFilmFrame() {
	filmFrameRequest = 0;
	const section = panelContent.querySelector('[data-film-section]');
	if (!section) return;
	const stage = section.querySelector('.film-stage');
	const scrollRange = section.offsetHeight - window.innerHeight;
	const progress = scrollRange > 0
		? Math.min(0.9999, Math.max(0, -section.getBoundingClientRect().top / scrollRange))
		: 0;
	const frameCount = Number(section.dataset.frameCount);
	const frame = Math.min(frameCount - 1, Math.floor(progress * frameCount));
	if (stage.dataset.frame !== String(frame)) {
		stage.dataset.frame = String(frame);
		stage.querySelectorAll('[data-copy-frame]').forEach((copy, index) => {
			copy.setAttribute('aria-hidden', String(index !== frame));
		});
	}
	stage.style.setProperty('--scrub-progress', String(progress));
	const zoomRange = stage.classList.contains('film-stage--work') ? 0.07 : 0.06;
	stage.style.setProperty('--scene-scale', String(1.02 + progress * zoomRange));
	if (stage.classList.contains('film-stage--work')) {
		const isPlanted = stage.classList.contains('is-planted');
		const growthProgress = isPlanted && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : isPlanted ? progress : 0;
		const phase = (start, end) => Math.min(1, Math.max(0, (growthProgress - start) / (end - start)));
		const budIn = phase(.54, .7);
		const budOut = phase(.78, .92);
		stage.style.setProperty('--stem-growth', String(phase(.02, .66)));
		stage.style.setProperty('--leaf-growth', String(phase(.25, .72)));
		stage.style.setProperty('--head-growth', String(phase(.55, .84)));
		stage.style.setProperty('--outer-bloom', String(phase(.68, .9)));
		stage.style.setProperty('--middle-bloom', String(phase(.76, .95)));
		stage.style.setProperty('--inner-bloom', String(phase(.83, .99)));
		stage.style.setProperty('--center-bloom', String(phase(.91, 1)));
		stage.style.setProperty('--bud-growth', String(budIn * (1 - budOut)));
		stage.classList.toggle('has-sprouted', isPlanted && growthProgress >= .14);
	}

	stage.querySelectorAll('[data-project-frame]').forEach((projectFrame, index) => {
		const inactive = index !== frame;
		projectFrame.setAttribute('aria-hidden', String(inactive));
		projectFrame.toggleAttribute('inert', inactive);
	});

	if (stage.classList.contains('film-stage--research')) {
		const viewScale = Math.max(stage.clientWidth / 1440, stage.clientHeight / 900);
		const viewWidth = stage.clientWidth / viewScale;
		const viewLeft = (1440 - viewWidth) / 2;
		stage.querySelectorAll('[data-swim-creature]').forEach(fish => {
			const phase = progress * Math.PI * 2 + Number(fish.dataset.swimPhase);
			const direction = Number(fish.dataset.swimDirection);
			const range = Number(fish.dataset.swimRange) * viewWidth;
			const scale = Number(fish.dataset.swimScale);
			const x = viewLeft + Number(fish.dataset.swimX) * viewWidth + direction * (progress - .5) * range * 2;
			const y = Number(fish.dataset.swimY) + Math.sin(phase) * 46;
			const tilt = Math.sin(phase) * 5;
			fish.setAttribute('transform', `translate(${x} ${y}) rotate(${tilt}) scale(${direction * scale} ${scale})`);
		});
	}
}
function queueFilmFrame() {
	if (!filmFrameRequest) filmFrameRequest = window.requestAnimationFrame(updateFilmFrame);
}
function scrollToChapterStart() {
	const root = document.documentElement;
	const previousBehavior = root.style.scrollBehavior;
	root.style.scrollBehavior = 'auto';
	document.scrollingElement.scrollTop = window.scrollY + contentPanel.getBoundingClientRect().top;
	root.style.scrollBehavior = previousBehavior;
	queueFilmFrame();
}
function loadTrack(index, shouldPlay = false) { activeTrack = index; elapsed = 0; const track = tracks[index]; document.querySelector('#trackNumber').textContent = `TRACK ${String(index + 1).padStart(2, '0')} / ${String(tracks.length).padStart(2, '0')}`; document.querySelector('#trackTitle').textContent = track.title; document.querySelector('#trackSubtitle').textContent = track.subtitle; document.querySelector('#panelCode').textContent = track.code; document.querySelector('#panelType').textContent = track.type; contentPanel.classList.toggle('is-film-chapter', index < 7); panelContent.classList.remove('is-switching'); void panelContent.offsetWidth; panelContent.innerHTML = renderTrackContent(track, profile, index); panelContent.classList.add('is-switching'); watchChapterReveals(); setupContactModel(); queueFilmFrame(); document.querySelectorAll('.track').forEach((button, i) => button.classList.toggle('active', i === index)); paintProgress(); if (shouldPlay) playTrackCue(index); setPlaying(shouldPlay); }
let lightboxImageIndex = 0;
let lightboxOpener = null;
let lightboxGallery = null;
function showPortfolioImage(index) {
	if (lightboxGallery) {
		lightboxImageIndex = (index + lightboxGallery.length) % lightboxGallery.length;
		const image = lightboxGallery[lightboxImageIndex];
		lightboxImage.src = image.preview;
		lightboxImage.alt = image.alt;
		lightboxIndex.textContent = `${image.title} / ${String(lightboxImageIndex + 1).padStart(2, '0')} of ${String(lightboxGallery.length).padStart(2, '0')}`;
		lightboxDownload.href = image.full;
		lightboxDownload.download = image.downloadName;
		return;
	}
	lightboxImageIndex = (index + 20) % 20;
	const filename = `portfolio-${String(lightboxImageIndex + 1).padStart(2, '0')}`;
	lightboxImage.src = `assets/portfolio/previews/${filename}.jpg`;
	lightboxImage.alt = `作品集第 ${lightboxImageIndex + 1} 页`;
	lightboxIndex.textContent = `${String(lightboxImageIndex + 1).padStart(2, '0')} / 20`;
	lightboxDownload.href = `assets/portfolio/${filename}.png`;
	lightboxDownload.download = `${filename}.png`;
}
function openPortfolioImage(index, opener) {
	lightboxOpener = opener;
	if (opener.dataset.gallery) {
		const imagesByIndex = new Map();
		panelContent.querySelectorAll('.portfolio-thumb[data-gallery]').forEach(button => {
			if (button.dataset.gallery !== opener.dataset.gallery) return;
			const imageIndex = Number(button.dataset.galleryIndex);
			if (!imagesByIndex.has(imageIndex)) {
				imagesByIndex.set(imageIndex, {
					title: button.dataset.galleryTitle,
					preview: button.dataset.preview,
					full: button.dataset.full,
					downloadName: button.dataset.downloadName,
					alt: button.querySelector('img').alt
				});
			}
		});
		lightboxGallery = Array.from(imagesByIndex.entries())
			.sort(([firstIndex], [secondIndex]) => firstIndex - secondIndex)
			.map(([, image]) => image);
		showPortfolioImage(Number(opener.dataset.galleryIndex));
	} else {
		lightboxGallery = null;
		showPortfolioImage(index);
	}
	lightbox.removeAttribute('inert');
	lightbox.classList.add('open');
	lightbox.setAttribute('aria-hidden', 'false');
	document.body.classList.add('lightbox-open');
	lightboxClose.focus();
}
function closePortfolioImage() { if (lightboxOpener?.isConnected) lightboxOpener.focus(); else tracklist.querySelector('.track.active')?.focus(); lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); lightbox.setAttribute('inert', ''); document.body.classList.remove('lightbox-open'); lightboxOpener = null; lightboxGallery = null; }
playMain.addEventListener('click', () => setPlaying(!isPlaying));
tracklist.addEventListener('click', event => { const button = event.target.closest('.track'); if (button) { loadTrack(Number(button.dataset.track), true); scrollToChapterStart(); } });
window.addEventListener('scroll', queueFilmFrame, { passive: true });
window.addEventListener('resize', queueFilmFrame);
panelContent.addEventListener('pointermove', event => {
	const stage = event.target.closest('.film-stage');
	if (!stage) return;
	const bounds = stage.getBoundingClientRect();
	stage.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
	stage.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
});
panelContent.addEventListener('click', event => {
	const button = event.target.closest('.work-seed-button');
	if (!button) return;
	const stage = button.closest('.film-stage--work');
	if (!stage || stage.classList.contains('is-planted')) return;
	button.disabled = true;
	stage.classList.add('is-planted');
	const status = stage.querySelector('.work-seed-status');
	status.setAttribute('aria-hidden', 'false');
	status.focus();
	queueFilmFrame();
});
panelContent.addEventListener('click', event => { const button = event.target.closest('.portfolio-thumb'); if (button) openPortfolioImage(Number(button.dataset.image), button); });
lightboxClose.addEventListener('click', closePortfolioImage);
lightboxPrev.addEventListener('click', () => showPortfolioImage(lightboxImageIndex - 1));
lightboxNext.addEventListener('click', () => showPortfolioImage(lightboxImageIndex + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closePortfolioImage(); });
progress.addEventListener('input', () => { elapsed = Number(progress.value); paintProgress(); });
document.addEventListener('keydown', event => { if (lightbox.classList.contains('open')) return; if (event.code === 'Space' && event.target.tagName !== 'INPUT') { event.preventDefault(); setPlaying(!isPlaying); } if (event.code === 'ArrowRight') loadTrack((activeTrack + 1) % tracks.length, isPlaying); if (event.code === 'ArrowLeft') loadTrack((activeTrack - 1 + tracks.length) % tracks.length, isPlaying); });
document.addEventListener('keydown', event => { if (!lightbox.classList.contains('open')) return; if (event.code === 'Escape') closePortfolioImage(); if (event.code === 'ArrowLeft') showPortfolioImage(lightboxImageIndex - 1); if (event.code === 'ArrowRight') showPortfolioImage(lightboxImageIndex + 1); });
loadTrack(0);

entryPlanet.addEventListener('click', () => {
	entryScreen.classList.add('departing');
	document.body.classList.add('site-entered');
	window.setTimeout(() => entryScreen.remove(), 1200);
});

document.addEventListener('keydown', event => {
	if (event.code === 'Enter' && document.body.contains(entryScreen)) entryPlanet.click();
});
