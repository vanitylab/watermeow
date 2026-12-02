const LINKS = {
  twitter: 'https://x.com/watermeowmeow',
  pumpfun: 'https://pump.fun/coin/Cg6Ufgjq4s8DaLCmkBdLSSewkh23C8ndogkrHzdUpump',
};

function updateLinks(links = LINKS) {
  document.querySelectorAll('[data-link]').forEach(link => {
    if (links[link.dataset.link]) link.href = links[link.dataset.link];
  });
}
updateLinks();

const music = document.querySelector('#music');
const sound = document.querySelector('#sound');
const hint = document.querySelector('#hint');

const video = document.querySelector('#video');
let interacted = false;
let resumeMusic = false;
music.volume = 0.20;
video.volume = 0.20;

function updateSound() {
  const playing = !music.paused;
  sound.setAttribute('aria-pressed', String(playing));
  sound.textContent = playing ? 'sound: on ♫' : 'sound: off ♫';
  hint.textContent = playing ? 'now playing: meow meow meow ♫' : 'a little silence. still a little silly.';
}
async function playMusic() {
  try { await music.play(); } catch { hint.textContent = 'tap sound to start the meow music ♫'; }
}
function firstInteraction(event) {
  if (interacted || event.target.closest?.('#sound, #video')) return;
  interacted = true;
  if (video.paused) playMusic();
}
document.addEventListener('pointerdown', firstInteraction);
document.addEventListener('keydown', firstInteraction);
document.addEventListener('touchstart', firstInteraction, { passive: true });
document.addEventListener('wheel', firstInteraction, { passive: true });
music.addEventListener('play', updateSound);
music.addEventListener('pause', updateSound);
sound.addEventListener('click', () => {
  interacted = true;
  if (music.paused) playMusic(); else music.pause();
});

const cat = document.querySelector('#cat');
let danceTimer;
cat.addEventListener('click', () => {
  cat.classList.add('zoomies');
  clearTimeout(danceTimer);
  danceTimer = setTimeout(() => cat.classList.remove('zoomies'), 1600);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = cat.getBoundingClientRect();
  const pop = document.createElement('span');
  pop.className = 'pop';
  pop.textContent = ['🍉', '♡', 'にゃん!'][Math.floor(Math.random() * 3)];
  pop.style.left = `${rect.left + rect.width / 2 + (Math.random() - .5) * 130}px`;
  pop.style.top = `${rect.top + 70}px`;
  document.body.append(pop);
  setTimeout(() => pop.remove(), 1000);
});

video.addEventListener('play', () => {
  resumeMusic = !music.paused || !interacted;
  interacted = true;
  music.pause();
});
function resumeAfterVideo() {
  if (resumeMusic) {
    resumeMusic = false;
    playMusic();
  }
}
video.addEventListener('pause', resumeAfterVideo);
video.addEventListener('ended', resumeAfterVideo);
