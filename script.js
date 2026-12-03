const $ = id => document.getElementById(id);
const pick = a => a[Math.floor(Math.random() * a.length)];

function floatUp(icon) {
  const s = document.createElement('span');
  s.textContent = icon || pick(['🧡', '💖', '🌸', '✨', '☀️']);
  s.style.left = Math.random() * 95 + 'vw';
  s.style.fontSize = 14 + Math.random() * 20 + 'px';
  s.style.animationDuration = 6 + Math.random() * 6 + 's';
  $('sky').appendChild(s);
  setTimeout(() => s.remove(), 12000);
}
setInterval(floatUp, 600);

const cardWatch = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('show');
}), { threshold: 0.2 });
document.querySelectorAll('.card').forEach(c => cardWatch.observe(c));

// 99% bar
function runBar() {
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / 4000, 1);
    const v = Math.round(99 * (1 - Math.pow(1 - t, 3)));
    $('fill').style.width = v + '%';
    $('runner').style.left = v + '%';
    $('num').textContent = v + '%';
    $('status').textContent =
      v < 40 ? 'The bar is rising... 👀' :
      v < 75 ? 'Oh wow, Disha Ji! 😮' :
      v < 99 ? 'Almost there, just a little more... 🔥' :
      'It hit 99% today!! 🎉 Big round of applause! 👏';
    if (t < 1) requestAnimationFrame(step);
    else for (let i = 0; i < 25; i++) setTimeout(() => floatUp('🎉'), i * 60);
  }
  requestAnimationFrame(step);
}
const barWatch = new IntersectionObserver((list, obs) => {
  if (list[0].isIntersecting) { obs.disconnect(); runBar(); }
}, { threshold: 0.5 });
barWatch.observe($('barBox'));

// phone sleep
let timer;
$('sleepBtn').onclick = () => {
  const asleep = $('scene').classList.toggle('sleep');
  clearInterval(timer);
  $('bubbles').innerHTML = '';
  $('phoneFace').textContent = asleep ? '😴' : '📱';
  $('sleepBtn').textContent = asleep ? 'Wake the phone up 👀' : 'Put the phone to sleep 😴';
  $('sleepText').textContent = asleep ? 'Shhh... the phone is asleep 🤫 Now think in peace... (yes yes, about me 😜)' : '';
  if (!asleep) return;
  timer = setInterval(() => {
    const b = document.createElement('span');
    b.textContent = pick(['💭', '🧡', '💭', '🥰']);
    b.style.left = 20 + Math.random() * 60 + '%';
    $('bubbles').appendChild(b);
    setTimeout(() => b.remove(), 3000);
  }, 450);
};

const replies = [
  'That smile! That is all I wanted 🥰',
  'I knew you were smiling 😌',
  'You are about to say "I hate you", right? 😜',
  'Keep laughing like this, my princess 👑'
];
let n = 0;
$('smileBtn').onclick = () => {
  $('smileText').textContent = replies[n++ % replies.length];
  for (let i = 0; i < 30; i++) setTimeout(floatUp, i * 40);
};
