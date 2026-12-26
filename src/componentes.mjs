import { site, servicos, mensagens, wa } from './site.config.mjs';
import { ico } from './arte.mjs';

export const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const botaoWa = (assunto, texto, classe = 'botao') =>
  `<a class="${classe}" href="${wa(assunto)}" target="_blank" rel="noopener noreferrer">${ico.whatsapp}<span>${texto}</span><span class="sr">(abre o WhatsApp em nova aba)</span></a>`;

export const link = (href, texto, classe = 'link') => `<a class="${classe}" href="${href}"><span>${texto}</span>${ico.seta}</a>`;

// Título com entrada linha a linha. Cada item do array é uma linha.
export const titulo = (linhas, id, classe = '') =>
  `<h1 id="${id}" class="titulo-1 ${classe}">${linhas.map((l) => `<span class="linha"><span>${l}</span></span>`).join(' ')}</h1>`;

// Fotografia com duas larguras. Arquivos em assets/img/fotos/.
export const foto = (r, nome, alt, [w, h], classe = '', tamanhos = '(min-width: 60rem) 34rem, 92vw') =>
  `<img class="foto ${classe}" src="${r}assets/img/fotos/${nome}-1200.webp" srcset="${r}assets/img/fotos/${nome}-640.webp 640w, ${r}assets/img/fotos/${nome}-1200.webp 1200w" sizes="${tamanhos}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;

const marca = (r, destino, extra = '') => `<a class="marca" href="${destino}"${extra}>
<span class="marca-simbolo"><img src="${r}assets/img/damy-simbolo-p.webp" alt="" width="178" height="136"></span>
<span class="marca-nome"><strong>Damy</strong><small>Consultoria de RH</small></span><span class="sr">, página inicial</span></a>`;

export const cabecalho = ({ r, id, assunto }) => {
  const h = id === 'inicio' ? '' : `${r}index.html`;
  const itens = [['servicos', 'Serviços'], ['sobre', 'Sobre'], ['como-funciona', 'Como trabalhamos'], ['duvidas', 'Dúvidas']];
  const emServico = servicos.some((s) => s.id === id);
  return `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo" data-topo>
<div class="caixa topo-linha">
${marca(r, id === 'inicio' ? '#conteudo' : `${r}index.html`, id === 'inicio' ? ' aria-current="page"' : '')}
<nav class="menu" id="menu" aria-label="Principal">
<ul class="menu-lista">
${itens.map(([a, t]) => `<li><a href="${h}#${a}"${id === 'inicio' ? ` data-secao="${a}"` : ''}${emServico && a === 'servicos' ? ' class="ativo"' : ''}>${t}</a></li>`).join('\n')}
</ul>
<div class="menu-extra">
<p>Serviços</p>
<ul>${servicos.map((s) => `<li><a href="${r}${s.arquivo}"${s.id === id ? ' aria-current="page"' : ''}>${s.nome}</a></li>`).join('')}</ul>
${botaoWa(assunto, 'Falar com uma consultora')}
</div>
</nav>
${botaoWa(assunto, 'Falar no WhatsApp', 'botao botao-p topo-cta')}
<button class="menu-botao" type="button" aria-expanded="false" aria-controls="menu"><span class="sr">Abrir menu</span><i></i><i></i></button>
</div>
<div class="progresso" aria-hidden="true"></div>
</header>`;
};

export const rodape = ({ r, id, assunto }) => {
  const h = id === 'inicio' ? '' : `${r}index.html`;
  return `<footer class="rodape">
<div class="caixa">
<div class="rodape-grade">
<div class="rodape-marca">${marca(r, id === 'inicio' ? '#conteudo' : `${r}index.html`)}
<p>Consultoria de RH para empresas que querem organizar processos e desenvolver pessoas.</p></div>
<nav aria-labelledby="rod-servicos"><h2 id="rod-servicos">Serviços</h2><ul>${servicos.map((s) => `<li><a href="${r}${s.arquivo}">${s.nome}</a></li>`).join('')}</ul></nav>
<nav aria-labelledby="rod-site"><h2 id="rod-site">A consultoria</h2><ul><li><a href="${h}#sobre">Sobre a Damy</a></li><li><a href="${h}#como-funciona">Como trabalhamos</a></li><li><a href="${h}#diferenciais">Diferenciais</a></li><li><a href="${h}#duvidas">Dúvidas frequentes</a></li></ul></nav>
<div><h2>Contato</h2><ul><li><a href="${wa(assunto)}" target="_blank" rel="noopener noreferrer">WhatsApp ${site.telefone}<span class="sr"> (abre em nova aba)</span></a></li><li><a href="${r}politica-de-privacidade.html">Política de Privacidade</a></li><li><a href="${r}termos-de-uso.html">Termos de Uso</a></li></ul></div>
</div>
<div class="rodape-fim"><p>© <span data-ano="${site.anoInicial}">${site.anoInicial}</span> ${site.nome}. Todos os direitos reservados.</p><p>Site por ${site.credito.url ? `<a href="${site.credito.url}" target="_blank" rel="noopener">${site.credito.nome}<span class="sr"> (abre em nova aba)</span></a>` : `<strong>${site.credito.nome}</strong>`}</p></div>
</div>
</footer>
<a class="flutuante" data-flutuante href="${wa(assunto)}" target="_blank" rel="noopener noreferrer">${ico.whatsapp}<span class="flutuante-texto">Conversar</span><span class="sr">com a Damy no WhatsApp (abre em nova aba)</span></a>`;
};

export const migalhas = (r, nome, servico = true) => `<nav class="migalhas" aria-label="Você está em"><ol><li><a href="${r}index.html">Início</a></li>${servico ? `<li><a href="${r}index.html#servicos">Serviços</a></li>` : ''}<li aria-current="page">${nome}</li></ol></nav>`;

export const faq = (itens) => `<div class="faq" data-faq>${itens.map(([p, t]) => `
<details><summary><h3>${p}</h3>${ico.mais}</summary><div class="faq-resposta"><p>${t}</p></div></details>`).join('')}
</div>`;

export const relacionados = (r, id, textos) => `<section class="secao relacionados" aria-labelledby="rel-t">
<div class="caixa"><h2 id="rel-t" class="titulo-3" data-revela>Costuma caminhar junto</h2>
<ul class="rel-lista">${servicos.filter((s) => s.id !== id).map((s) => `<li data-revela><a href="${r}${s.arquivo}">${ico[s.id]}<strong>${s.nome}</strong><span>${textos[s.id]}</span>${ico.seta}</a></li>`).join('')}</ul></div></section>`;

export const chamada = (assunto, h, p, botao) => `<section class="chamada" id="conversa" aria-labelledby="cta-t" data-fim>
<div class="caixa chamada-dentro"><div data-revela><h2 id="cta-t" class="titulo-2">${h}</h2></div><div class="chamada-lado" data-revela><p>${p}</p>${botaoWa(assunto, botao, 'botao botao-claro')}<p class="nota">Você revisa a mensagem antes de enviar.</p></div></div>
<svg class="chamada-linhas" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M600 40 960 250 600 460 240 250Z M600 -60 1130 250 600 560 70 250Z M600 -160 1300 250 600 660-100 250Z M600-200v900"/></svg></section>`;

export const seletor = () => {
  const op = [['geral', 'Consultoria de RH'], ...servicos.map((s) => [s.id, s.nome]), ['indefinido', 'Ainda não sei']];
  return `<div class="seletor" data-seletor>
<fieldset><legend>Sobre o que você quer conversar?</legend><div class="opcoes">${op.map(([k, t], i) => `<label><input type="radio" name="assunto" value="${k}" data-wa="${wa(k)}" data-msg="${esc(mensagens[k])}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></fieldset>
<div class="previa"><p class="previa-rotulo">Sua mensagem</p><p class="previa-balao" aria-live="polite" data-previa>${mensagens.geral}</p></div>
${botaoWa('geral', 'Abrir conversa no WhatsApp', 'botao botao-claro')}
<p class="nota">O texto chega pronto e você pode editar antes de enviar. Nada é salvo neste site.</p></div>`;
};
