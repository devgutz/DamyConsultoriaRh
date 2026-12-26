import { $, $$, calmo } from './util.js';

export function faq() {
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

// Painéis de serviço: abrem ao passar o mouse, ao tocar ou ao receber foco.
export function paineis() {
  const grupo = $('[data-paineis]');
  if (!grupo) return;
  const largo = matchMedia('(min-width: 62rem)');
  const itens = $$('.painel', grupo);
  const abrir = (p) => itens.forEach((x) => x.classList.toggle('aberto', x === p));
  itens.forEach((p) => {
    p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') abrir(p); });
    p.addEventListener('focusin', () => { if ($('a', p).matches(':focus-visible')) abrir(p); });
    // Em telas largas de toque, o primeiro toque abre o painel e o segundo segue o link.
    let fechado = false;
    p.addEventListener('pointerdown', () => { fechado = !p.classList.contains('aberto'); });
    p.addEventListener('click', (e) => {
      if (largo.matches && fechado && e.pointerType === 'touch') { e.preventDefault(); abrir(p); }
      fechado = false;
    });
  });
}

// Escolha do assunto: troca a prévia e o link do WhatsApp. Nada é enviado ou salvo.
export function seletor() {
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

export function flutuante() {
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
  // Em telas estreitas o botão sai enquanto a pessoa lê descendo e volta quando ela sobe.
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - anterior) < 8) return;
    descendo = scrollY > anterior;
    anterior = scrollY;
    atualizar();
  }, { passive: true });
  areas.forEach((a) => io.observe(a));
}

export function ano() {
  $$('[data-ano]').forEach((el) => {
    const inicial = Number(el.dataset.ano);
    const atual = new Date().getFullYear();
    if (atual > inicial) el.textContent = `${inicial}–${atual}`;
  });
}
