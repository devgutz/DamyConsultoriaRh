import { $$, calmo } from './util.js';

// Revela blocos na rolagem. Só o que está abaixo da dobra é escondido antes.
export function revelar() {
  if (calmo.matches) return;
  const io = new IntersectionObserver((itens) => {
    itens.forEach((i) => {
      if (!i.isIntersecting && i.boundingClientRect.top > 0) return;
      i.target.classList.remove('espera');
      io.unobserve(i.target);
    });
  }, { rootMargin: '0px 0px -8%' });
  $$('[data-revela]').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    const irmaos = [...el.parentElement.children].filter((x) => x.hasAttribute('data-revela'));
    const ordem = irmaos.indexOf(el);
    if (irmaos.length > 1 && getComputedStyle(el.parentElement).gridTemplateColumns.split(' ').length > 1) {
      el.style.setProperty('--atraso', `${Math.min(ordem, 4) * 0.09}s`);
    }
    el.classList.add('espera');
    io.observe(el);
  });
}

// Mantém as ilustrações paradas enquanto não aparecem.
export function ilustracoes() {
  const io = new IntersectionObserver((itens) => {
    itens.forEach((i) => i.target.classList.toggle('pausa', !i.isIntersecting));
  }, { threshold: 0.1 });
  $$('.arte').forEach((a) => io.observe(a));
}
