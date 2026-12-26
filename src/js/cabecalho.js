import { $, $$ } from './util.js';

export function cabecalho() {
  const topo = $('[data-topo]');
  const botao = $('.menu-botao', topo);
  const menu = $('.menu', topo);
  const estreita = matchMedia('(max-width: 61.99rem)');
  let anterior = scrollY;
  let agendado = false;

  const rolar = () => {
    agendado = false;
    const y = Math.max(0, scrollY);
    topo.classList.toggle('rolou', y > 40);
    if (Math.abs(y - anterior) > 6) {
      topo.classList.toggle('recolhido', y > anterior && y > 400);
      anterior = y;
    }
  };
  addEventListener('scroll', () => {
    if (!agendado) { agendado = true; requestAnimationFrame(rolar); }
  }, { passive: true });
  rolar();

  const fora = $$('main, footer, .flutuante, .pular');
  const alternar = (abrir, devolverFoco = false) => {
    topo.classList.toggle('aberto', abrir);
    botao.setAttribute('aria-expanded', String(abrir));
    $('.sr', botao).textContent = abrir ? 'Fechar menu' : 'Abrir menu';
    document.documentElement.style.overflow = abrir ? 'hidden' : '';
    fora.forEach((el) => { el.inert = abrir; });
    if (devolverFoco) botao.focus();
  };
  botao.addEventListener('click', () => alternar(!topo.classList.contains('aberto')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) alternar(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && topo.classList.contains('aberto')) alternar(false, true); });
  estreita.addEventListener('change', () => alternar(false));
}

// Marca no menu (ou no índice das páginas legais) a seção que está sendo lida.
export function secaoAtual() {
  const links = $$('[data-secao], [data-indice] a');
  const alvos = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (!alvos.length) return;
  const visiveis = new Set();
  const io = new IntersectionObserver((itens) => {
    itens.forEach((i) => (i.isIntersecting ? visiveis.add(i.target) : visiveis.delete(i.target)));
    const atual = alvos.find((a) => visiveis.has(a));
    links.forEach((a) => {
      const ativo = Boolean(atual) && a.hash === `#${atual.id}`;
      a.classList.toggle('ativo', ativo);
      if (ativo) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-25% 0px -60%' });
  alvos.forEach((a) => io.observe(a));
}
