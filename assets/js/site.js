(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
function cabecalho() {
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
function secaoAtual() {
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
function revelar() {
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
function ilustracoes() {
  const io = new IntersectionObserver((itens) => {
    itens.forEach((i) => i.target.classList.toggle('pausa', !i.isIntersecting));
  }, { threshold: 0.1 });
  $$('.arte').forEach((a) => io.observe(a));
}
function faq() {
  $$('[data-faq] details').forEach((item) => {
    const resumo = $('summary', item);
    const resposta = $('.faq-resposta', item);
    let animacao;
    resumo.addEventListener('click', (e) => {
      if (calmo.matches) return;
      e.preventDefault();
      const abrir = !item.open || item.classList.contains('fechando');
      const de = item.open ? resposta.offsetHeight : 0;
      animacao?.cancel();
      item.open = true;
      item.classList.toggle('fechando', !abrir);
      animacao = resposta.animate(
        { height: [`${de}px`, abrir ? `${resposta.scrollHeight}px` : '0px'], opacity: abrir ? [0.2, 1] : [1, 0] },
        { duration: 380, easing: 'cubic-bezier(.2,.7,.15,1)' },
      );
      animacao.onfinish = () => { if (!abrir) item.open = false; item.classList.remove('fechando'); };
    });
  });
}
function paineis() {
  const grupo = $('[data-paineis]');
  if (!grupo) return;
  const largo = matchMedia('(min-width: 62rem)');
  const itens = $$('.painel', grupo);
  const abrir = (p) => itens.forEach((x) => x.classList.toggle('aberto', x === p));
  itens.forEach((p) => {
    p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') abrir(p); });
    p.addEventListener('focusin', () => { if ($('a', p).matches(':focus-visible')) abrir(p); });
    let fechado = false;
    p.addEventListener('pointerdown', () => { fechado = !p.classList.contains('aberto'); });
    p.addEventListener('click', (e) => {
      if (largo.matches && fechado && e.pointerType === 'touch') { e.preventDefault(); abrir(p); }
      fechado = false;
    });
  });
}
function seletor() {
  const caixa = $('[data-seletor]');
  if (!caixa) return;
  const previa = $('[data-previa]', caixa);
  const botao = $('.botao', caixa);
  const aplicar = (opcao, animar) => {
    previa.textContent = opcao.dataset.msg;
    botao.href = opcao.dataset.wa;
    if (animar && !calmo.matches) previa.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 350, easing: 'ease-out' });
  };
  caixa.addEventListener('change', (e) => aplicar(e.target, true));
  const marcada = $('input:checked', caixa);
  if (marcada) aplicar(marcada, false);
}
function flutuante() {
  const botao = $('[data-flutuante]');
  const areas = $$('main > :first-child, [data-fim], .rodape');
  const visiveis = new Set();
  const estreita = matchMedia('(max-width: 61.99rem)');
  let descendo = false;
  let anterior = scrollY;
  const atualizar = () => botao.classList.toggle('oculto', visiveis.size > 0 || (estreita.matches && descendo));
  botao.classList.add('oculto');
  const io = new IntersectionObserver((itens) => {
    itens.forEach((i) => (i.isIntersecting ? visiveis.add(i.target) : visiveis.delete(i.target)));
    atualizar();
  }, { rootMargin: '-15% 0px 0px' });
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - anterior) < 8) return;
    descendo = scrollY > anterior;
    anterior = scrollY;
    atualizar();
  }, { passive: true });
  areas.forEach((a) => io.observe(a));
}
function ano() {
  $$('[data-ano]').forEach((el) => {
    const inicial = Number(el.dataset.ano);
    const atual = new Date().getFullYear();
    if (atual > inicial) el.textContent = `${inicial}–${atual}`;
  });
}
[cabecalho, secaoAtual, revelar, ilustracoes, faq, paineis, seletor, flutuante, ano].forEach((iniciar) => iniciar());
})();
