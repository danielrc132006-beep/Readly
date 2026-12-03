// Portada: imagen (lazy) o portada generada con iniciales sobre un degradado de la paleta.
import { h } from '../ui.js';

// Primitivos (no semánticos): la portada generada es clara en ambos temas, igual que una portada impresa.
// [inicio, fin, tinta]: paleta Dub. Dos neutras (negro y papel) y un acento por portada: azul, naranja, verde, violeta.
const GRADS = [
  ['var(--charcoal)', 'var(--slate)', 'var(--canvas-white)'],
  ['var(--paper-mist)', 'var(--ash)', 'var(--charcoal)'],
  ['var(--electric-blue)', 'var(--deep-sapphire)', 'var(--canvas-white)'],
  ['var(--peach-wash)', '#fed7aa', 'var(--tangerine)'],
  ['var(--soft-mint)', '#bbf7d0', 'var(--vivid-green)'],
  ['var(--violet-wash)', '#ddd6fe', 'var(--lavender)'],
];
const hash = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const initials = t => String(t || '?').split(/\s+/).filter(w => w.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase() || String(t || '?')[0].toUpperCase();

export function generated(book, cls = '') {
  const [a, b, ink] = GRADS[hash(book.id || book.titulo) % GRADS.length];
  return h('div', { class: `cover cover--gen ${cls}`, style: { background: `linear-gradient(150deg, ${a}, ${b})`, color: ink }, 'aria-hidden': 'true' }, initials(book.titulo));
}

export function cover(book, cls = '') {
  if (!book.portada_url) return generated(book, cls);
  const wrap = h('div', { class: `cover ${cls}` });
  const img = h('img', { src: book.portada_url, alt: '', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' });
  img.addEventListener('error', () => wrap.replaceWith(generated(book, cls)), { once: true });
  wrap.append(img);
  return wrap;
}
