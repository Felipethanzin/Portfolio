'use strict';
const $ = s => document.querySelector(s),
  $$ = s => Array.from(document.querySelectorAll(s));
const config = {
  email: 'felipemiguel.dev@gmail.com',
  instagram: ''
};
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu = $('#menu'),
  nav = $('#nav-links');

function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false')
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open))
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
window.addEventListener('resize', () => {
  if (innerWidth > 1050) closeMenu()
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu()
});
if (config.instagram) {
  const a = $('[data-contact="instagram"]');
  a.href = config.instagram;
  a.hidden = false
}
const photo = $('#profile-photo');
const favicon = $('link[rel="icon"]');

function setPhotoIcon() {
  if (!photo.naturalWidth) return;
  favicon.removeAttribute('type');
  favicon.href = photo.src;
  try {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const side = Math.min(photo.naturalWidth, photo.naturalHeight);
    ctx.beginPath();
    ctx.arc(32, 32, 32, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) * .3, side, side, 0, 0, 64, 64);
    favicon.type = 'image/png';
    favicon.href = c.toDataURL('image/png');
  } catch {}
}
photo.addEventListener('load', setPhotoIcon);
if (photo.complete && photo.naturalWidth) setPhotoIcon();
if (!reduced && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target)
    }
  }), {
    threshold: .06
  });
  $$('.reveal').forEach(e => observer.observe(e))
}
const back = $('#back-top'),
  sections = $$('main section[id]');
let scrollQueued = false;

function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.width = `${max>0?Math.max(0,Math.min(100,scrollY/max*100)):0}%`;
  back.hidden = scrollY < 650;
  let current = 'inicio';
  for (const section of sections) {
    if (section.getBoundingClientRect().top < innerHeight * .36) current = section.id
  }
  if (max > 0 && scrollY >= max - 5) current = 'contato';
  $$('.nav-links a').forEach(a => {
    const active = a.hash === '#' + current;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current')
  });
  scrollQueued = false
}
window.addEventListener('scroll', () => {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateScroll)
  }
}, {
  passive: true
});
window.addEventListener('resize', updateScroll);
updateScroll();
back.onclick = () => window.scrollTo({
  top: 0,
  behavior: reduced ? 'auto' : 'smooth'
});
$('#year').textContent = new Date().getFullYear();
const copy = $('#copy-email'),
  status = $('#contact-status');
let copyTimer;
copy.addEventListener('click', async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText(config.email);
    copied = true
  } catch {
    const field = document.createElement('textarea');
    field.value = config.email;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    try {
      copied = document.execCommand('copy')
    } catch {}
    field.remove()
  }
  status.textContent = copied ? 'E-mail copiado com sucesso.' : config.email;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    status.textContent = ''
  }, 4500)
});
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  $$('.skill').forEach(c => {
    c.hidden = b.dataset.filter !== 'all' && c.dataset.category !== b.dataset.filter;
    if (!c.hidden) c.classList.add('visible')
  });
  updateScroll()
}));
const dialog = $('#command'),
  input = $('#command-input'),
  results = $('#command-results');
let selected = 0;
const entries = $$('.nav-links a').map(a => ({
  id: a.hash.slice(1),
  title: a.textContent.trim()
}));
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function renderSearch() {
  const query = normalize(input.value.trim());
  const matches = entries.filter(e => normalize(e.title + ' ' + e.id).includes(query));
  selected = Math.max(0, Math.min(selected, matches.length - 1));
  results.replaceChildren();
  matches.forEach((entry, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = entry.title;
    b.classList.toggle('selected', i === selected);
    b.onclick = () => {
      dialog.close();
      location.hash = entry.id
    };
    results.append(b)
  });
  if (!matches.length) {
    const p = document.createElement('p');
    p.textContent = 'Nenhuma seção encontrada.';
    results.append(p)
  }
}

function openSearch() {
  if (dialog.open) return;
  input.value = '';
  selected = 0;
  renderSearch();
  dialog.showModal();
  input.focus()
}
$('#search').onclick = openSearch;
$('#close-command').onclick = () => dialog.close();
input.oninput = () => {
  selected = 0;
  renderSearch()
};
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close()
});
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    dialog.open ? dialog.close() : openSearch()
  }
  if (dialog.open && document.activeElement === input && ['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
    e.preventDefault();
    if (e.key === 'Enter') results.querySelector('.selected')?.click();
    else {
      selected += e.key === 'ArrowDown' ? 1 : -1;
      renderSearch()
    }
  }
});
if (!reduced) {
  const roles = ['Desenvolvimento Front-End', 'Infraestrutura de TI', 'Tecnologia & Desenvolvimento'];
  const role = $('#role-text');
  let index = 0,
    offset = roles[0].length,
    erasing = true;

  function type() {
    const value = roles[index];
    if (erasing) {
      offset--;
      role.textContent = value.slice(0, offset);
      if (offset <= 0) {
        erasing = false;
        index = (index + 1) % roles.length;
        setTimeout(type, 220);
        return
      }
    } else {
      offset++;
      role.textContent = value.slice(0, offset);
      if (offset >= value.length) {
        erasing = true;
        setTimeout(type, 2600);
        return
      }
    }
    setTimeout(type, erasing ? 30 : 58)
  }
  setTimeout(type, 3000)
}
const visual = $('.visual'),
  frame = $('#photo-frame');
if (!reduced && matchMedia('(pointer:fine)').matches) {
  visual.addEventListener('pointermove', e => {
    const r = visual.getBoundingClientRect();
    frame.style.setProperty('--ry', `${((e.clientX-r.left)/r.width-.5)*9}deg`);
    frame.style.setProperty('--rx', `${-((e.clientY-r.top)/r.height-.5)*9}deg`)
  });
  visual.addEventListener('pointerleave', () => {
    frame.style.setProperty('--ry', '0deg');
    frame.style.setProperty('--rx', '0deg')
  })
}
const canvas = $('#network'),
  ctx = canvas.getContext('2d');
if (ctx) {
  let w = 0,
    h = 0,
    points = [],
    animation = 0,
    visible = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    points = Array.from({
      length: Math.min(75, Math.max(20, Math.floor(w / 24)))
    }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - .5) * .28,
      vy: (Math.random() - .5) * .28
    }));
    draw()
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (!reduced && w && h) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h
      }
      ctx.fillStyle = '#53caff70';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j],
          d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 115) {
          ctx.strokeStyle = `rgba(66,179,255,${.15*(1-d/115)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke()
        }
      }
    }
  }

  function loop() {
    draw();
    animation = requestAnimationFrame(loop)
  }

  function sync() {
    cancelAnimationFrame(animation);
    if (!reduced && visible && !document.hidden) animation = requestAnimationFrame(loop)
  }
  resize();
  sync();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) new IntersectionObserver(e => {
    visible = e[0].isIntersecting;
    sync()
  }).observe(canvas);
  document.addEventListener('visibilitychange', sync)
}