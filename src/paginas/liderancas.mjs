import { arteLiderancas } from '../arte.mjs';
import { botaoWa, titulo, faq, migalhas, relacionados, chamada, foto } from '../componentes.mjs';

export default {
  id: 'liderancas', arquivo: 'desenvolvimento-de-liderancas.html', assunto: 'liderancas', temaTopo: 'escuro',
  titulo: 'Desenvolvimento de lideranças | Damy Consultoria de RH',
  descricao: 'Apoio para líderes melhorarem comunicação, acompanhamento de equipes e gestão do dia a dia. Conheça o desenvolvimento de lideranças da Damy.',
  corpo: (r) => `
<section class="s-hero s-hero-terra" aria-labelledby="t">
<div class="caixa l-hero">${migalhas(r, 'Desenvolvimento de lideranças')}
${titulo(['Ninguém nasce', 'sabendo liderar.'], 't', 'titulo-s')}
<div class="l-arte">${arteLiderancas()}</div>
<div class="l-lado"><p class="s-sub entra"><strong>Desenvolvimento de lideranças</strong> para quem já conduz pessoas ou acabou de assumir uma equipe. Trabalhamos conversas, acompanhamento e decisões que fazem parte do cotidiano.</p>
<div class="acoes entra">${botaoWa('liderancas', 'Conversar sobre meus líderes', 'botao botao-claro')}</div></div>
</div></section>

<section class="secao" aria-labelledby="p"><div class="caixa">
<div class="cabeca" data-revela><h2 id="p" class="titulo-2">Perguntas que todo líder se faz em silêncio</h2><p>São situações comuns de gestão. É a partir delas, e não de teoria solta, que o trabalho começa.</p></div>
<ul class="situacoes">
<li data-revela>Como dou um retorno difícil sem perder a pessoa?</li>
<li data-revela>Por que preciso repetir a mesma orientação?</li>
<li data-revela>Como cobrar quem até ontem era meu colega?</li>
<li data-revela>O que eu deveria delegar e ainda faço sozinho?</li>
<li data-revela>Quando intervir em um conflito da equipe?</li>
</ul></div></section>

<section class="secao fundo-verde" aria-labelledby="b"><div class="caixa">
<h2 id="b" class="titulo-2 estreito" data-revela>Três práticas que sustentam uma boa liderança</h2>
<div class="praticas">
<article data-revela><h3>Comunicação</h3><p>Orientar, ouvir e alinhar expectativas com clareza. Menos suposição, mais conversa objetiva.</p><p class="efeito">Ajuda a reduzir ruído e retrabalho.</p></article>
<article data-revela><h3>Acompanhamento</h3><p>Criar momentos regulares para olhar o trabalho e as necessidades de cada pessoa, sem vigiar.</p><p class="efeito">Dá visibilidade antes que o problema cresça.</p></article>
<article data-revela><h3>Gestão cotidiana</h3><p>Refletir sobre situações recorrentes e transformar o aprendizado em ações que cabem na semana.</p><p class="efeito">Torna as decisões mais consistentes.</p></article>
</div></div></section>

<section class="secao" aria-labelledby="c"><div class="caixa ciclo-grade">
<div data-revela><h2 id="c" class="titulo-2">Do contexto à aplicação</h2><p>Público, temas e forma de acompanhamento são definidos antes de começar, conforme os objetivos e o estágio da empresa.</p>${foto(r, 'liderancas', 'Homem em pé conduz uma conversa com a equipe ao lado de um quadro com notas.', [1200, 900], 'foto-gota')}</div>
<ol class="ciclo">
<li data-revela><h3>Contexto</h3><p>Entendemos o papel dos líderes e os desafios que surgem nas equipes.</p></li>
<li data-revela><h3>Foco</h3><p>Priorizamos as práticas de comunicação e gestão que faz sentido trabalhar agora.</p></li>
<li data-revela><h3>Aplicação</h3><p>Conduzimos as ações acordadas e avaliamos os próximos passos com a empresa.</p></li>
</ol></div></section>

<section class="secao fundo-creme" aria-labelledby="q"><div class="caixa indicado" data-revela>
<h2 id="q" class="titulo-3">Para quem é indicado</h2>
<ul class="marcas"><li>Profissionais recém-promovidos a cargos de gestão.</li><li>Gestores experientes que querem rever a forma de acompanhar pessoas.</li><li>Sócios que lideram a equipe diretamente.</li><li>Empresas que querem alinhar práticas entre diferentes líderes.</li></ul>
</div></section>

<section class="secao" aria-labelledby="f"><div class="caixa duvidas-grade"><div data-revela><h2 id="f" class="titulo-2">Dúvidas sobre desenvolvimento de lideranças</h2></div>
${faq([
    ['É individual ou em grupo?', 'O formato depende de quantos líderes participam e do objetivo da empresa. Ele é definido junto com você, antes da proposta.'],
    ['Serve para quem nunca liderou?', 'Serve. Quem está assumindo a primeira equipe costuma precisar de referências práticas para as conversas e rotinas que não fazia antes.'],
    ['O que a empresa precisa oferecer?', 'Tempo para que os líderes participem e espaço para aplicar o que foi combinado. O apoio da direção faz diferença.'],
    ['Quanto tempo dura?', 'A duração é definida na proposta, conforme os temas e o acompanhamento previstos. Não há um pacote fechado.'],
  ])}</div></section>
${relacionados(r, 'liderancas', { estruturacao: 'Liderar fica mais leve quando as regras são claras.', recrutamento: 'Líder preparado entrevista e recebe melhor.', treinamento: 'A equipe acompanha o que o líder pratica.' })}
${chamada('liderancas', 'Quem são os líderes que você quer apoiar?', 'Conte quantas pessoas são, há quanto tempo lideram e o que tem sido mais difícil.', 'Falar sobre lideranças')}`,
};
