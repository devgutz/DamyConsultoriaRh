import { arteTreinamento } from '../arte.mjs';
import { botaoWa, titulo, faq, migalhas, relacionados, chamada, foto } from '../componentes.mjs';

export default {
  id: 'treinamento', arquivo: 'treinamento-e-desenvolvimento.html', assunto: 'treinamento', temaTopo: 'claro',
  titulo: 'Treinamento e desenvolvimento de equipes | Damy RH',
  descricao: 'Treinamento empresarial planejado a partir das necessidades reais da equipe. Veja como a Damy identifica prioridades e apoia a aplicação no trabalho.',
  corpo: (r) => `
<section class="s-hero s-hero-areia" aria-labelledby="t">
<div class="caixa s-grade s-inverte">
<div>${migalhas(r, 'Treinamento e desenvolvimento')}
${titulo(['Aprender só vale', 'quando chega', 'à rotina.'], 't', 'titulo-s')}
<p class="s-sub entra"><strong>Treinamento e desenvolvimento de equipes</strong> a partir de situações reais de trabalho. Primeiro entendemos o que precisa mudar na prática. Depois escolhemos o tema e o formato.</p>
<div class="acoes entra">${botaoWa('treinamento', 'Conversar sobre minha equipe')}</div></div>
<div class="s-arte">${arteTreinamento()}</div>
</div></section>

<section class="secao" aria-labelledby="p"><div class="caixa contraste">
<div data-revela><h2 id="p" class="titulo-2">Por que tanto treinamento se perde?</h2><p class="grande">Porque começa pelo conteúdo. A palestra é boa, a equipe gosta e, na semana seguinte, tudo volta a ser como antes.</p></div>
<ul data-revela><li>O tema foi escolhido sem ouvir quem faz o trabalho.</li><li>Ninguém definiu o que deveria mudar depois.</li><li>Faltou tempo, ferramenta ou apoio para aplicar.</li><li>A liderança não acompanhou o que foi aprendido.</li></ul>
</div></section>

<section class="secao fundo-terra" aria-labelledby="c"><div class="caixa">
<h2 id="c" class="titulo-2 estreito" data-revela>Um degrau de cada vez</h2>
<ol class="degraus">
<li data-revela><h3>Escuta</h3><p>Compreendemos os desafios percebidos por quem acompanha a equipe e mapeamos situações de trabalho em que desenvolver pessoas pode ajudar.</p></li>
<li data-revela><h3>Priorização</h3><p>Selecionamos as necessidades mais relevantes e combinamos objetivos, público, temas e formato.</p></li>
<li data-revela><h3>Execução</h3><p>As ações são realizadas ou acompanhadas conforme as etapas previstas na proposta.</p></li>
<li data-revela><h3>Aplicação</h3><p>Pensamos em como levar o aprendizado para a rotina, com o acompanhamento definido no escopo.</p></li>
</ol></div></section>

<section class="secao" aria-labelledby="b"><div class="caixa beneficios">
<div class="beneficios-foto" data-revela><h2 id="b" class="titulo-2">O que esse cuidado traz</h2>${foto(r, 'treinamento', 'Quatro pessoas de uma equipe conversam e sorriem em volta de um tablet.', [1200, 900], 'foto-folha')}</div>
<div data-revela><h3>Investimento com direção</h3><p>A empresa sabe por que está treinando, quem participa e o que espera observar depois.</p></div>
<div data-revela><h3>Conteúdo que conversa com o trabalho</h3><p>Exemplos e atividades partem de situações que a equipe reconhece.</p></div>
<div data-revela><h3>Pessoas mais preparadas para crescer</h3><p>O desenvolvimento deixa de ser um evento isolado e passa a fazer parte da gestão.</p></div>
</div></section>

<section class="secao fundo-creme" aria-labelledby="q"><div class="caixa indicado" data-revela>
<h2 id="q" class="titulo-3">Para quem é indicado</h2>
<ul class="marcas"><li>Equipes que assumiram novas funções ou processos.</li><li>Empresas com retrabalho ou falhas recorrentes de comunicação.</li><li>Gestores que querem planejar o desenvolvimento do time.</li><li>Áreas de RH que precisam priorizar ações de aprendizagem.</li></ul>
</div></section>

<section class="secao" aria-labelledby="f"><div class="caixa duvidas-grade"><div data-revela><h2 id="f" class="titulo-2">Dúvidas sobre treinamento empresarial</h2></div>
${faq([
    ['Vocês têm um catálogo de cursos?', 'O trabalho não começa por um catálogo. Os temas são definidos depois de entender a necessidade da equipe e os objetivos da empresa.'],
    ['Já sei qual tema quero. Posso contratar direto?', 'Traga o tema para a conversa. Vamos entender o que motivou a escolha e confirmar se ele responde ao desafio que você quer resolver.'],
    ['O treinamento é presencial ou on-line?', 'O formato depende do público, do objetivo e das condições da empresa. Ele é combinado na proposta.'],
    ['Como saber se funcionou?', 'Antes de começar, combinamos o que a empresa espera observar na rotina. É essa referência que orienta o acompanhamento previsto no escopo.'],
  ])}</div></section>
${relacionados(r, 'treinamento', { estruturacao: 'Processo claro mostra o que a equipe precisa saber.', recrutamento: 'Saber o que se desenvolve ajuda a definir o que se contrata.', liderancas: 'O líder é quem ajuda o aprendizado a permanecer.' })}
${chamada('treinamento', 'O que a sua equipe precisa fazer melhor?', 'Descreva uma situação do dia a dia. Ela já diz muito sobre qual desenvolvimento faz sentido.', 'Falar sobre treinamento')}`,
};
