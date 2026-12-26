import { servicos } from '../site.config.mjs';
import { arteHero, artes, ico } from '../arte.mjs';
import { botaoWa, link, titulo, faq, seletor, foto } from '../componentes.mjs';

const desafios = [
  ['Dificuldade em contratar', 'A vaga fica aberta, os candidatos não combinam e cada entrevistador procura uma coisa diferente.', 'Alinhar o perfil e organizar as etapas antes de divulgar.', 1],
  ['Alta rotatividade', 'As pessoas saem e a empresa recomeça do zero, sem entender com clareza o que está por trás.', 'Olhar para contratação, integração e gestão como partes do mesmo processo.', 0],
  ['Falta de processos internos', 'Férias, admissões, conversas de retorno: cada caso é resolvido de um jeito.', 'Mapear as rotinas e definir como cada uma deve funcionar.', 0],
  ['Lideranças despreparadas', 'Bons técnicos viraram gestores e aprenderam a liderar sozinhos, no susto.', 'Trabalhar comunicação, acompanhamento e situações reais de gestão.', 3],
  ['Equipes desalinhadas', 'Há esforço, mas as expectativas não estão claras e o trabalho volta.', 'Identificar o que precisa ser desenvolvido e planejar ações aplicáveis.', 2],
  ['RH sem estrutura', 'Alguém do financeiro ou o próprio dono cuida de pessoas no tempo que sobra.', 'Começar pelo essencial, com prioridades compatíveis com o tamanho da empresa.', 0],
];

const duvidas = [
  ['Minha empresa precisa já ter um RH?', 'Não. Estruturar os processos pode ser justamente o ponto de partida. O primeiro passo é entender o que a empresa já faz e quais rotinas precisam de atenção.'],
  ['A consultoria atende empresas pequenas?', 'Sim, a proposta é ajustar o trabalho ao momento da empresa. Na conversa inicial avaliamos a demanda e dizemos com franqueza se o serviço faz sentido agora.'],
  ['Posso contratar só um serviço?', 'Pode. Você pode trazer uma necessidade pontual, como preencher uma vaga, ou um desafio mais amplo de gestão de pessoas. O escopo é combinado antes de começar.'],
  ['Como funciona o primeiro contato?', 'Você envia uma mensagem pelo WhatsApp contando, em linhas gerais, o momento da empresa e o desafio. A partir daí combinamos a conversa inicial. Esse contato não gera compromisso de contratação.'],
  ['Quanto custa e quanto tempo leva?', 'Depende do escopo. Valores, etapas e prazos são apresentados em proposta específica, depois que entendemos a necessidade da empresa.'],
  ['O atendimento é presencial ou on-line?', 'O formato é combinado em cada projeto, conforme o serviço e a localização da empresa. Conte onde vocês estão na primeira mensagem.'],
  ['A Damy garante o resultado de uma contratação ou de um treinamento?', 'Não prometemos resultados que dependem também de outras pessoas e do contexto da empresa. O compromisso é com um processo claro, critérios combinados e acompanhamento conforme a proposta.'],
  ['Posso enviar currículos ou dados de colaboradores?', 'Espere um pouco. No primeiro contato, descreva apenas a necessidade. O envio de dados de pessoas é feito depois, por um canal e com uma finalidade combinados.'],
];

export default {
  id: 'inicio', arquivo: 'index.html', assunto: 'geral', temaTopo: 'escuro',
  titulo: 'Consultoria de RH para empresas | Damy Consultoria de RH',
  descricao: 'Consultoria de RH para pequenas e médias empresas: estruturação de RH, recrutamento e seleção, treinamento e desenvolvimento de lideranças. Fale com a Damy.',
  corpo: (r) => `
<section class="hero" aria-labelledby="hero-t">
<div class="caixa hero-grade">
<div class="hero-texto">
${titulo(['Pessoas bem', 'desenvolvidas', 'transformam', 'empresas.'], 'hero-t')}
<p class="hero-sub entra">A Damy é uma consultoria de RH para pequenas e médias empresas. Ajudamos a estruturar processos, contratar melhor, desenvolver lideranças e preparar equipes para crescer.</p>
<div class="acoes entra">${botaoWa('geral', 'Falar com uma consultora', 'botao botao-claro')}${link('#servicos', 'Conhecer nossas soluções', 'link link-claro')}</div>
</div>
<div class="hero-arte">${arteHero(`${r}assets/img/fotos/inicio-700.webp`)}</div>
</div>
</section>

<section class="secao desafios" id="desafios" aria-labelledby="des-t">
<div class="caixa">
<div class="cabeca" data-revela><h2 id="des-t" class="titulo-2">O problema raramente é só “falta de gente boa”.</h2>
<p>Quase sempre há um processo por trás. Veja se alguma destas situações acontece na sua empresa e por onde a consultoria pode começar.</p></div>
<ul class="desafios-lista">${desafios.map(([t, d, s, i]) => `
<li data-revela><h3>${t}</h3><p>${d}</p><p class="resposta">${ico.seta}<span>${s} <a href="${r}${servicos[i].arquivo}">${servicos[i].nome}</a></span></p></li>`).join('')}
</ul>
</div>
</section>

<section class="secao servicos" id="servicos" aria-labelledby="ser-t">
<div class="caixa"><div class="cabeca" data-revela><h2 id="ser-t" class="titulo-2">Quatro frentes para cuidar da gestão de pessoas</h2><p>Cada uma funciona sozinha. Juntas, cobrem o caminho de quem entra, aprende, cresce e passa a liderar.</p></div>
<div class="paineis" data-paineis data-revela>${servicos.map((s, i) => `
<article class="painel painel-${s.id}${i ? '' : ' aberto'}">
<div class="painel-arte">${artes[s.id]()}</div>
<div class="painel-texto"><span class="painel-num" aria-hidden="true">0${i + 1}</span>${ico[s.id]}<h3><a href="${r}${s.arquivo}">${s.nome}</a></h3><div class="painel-corpo"><p>${s.resumo}</p><span class="painel-ir" aria-hidden="true">Conhecer o serviço ${ico.seta}</span></div></div>
</article>`).join('')}
</div></div>
</section>

<section class="secao sobre" id="sobre" aria-labelledby="sob-t">
<div class="caixa sobre-grade">
<div class="sobre-arte" data-revela>${foto(r, 'sobre', 'Duas mulheres conversam frente a frente em uma mesa junto à janela de um escritório.', [1200, 800], 'foto-petala')}<svg class="sobre-losango" viewBox="0 0 170 100" aria-hidden="true"><path d="M0 50 85 0 170 50 85 100Z"/></svg></div>
<div class="sobre-texto">
<h2 id="sob-t" class="titulo-2" data-revela>Antes de propor, a gente escuta.</h2>
<p class="grande" data-revela>Para a Damy, cuidar das pessoas também é cuidar do futuro da empresa. E isso começa por entender como ela funciona hoje.</p>
<p data-revela>Nenhuma empresa parte do zero. Há acordos informais, hábitos que dão certo e rotinas que só existem na cabeça de alguém. O trabalho da consultoria é reconhecer o que já funciona, nomear o que atrapalha e transformar isso em prática que a equipe consiga manter.</p>
<p data-revela>Por isso não chegamos com um modelo pronto. Chegamos com perguntas, definimos prioridades junto com você e acompanhamos a aplicação do que foi combinado.</p>
<dl class="principios" data-revela><div><dt>Escuta do contexto</dt><dd>O ponto de partida é a rotina real, não a teoria.</dd></div><div><dt>Prioridades claras</dt><dd>Primeiro o que destrava, depois o que aprimora.</dd></div><div><dt>Ações aplicáveis</dt><dd>O plano precisa caber no dia a dia da equipe.</dd></div></dl>
</div>
</div>
</section>

<section class="secao jornada" id="como-funciona" aria-labelledby="jor-t">
<div class="caixa"><h2 id="jor-t" class="titulo-2" data-revela>Da primeira conversa ao plano em prática</h2>
<div class="trilha">
<svg class="trilha-linha" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true"><path class="trilha-fundo" d="M0 70C170 70 190 70 260 110S420 230 560 215 760 330 900 330 1100 330 1200 330"/><path class="trilha-ativa" pathLength="1" d="M0 70C170 70 190 70 260 110S420 230 560 215 760 330 900 330 1100 330 1200 330"/></svg>
<ol>
<li data-revela><span class="passo" aria-hidden="true"><b>1</b></span><h3>Conversa inicial</h3><p>Você apresenta o momento da empresa, seus objetivos e os desafios da área de pessoas.</p></li>
<li data-revela><span class="passo" aria-hidden="true"><b>2</b></span><h3>Diagnóstico</h3><p>Entendemos o contexto, identificamos prioridades e definimos juntos o escopo da consultoria.</p></li>
<li data-revela><span class="passo" aria-hidden="true"><b>3</b></span><h3>Plano de ação</h3><p>Organizamos as próximas etapas e acompanhamos a implementação conforme o serviço combinado.</p></li>
</ol></div></div>
</section>

<section class="secao diferenciais" id="diferenciais" aria-labelledby="dif-t">
<div class="caixa diferenciais-grade">
<h2 id="dif-t" class="titulo-2" data-revela>O que você pode esperar de trabalhar com a Damy</h2>
<ul>
<li data-revela><h3>Escopo combinado antes de começar</h3><p>Etapas, responsabilidades e condições ficam claras na proposta. Você sabe o que está contratando.</p></li>
<li data-revela><h3>Conversa direta</h3><p>O contato é com a Damaris, pelo WhatsApp, sem formulário nem cadastro no site.</p></li>
<li data-revela><h3>Do pontual ao amplo</h3><p>Dá para resolver uma necessidade específica ou organizar um conjunto de processos de RH.</p></li>
<li data-revela><h3>Franqueza sobre resultados</h3><p>Não vendemos promessa. Explicamos o que o trabalho pode apoiar e o que depende da empresa.</p></li>
</ul>
</div>
</section>

<section class="secao duvidas" id="duvidas" aria-labelledby="duv-t">
<div class="caixa duvidas-grade"><div class="duvidas-intro" data-revela><h2 id="duv-t" class="titulo-2">Perguntas que costumam vir antes</h2><p>Não encontrou a sua? Mande pelo WhatsApp, mesmo que ainda seja só uma ideia.</p>${botaoWa('geral', 'Perguntar à Damy', 'botao botao-linha')}</div>
${faq(duvidas)}</div>
</section>

<section class="final" id="contato" aria-labelledby="con-t" data-fim>
<div class="caixa final-grade">
<div data-revela><img class="final-simbolo" src="${r}assets/img/damy-simbolo.webp" alt="" width="356" height="271" loading="lazy"><h2 id="con-t" class="titulo-1">Vamos falar sobre a sua empresa?</h2><p>Escolha um assunto e a conversa já começa pelo ponto certo.</p></div>
<div data-revela>${seletor()}</div>
</div>
</section>`,
};
