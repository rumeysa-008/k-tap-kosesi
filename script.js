// Mobil menü
const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', false);
  }
});

// Proje kaydırıcı
const slider = document.getElementById('slider');
const step = () => slider.querySelector('article:not([hidden])').offsetWidth + 20;
document.getElementById('prev').onclick = () => slider.scrollBy({ left: -step(), behavior: 'smooth' });
document.getElementById('next').onclick = () => slider.scrollBy({ left: step(), behavior: 'smooth' });

// Kaydırırken aktif menüyü işaretle
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    menu.querySelectorAll('a').forEach(a =>
      a.classList.toggle('active', a.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach(s => observer.observe(s));

// İletişim formu: ziyaretçinin e-posta uygulamasını açar
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  location.href = 'mailto:ornek@mail.com?subject=' +
    encodeURIComponent('Kitap önerisi: ' + data.get('ad')) +
    '&body=' + encodeURIComponent(data.get('mesaj'));
});

document.getElementById('yil').textContent = new Date().getFullYear();

// Kitap arama ve kategori filtresi
const ara = document.getElementById('ara');
const katButtons = document.querySelectorAll('.kategoriler button');
let kat = 'hepsi';
function filtrele() {
  const q = ara.value.toLocaleLowerCase('tr');
  let found = 0;
  slider.querySelectorAll('article').forEach(a => {
    a.hidden = !((kat === 'hepsi' || a.dataset.kat === kat) &&
      a.textContent.toLocaleLowerCase('tr').includes(q));
    if (!a.hidden) found++;
  });
  document.getElementById('bos').hidden = found > 0;
  slider.scrollLeft = 0;
}
ara.addEventListener('input', filtrele);
katButtons.forEach(b => b.addEventListener('click', () => {
  kat = b.dataset.kat;
  katButtons.forEach(x => x.setAttribute('aria-pressed', x === b));
  filtrele();
}));

// Koyu tema (tercih tarayıcıda saklanır)
const root = document.documentElement;
try { if (localStorage.getItem('tema') === 'dark') root.classList.add('dark'); } catch {}
document.getElementById('tema').addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  try { localStorage.setItem('tema', dark ? 'dark' : 'light'); } catch {}
});
