import { resumeContent } from './content.js';
import { renderProfile, renderTracklist, renderTrackContent } from './render.js';

const { profile, tracks } = resumeContent;
const tracklist = document.querySelector('#tracklist');
const panelContent = document.querySelector('#panelContent');
const entryScreen = document.querySelector('#entryScreen');
const entryPlanet = document.querySelector('#entryPlanet');
const lightbox = document.querySelector('#portfolioLightbox');
const lightboxImage = document.querySelector('#lightboxImage');
const lightboxIndex = document.querySelector('#lightboxIndex');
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
function loadTrack(index, shouldPlay = false) { activeTrack = index; elapsed = 0; const track = tracks[index]; document.querySelector('#trackNumber').textContent = `TRACK ${String(index + 1).padStart(2, '0')} / ${String(tracks.length).padStart(2, '0')}`; document.querySelector('#trackTitle').textContent = track.title; document.querySelector('#trackSubtitle').textContent = track.subtitle; document.querySelector('#panelCode').textContent = track.code; document.querySelector('#panelType').textContent = track.type; panelContent.classList.remove('is-switching'); void panelContent.offsetWidth; panelContent.innerHTML = renderTrackContent(track, profile); panelContent.classList.add('is-switching'); document.querySelectorAll('.track').forEach((button, i) => button.classList.toggle('active', i === index)); paintProgress(); if (shouldPlay) playTrackCue(index); setPlaying(shouldPlay); }
let lightboxImageIndex = 0;
function showPortfolioImage(index) {
	lightboxImageIndex = (index + 20) % 20;
	lightboxImage.src = `assets/portfolio/portfolio-${String(lightboxImageIndex + 1).padStart(2, '0')}.png`;
	lightboxImage.alt = `作品集第 ${lightboxImageIndex + 1} 页`;
	lightboxIndex.textContent = `${String(lightboxImageIndex + 1).padStart(2, '0')} / 20`;
}
function openPortfolioImage(index) { showPortfolioImage(index); lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.classList.add('lightbox-open'); lightboxClose.focus(); }
function closePortfolioImage() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lightbox-open'); }
playMain.addEventListener('click', () => setPlaying(!isPlaying));
tracklist.addEventListener('click', event => { const button = event.target.closest('.track'); if (button) loadTrack(Number(button.dataset.track), true); });
panelContent.addEventListener('click', event => { const button = event.target.closest('.portfolio-thumb'); if (button) openPortfolioImage(Number(button.dataset.image)); });
lightboxClose.addEventListener('click', closePortfolioImage);
lightboxPrev.addEventListener('click', () => showPortfolioImage(lightboxImageIndex - 1));
lightboxNext.addEventListener('click', () => showPortfolioImage(lightboxImageIndex + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closePortfolioImage(); });
progress.addEventListener('input', () => { elapsed = Number(progress.value); paintProgress(); });
document.addEventListener('keydown', event => { if (event.code === 'Space' && event.target.tagName !== 'INPUT') { event.preventDefault(); setPlaying(!isPlaying); } if (event.code === 'ArrowRight') loadTrack((activeTrack + 1) % tracks.length, isPlaying); if (event.code === 'ArrowLeft') loadTrack((activeTrack - 1 + tracks.length) % tracks.length, isPlaying); });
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
