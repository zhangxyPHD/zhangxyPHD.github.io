const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
}

menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Zhang, Xu, Wang & Liew (2026), https://doi.org/10.5281/zenodo.18787561 (CC BY 4.0).
// Source_Data.xlsx, Figure 1.b, columns B–G. Distances in mm at 1 ms intervals, 0–100 ms.
const trials = {
  10: {
    observation: 'The bubble rebounds. The gap above it opens again about 30 ms into the recording.',
    top: [
      2.370, 2.123, 1.877, 1.630, 1.397, 1.205, 1.027, 0.836, 0.493, 0.288, 0.110, 0.041,
      0.027, 0.027, 0.027, 0.014, 0.000, 0.000, 0.000, 0.041, 0.041, 0.027, 0.027, 0.027,
      0.027, 0.000, 0.000, 0.000, 0.000, 0.082, 0.301, 0.534, 0.658, 0.753, 0.808, 0.822,
      0.836, 0.822, 0.767, 0.699, 0.630, 0.562, 0.493, 0.438, 0.370, 0.301, 0.219, 0.151,
      0.041, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000,
      0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000,
      0.000, 0.000, 0.000, 0.055, 0.068, 0.082, 0.082, 0.068, 0.055, 0.041, 0.027, 0.000,
      0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000,
      0.000, 0.000, 0.000, 0.000, 0.000,
    ],
    bottom: [
      4.260, 4.000, 3.740, 3.466, 3.219, 3.000, 2.767, 2.562, 2.370, 2.192, 2.041, 1.918,
      1.822, 1.740, 1.671, 1.630, 1.603, 1.616, 1.699, 1.836, 1.959, 2.055, 2.192, 2.356,
      2.589, 2.932, 3.260, 3.562, 3.781, 3.945, 4.082, 4.192, 4.342, 4.425, 4.493, 4.493,
      4.342, 4.123, 4.014, 3.932, 3.808, 3.822, 3.959, 3.986, 3.836, 3.603, 3.342, 3.096,
      2.904, 2.740, 2.589, 2.507, 2.384, 2.247, 2.137, 2.055, 2.027, 2.041, 2.123, 2.205,
      2.315, 2.384, 2.438, 2.521, 2.630, 2.795, 2.959, 3.137, 3.288, 3.425, 3.548, 3.644,
      3.726, 3.767, 3.767, 3.726, 3.644, 3.548, 3.438, 3.329, 3.205, 3.082, 2.973, 2.877,
      2.808, 2.740, 2.671, 2.589, 2.507, 2.425, 2.356, 2.301, 2.288, 2.288, 2.329, 2.397,
      2.479, 2.589, 2.699, 2.822, 2.932,
    ],
  },
  50: {
    observation: 'The bubble stays near the wall. Its lower surface oscillates as the bubble settles.',
    top: [
      1.086, 0.929, 0.757, 0.600, 0.471, 0.343, 0.271, 0.214, 0.171, 0.129, 0.100, 0.071,
      0.057, 0.057, 0.043, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.071, 0.071, 0.057,
      0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.043,
      0.043, 0.043, 0.043, 0.043, 0.043, 0.043, 0.029, 0.029, 0.029, 0.029, 0.029, 0.029,
      0.029, 0.029, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014,
      0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014,
      0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014,
      0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000, 0.000,
      0.000, 0.000, 0.000, 0.000, 0.000,
    ],
    bottom: [
      4.271, 4.071, 3.871, 3.686, 3.514, 3.343, 3.171, 3.014, 2.871, 2.729, 2.614, 2.500,
      2.414, 2.329, 2.271, 2.214, 2.186, 2.157, 2.157, 2.157, 2.186, 2.229, 2.271, 2.343,
      2.400, 2.471, 2.529, 2.600, 2.657, 2.714, 2.771, 2.814, 2.843, 2.857, 2.871, 2.871,
      2.871, 2.857, 2.843, 2.814, 2.800, 2.786, 2.771, 2.757, 2.743, 2.729, 2.729, 2.729,
      2.729, 2.743, 2.743, 2.757, 2.771, 2.786, 2.800, 2.814, 2.843, 2.857, 2.871, 2.886,
      2.900, 2.900, 2.914, 2.914, 2.929, 2.929, 2.929, 2.929, 2.929, 2.929, 2.929, 2.929,
      2.929, 2.929, 2.929, 2.929, 2.943, 2.943, 2.943, 2.943, 2.957, 2.957, 2.957, 2.971,
      2.971, 2.971, 2.986, 2.986, 2.986, 3.000, 3.000, 3.000, 3.000, 3.000, 3.000, 3.000,
      3.000, 3.000, 3.000, 3.000, 3.000,
    ],
  },
  80: {
    observation: 'The bubble approaches the wall gradually, with no visible rebound or oscillation.',
    top: [
      0.886, 0.843, 0.786, 0.743, 0.700, 0.657, 0.614, 0.571, 0.529, 0.500, 0.457, 0.429,
      0.400, 0.371, 0.343, 0.314, 0.286, 0.271, 0.257, 0.243, 0.229, 0.214, 0.200, 0.186,
      0.186, 0.171, 0.171, 0.157, 0.157, 0.143, 0.143, 0.143, 0.129, 0.129, 0.114, 0.114,
      0.114, 0.100, 0.100, 0.100, 0.086, 0.086, 0.086, 0.086, 0.086, 0.071, 0.071, 0.071,
      0.071, 0.071, 0.071, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.057, 0.043, 0.043,
      0.043, 0.043, 0.043, 0.043, 0.043, 0.043, 0.043, 0.029, 0.029, 0.029, 0.029, 0.029,
      0.029, 0.029, 0.029, 0.029, 0.029, 0.029, 0.029, 0.029, 0.029, 0.029, 0.029, 0.014,
      0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014, 0.014,
      0.014, 0.000, 0.000, 0.000, 0.000,
    ],
    bottom: [
      4.257, 4.200, 4.129, 4.086, 4.029, 3.986, 3.929, 3.886, 3.843, 3.786, 3.729, 3.686,
      3.643, 3.586, 3.543, 3.514, 3.471, 3.443, 3.414, 3.386, 3.357, 3.343, 3.314, 3.300,
      3.286, 3.271, 3.257, 3.243, 3.243, 3.229, 3.214, 3.214, 3.200, 3.200, 3.186, 3.186,
      3.171, 3.171, 3.171, 3.157, 3.157, 3.157, 3.143, 3.143, 3.143, 3.143, 3.129, 3.129,
      3.129, 3.129, 3.129, 3.129, 3.114, 3.114, 3.114, 3.114, 3.114, 3.114, 3.100, 3.100,
      3.100, 3.100, 3.100, 3.100, 3.100, 3.086, 3.086, 3.086, 3.086, 3.086, 3.086, 3.086,
      3.086, 3.071, 3.071, 3.071, 3.071, 3.071, 3.071, 3.071, 3.071, 3.071, 3.071, 3.057,
      3.057, 3.057, 3.057, 3.057, 3.057, 3.057, 3.057, 3.057, 3.057, 3.057, 3.057, 3.043,
      3.043, 3.043, 3.043, 3.043, 3.043,
    ],
  },
};

const experiment = document.querySelector('.experiment');
const movie = document.getElementById('impact-video');
const marker = document.getElementById('movie-time');
const movieControls = document.querySelector('.movie-controls');
const playButton = document.getElementById('movie-toggle');
const expandButton = document.getElementById('movie-expand');
const seek = movieControls.querySelector('input');
const clock = document.getElementById('movie-clock');
const plotWidth = 394;
const durationMs = 100;

// Keep the controls below the frame so they never cover the bubbles.
function useNativeControls() {
  movie.controls = true;
  movieControls.hidden = true;
}

function toggleMovie() {
  if (movie.controls) return;
  if (movie.paused) {
    movie.play().catch(error => {
      if (error.name !== 'AbortError') useNativeControls();
    });
  } else {
    movie.pause();
  }
}

function updatePlayButton() {
  playButton.classList.toggle('playing', !movie.paused);
  playButton.setAttribute('aria-label', movie.paused ? 'Play video' : 'Pause video');
}

playButton.addEventListener('click', toggleMovie);
movie.addEventListener('click', toggleMovie);
movie.addEventListener('play', updatePlayButton);
movie.addEventListener('pause', updatePlayButton);
seek.addEventListener('input', () => { movie.currentTime = seek.valueAsNumber; });
expandButton.hidden = !(document.fullscreenEnabled || movie.webkitEnterFullscreen);
expandButton.addEventListener('click', () => {
  if (document.fullscreenEnabled) {
    movie.requestFullscreen().catch(useNativeControls);
  } else {
    movie.webkitEnterFullscreen();
  }
});
movie.addEventListener('fullscreenchange', () => {
  movie.controls = document.fullscreenElement === movie;
});
movie.controls = false;
movieControls.hidden = false;

function formatTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

// The 25 fps movie advances by 0.2 ms of experimental time per frame.
function updateMovieTime() {
  seek.value = movie.currentTime;
  clock.textContent = formatTime(movie.currentTime) + ' / ' + formatTime(movie.duration);
  const ms = Math.min(durationMs, movie.currentTime * 25 * 0.2);
  marker.setAttribute('transform', 'translate(' + ms * plotWidth / durationMs + ' 0)');
  marker.setAttribute('visibility', ms > 0 ? 'visible' : 'hidden');
}

function setMovieDuration() {
  seek.max = movie.duration;
  seek.disabled = false;
  updateMovieTime();
}

if (movie.readyState >= 1) setMovieDuration();
movie.addEventListener('loadedmetadata', setMovieDuration);
movie.addEventListener('timeupdate', updateMovieTime);
movie.addEventListener('seeked', updateMovieTime);

function showTrial() {
  const trial = trials[experiment.querySelector('input:checked').value];
  // The wall is at the top of the plot. Positive distance runs downwards.
  for (const side of ['top', 'bottom']) {
    const points = trial[side].map((mm, ms) => [ms * plotWidth / durationMs, mm * 28].join(','));
    document.getElementById('bubble-' + side).setAttribute('points', points.join(' '));
  }
  document.getElementById('observation').textContent = trial.observation;
}

experiment.addEventListener('change', showTrial);
showTrial();
experiment.hidden = false;

const studies = document.getElementById('studies');
const controls = document.querySelector('.study-controls');
const choices = [...controls.querySelectorAll('[aria-pressed]')];

function activeStudy() {
  return Math.round(studies.scrollLeft / studies.clientWidth);
}

function showStudy(index) {
  const next = (index + choices.length) % choices.length;
  studies.scrollTo({ left: next * studies.clientWidth });
}

choices.forEach((button, index) => {
  button.addEventListener('click', () => showStudy(index));
});
controls.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showStudy(activeStudy() + Number(button.dataset.step)));
});

studies.addEventListener('keydown', event => {
  if (event.target !== studies || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  showStudy(activeStudy() + (event.key === 'ArrowLeft' ? -1 : 1));
});

// Keep the selected title in sync with swipes and links to individual studies.
function updateStudy() {
  const current = activeStudy();
  if (current !== 0 && !movie.paused) movie.pause();
  choices.forEach((button, index) => {
    button.setAttribute('aria-pressed', index === current);
    studies.children[index].classList.toggle('inactive', index !== current);
  });
}
studies.addEventListener('scroll', updateStudy);
updateStudy();
controls.hidden = false;
