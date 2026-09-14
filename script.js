import { resumeContent } from './content.js';
import { renderProfile, renderTracklist, renderTrackContent } from './render.js';

const { profile, tracks } = resumeContent;
const tracklist = document.querySelector('#tracklist');
const panelContent = document.querySelector('#panelContent');
const entryScreen = document.querySelector('#entryScreen');
const entryPlanet = document.querySelector('#entryPlanet');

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

function formatTime(seconds) { const minutes = Math.floor(seconds / 60); const remainingSeconds = seconds % 60; return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`; }
function paintProgress() { const percent = (elapsed / tracks[activeTrack].duration) * 100; progress.value = elapsed; progress.max = tracks[activeTrack].duration; progress.style.background = `linear-gradient(to right, var(--orange) 0%, var(--orange) ${percent}%, rgba(22,25,19,.18) ${percent}%)`; currentTime.textContent = formatTime(elapsed); totalTime.textContent = formatTime(tracks[activeTrack].duration); }
function setPlaying(nextState) { isPlaying = nextState; disc.classList.toggle('playing', isPlaying); tonearm.classList.toggle('playing', isPlaying); visualizer.classList.toggle('active', isPlaying); playMain.querySelector('.play-icon').textContent = isPlaying ? 'Ⅱ' : '▶'; playMain.querySelector('span:last-child').textContent = isPlaying ? 'PAUSE INTRO' : 'PLAY INTRO'; if (isPlaying) { clearInterval(timer); timer = setInterval(() => { elapsed += 1; if (elapsed >= tracks[activeTrack].duration) { elapsed = 0; setPlaying(false); } paintProgress(); }, 1000); } else clearInterval(timer); }
function loadTrack(index, shouldPlay = false) { activeTrack = index; elapsed = 0; const track = tracks[index]; document.querySelector('#trackNumber').textContent = `TRACK ${String(index + 1).padStart(2, '0')} / ${String(tracks.length).padStart(2, '0')}`; document.querySelector('#trackTitle').textContent = track.title; document.querySelector('#trackSubtitle').textContent = track.subtitle; document.querySelector('#panelCode').textContent = track.code; document.querySelector('#panelType').textContent = track.type; panelContent.innerHTML = renderTrackContent(track, profile); document.querySelectorAll('.track').forEach((button, i) => button.classList.toggle('active', i === index)); paintProgress(); setPlaying(shouldPlay); }
playMain.addEventListener('click', () => setPlaying(!isPlaying));
tracklist.addEventListener('click', event => { const button = event.target.closest('.track'); if (button) loadTrack(Number(button.dataset.track), true); });
progress.addEventListener('input', () => { elapsed = Number(progress.value); paintProgress(); });
document.addEventListener('keydown', event => { if (event.code === 'Space' && event.target.tagName !== 'INPUT') { event.preventDefault(); setPlaying(!isPlaying); } if (event.code === 'ArrowRight') loadTrack((activeTrack + 1) % tracks.length, isPlaying); if (event.code === 'ArrowLeft') loadTrack((activeTrack - 1 + tracks.length) % tracks.length, isPlaying); });
loadTrack(0);

entryPlanet.addEventListener('click', () => {
	entryScreen.classList.add('departing');
	document.body.classList.add('site-entered');
	window.setTimeout(() => entryScreen.remove(), 1200);
});

document.addEventListener('keydown', event => {
	if (event.code === 'Enter' && document.body.contains(entryScreen)) entryPlanet.click();
});
