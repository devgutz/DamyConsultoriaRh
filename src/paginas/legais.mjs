import { readFileSync } from 'node:fs';
import { wa, site } from '../site.config.mjs';
import { titulo, migalhas, botaoWa } from '../componentes.mjs';
import { ico } from '../arte.mjs';

const ler = (n) => readFileSync(new URL(`../legal/${n}.html`, import.meta.url), 'utf8').trim()
  .replaceAll('{{telefone}}', site.telefone)
  .replaceAll('{{whatsapp-privacidade}}', wa('privacidade')).replaceAll('{{whatsapp-termos}}', wa('termos'));

const pagina = ({ fonte, linhas, intro, nome, ...p }) => ({
  ...p, temaTopo: 'claro',
  corpo: (r) => {
    const texto = ler(fonte);
    const indice = [...texto.matchAll(/<section id="([^"]+)">\s*<h2>(.*?)<\/h2>/g)];
    return `
<section class="legal-hero" aria-labelledby="t"><div class="caixa">${migalhas(r, nome, false)}
${titulo(linhas, 't', 'titulo-s')}<p class="s-sub entra">${intro}</p>
<p class="nota">Última atualização: <time datetime="${site.atualizadoEm}">26 de dezembro de 2026</time></p></div></section>
<div class="caixa legal-grade">
<nav class="indice" aria-label="Nesta página" data-indice><p>Nesta página</p><ol>${indice.map(([, id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>
<div class="legal-texto">${texto}</div></div>`;
  },
});

export const privacidade = pagina({
  id: 'privacidade', arquivo: 'politica-de-privacidade.html', assunto: 'privacidade', fonte: 'privacidade', nome: 'Política de Privacidade',
  titulo: 'Política de Privacidade | Damy Consultoria de RH',
  descricao: 'Saiba como a Damy Consultoria de RH trata dados enviados pelo WhatsApp e informações técnicas ligadas à navegação neste site.',
  linhas: ['Política de Privacidade'],
  intro: 'Como são tratados os dados ligados à navegação neste site e às mensagens que você decide enviar à Damy Consultoria de RH.',
});

export const termos = pagina({
  id: 'termos', arquivo: 'termos-de-uso.html', assunto: 'termos', fonte: 'termos', nome: 'Termos de Uso',
  titulo: 'Termos e Condições de Uso | Damy Consultoria de RH',
  descricao: 'Leia os Termos e Condições de Uso do site da Damy Consultoria de RH: acesso, informações sobre serviços, contato, direitos e responsabilidades.',
  linhas: ['Termos e Condições de Uso'],
  intro: 'Como o site da Damy Consultoria de RH pode ser utilizado e o que acontece quando você entra em contato pelos links apresentados aqui.',
});

export const naoEncontrada = {
  id: '404', arquivo: '404.html', assunto: 'geral', temaTopo: 'escuro', semIndice: true, absoluta: true,
  titulo: 'Página não encontrada | Damy Consultoria de RH',
  descricao: 'A página que você procura não existe ou mudou de endereço. Volte ao início ou fale com a Damy.',
  corpo: (r) => `
<section class="p404" aria-labelledby="t"><div class="caixa">
<svg class="p404-arte" viewBox="0 0 600 360" aria-hidden="true"><path class="a-traco" pathLength="1" d="M300 10 588 180 300 350 12 180Z"/><path class="a-traco a-t2" pathLength="1" d="M300 70 486 180 300 290 114 180Z"/></svg>
<p class="p404-num" aria-hidden="true">404</p>
${titulo(['Esta página saiu', 'do organograma.'], 't', 'titulo-s')}
<p class="s-sub entra">O endereço pode ter mudado ou nunca ter existido. O restante do site continua no lugar.</p>
<div class="acoes entra"><a class="botao botao-claro" href="${r}index.html"><span>Voltar ao início</span>${ico.seta}</a>${botaoWa('geral', 'Falar com a Damy', 'botao botao-vazado')}</div>
</div></section>`,
};
