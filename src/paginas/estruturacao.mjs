import { arteEstruturacao } from '../arte.mjs';
import { botaoWa, titulo, faq, migalhas, relacionados, chamada, foto } from '../componentes.mjs';

const comparacao = [
  ['Cada gestor contrata, orienta e desliga do seu jeito.', 'Rotinas descritas, com começo, meio e responsável.'],
  ['Dúvidas de pessoal param na mesa do dono.', 'Papéis definidos: cada um sabe o que decide e o que encaminha.'],
  ['Combinados existem só na memória de quem estava lá.', 'Registros simples, que a empresa consegue manter.'],
  ['Tudo é urgente, então nada é tratado a fundo.', 'Prioridades em sequência, no ritmo que a equipe suporta.'],
];

export default {
  id: 'estruturacao', arquivo: 'estruturacao-de-rh.html', assunto: 'estruturacao', temaTopo: 'claro',
  titulo: 'Estruturação de RH para empresas | Damy Consultoria de RH',
  descricao: 'Organize rotinas, papéis e processos de RH com uma consultoria ajustada à realidade da sua empresa. Veja como a Damy trabalha a estruturação de RH.',
  corpo: (r) => `
<section class="s-hero s-hero-claro" aria-labelledby="t">
<div class="caixa s-grade">
<div>${migalhas(r, 'Estruturação de RH')}
${titulo(['Um RH que funciona', 'sem depender', 'de improviso.'], 't', 'titulo-s')}
<p class="s-sub entra"><strong>Estruturação de RH para empresas</strong> que cresceram mais rápido do que seus processos. Mapeamos o que já existe, definimos prioridades e organizamos a gestão de pessoas no tamanho certo.</p>
<div class="acoes entra">${botaoWa('estruturacao', 'Conversar sobre meu RH')}</div></div>
<div class="s-arte">${arteEstruturacao()}</div>
</div></section>

<section class="secao" aria-labelledby="p"><div class="caixa">
<div class="cabeca" data-revela><h2 id="p" class="titulo-2">O que muda quando há estrutura</h2><p>Nenhuma destas situações é falta de vontade. É falta de um caminho combinado.</p></div>
<div class="compara" data-revela><table><caption class="sr">Comparação entre a rotina sem estrutura e a rotina com processos definidos</caption><thead><tr><th scope="col">Sem estrutura</th><th scope="col">Com processos definidos</th></tr></thead><tbody>${comparacao.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
</div></section>

<section class="secao fundo-salvia" aria-labelledby="b"><div class="caixa pilha-grade">
<div class="fixa" data-revela><h2 id="b" class="titulo-2">O que organizamos</h2><p>A estruturação não parte de um modelo pronto. Parte da forma como a empresa opera hoje.</p>${foto(r, 'estruturacao', 'Equipe reunida enquanto uma mulher organiza notas adesivas na parede.', [1200, 900], 'foto-folha')}</div>
<div class="pilha">
<article data-revela><h3>Rotinas</h3><p>Levantamos como acontecem admissões, integrações, conversas de acompanhamento e outras rotinas de pessoas. Identificamos onde há etapas pouco claras ou decisões que dependem de uma só pessoa.</p></article>
<article data-revela><h3>Papéis</h3><p>Definimos quem conduz, quem aprova e quem precisa ser informado, para que lideranças e áreas de apoio trabalhem com a mesma referência.</p></article>
<article data-revela><h3>Prioridades</h3><p>Transformamos o diagnóstico em uma sequência de ações viáveis. O que é essencial vem primeiro. O restante entra quando a base estiver firme.</p></article>
</div></div></section>

<section class="secao" aria-labelledby="c"><div class="caixa">
<h2 id="c" class="titulo-2 estreito" data-revela>Como o trabalho acontece</h2>
<ol class="passos-v">
<li data-revela><h3>Conversa inicial</h3><p>Entendemos como a empresa lida hoje com pessoas, processos e responsabilidades.</p></li>
<li data-revela><h3>Diagnóstico</h3><p>Identificamos prioridades e combinamos o que será tratado no projeto, em proposta específica.</p></li>
<li data-revela><h3>Organização e acompanhamento</h3><p>Estruturamos as ações acordadas e acompanhamos a aplicação conforme o que foi contratado.</p></li>
</ol></div></section>

<section class="secao fundo-creme" aria-labelledby="q"><div class="caixa indicado" data-revela>
<h2 id="q" class="titulo-3">Para quem é indicado</h2>
<ul class="marcas"><li>Empresas criando suas primeiras rotinas de RH.</li><li>Negócios em que o dono ou o financeiro acumula a gestão de pessoas.</li><li>Áreas de RH que querem revisar práticas antigas.</li><li>Gestores que precisam de uma referência comum para decidir.</li></ul>
</div></section>

<section class="secao" aria-labelledby="f"><div class="caixa duvidas-grade"><div data-revela><h2 id="f" class="titulo-2">Dúvidas sobre estruturação de RH</h2></div>
${faq([
    ['Preciso contratar alguém de RH antes?', 'Não. Parte do trabalho é justamente definir quem cuidará de cada rotina com a equipe que existe hoje. Se fizer sentido criar uma função de RH, isso aparece no diagnóstico.'],
    ['A consultoria substitui o departamento pessoal ou o contador?', 'Não. Folha de pagamento, encargos e obrigações trabalhistas continuam com os profissionais responsáveis. A estruturação trata da organização das rotinas de gestão de pessoas.'],
    ['Dá para começar por um processo só?', 'Dá. O escopo pode ser uma necessidade pontual ou um conjunto de processos, conforme a avaliação feita no início.'],
    ['Quanto tempo leva?', 'Depende de quantas rotinas entram no projeto e da disponibilidade da equipe. O prazo é definido na proposta, depois do diagnóstico.'],
  ])}</div></section>
${relacionados(r, 'estruturacao', { recrutamento: 'Com papéis claros, fica mais fácil dizer quem a empresa procura.', treinamento: 'Rotina nova pede gente preparada para usá-la.', liderancas: 'São os líderes que mantêm o processo vivo.' })}
${chamada('estruturacao', 'Vamos olhar para o seu RH de perto?', 'Conte como a gestão de pessoas funciona hoje. A conversa inicial serve para entender o cenário e dizer se este serviço faz sentido.', 'Falar sobre estruturação de RH')}`,
};
