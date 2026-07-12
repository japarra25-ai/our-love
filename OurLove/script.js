const s = id => document.getElementById(id); const screens = ['welcome', 'letter', 'gallery', 'final']; function show(x) { screens.forEach(i => s(i).classList.remove('active')); s(x).classList.add('active') }
const txt = `Hi my love ❤️

Thank you for giving us another chance.

I know I hurt you and I regret it.

I promise to love you with actions, communication and consistency.

I love you.

Forever,
Alexander`;
let i = 0; function type() { if (i < txt.length) { s('typing').textContent += txt[i++]; setTimeout(type, 35) } else s('toGallery').style.display = 'inline-block' }
s('start').onclick = () => { show('letter'); type() }
const imgs = ['photos/1.jpeg', 'photos/2.jpeg', 'photos/3.jpeg', 'photos/4.jpeg', 'photos/5.jpeg']; const caps = ['Our first memory ❤️', 'Together ❤️', 'Distance means nothing ❤️', 'My favorite smile ❤️', 'See you soon ❤️']; let p = 0;
s('toGallery').onclick = () => show('gallery'); function upd() { s('photo').src = imgs[p]; s('caption').textContent = caps[p] } upd(); s('prev').onclick = () => { p = (p + imgs.length - 1) % imgs.length; upd() }; s('next').onclick = () => { p = (p + 1) % imgs.length; upd() }
s('toFinal').onclick = () => show('final');
const start = new Date('2024-01-18'); setInterval(() => { let d = Math.floor((Date.now() - start) / 86400000); s('counter').textContent = '❤️ Together for ' + d + ' days ❤️' }, 1000);
setInterval(() => { let h = document.createElement('div'); h.className = 'heart'; h.textContent = '❤️'; h.style.left = Math.random() * 100 + 'vw'; h.style.fontSize = (16 + Math.random() * 24) + 'px'; document.getElementById('hearts').appendChild(h); setTimeout(() => h.remove(), 8000) }, 300)
