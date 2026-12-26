import { arteRecrutamento } from '../arte.mjs';
import { botaoWa, titulo, faq, migalhas, relacionados, chamada, foto } from '../componentes.mjs';

export default {
  id: 'recrutamento', arquivo: 'recrutamento-e-selecao.html', assunto: 'recrutamento', temaTopo: 'escuro',
  titulo: 'Recrutamento e seleção para empresas | Damy Consultoria',
  descricao: 'Defina o perfil, organize as etapas e decida com mais segurança quem contratar. Conheça o serviço de recrutamento e seleção da Damy para empresas.',
  corpo: (r) => `
<section class="s-hero s-hero-verde" aria-labelledby="t">
<div class="caixa">${migalhas(r, 'Recrutamento e seleção')}
<div class="r-topo">${titulo(['A contratação certa', 'começa antes da vaga.'], 't', 'titulo-s')}
<div><p class="s-sub entra"><strong>Recrutamento e seleção para empresas</strong> que querem trocar a pressa por critério. Apoiamos a definição do perfil, a condução das etapas e a leitura das informações para decidir.</p>
<div class="acoes entra">${botaoWa('recrutamento', 'Conversar sobre uma vaga', 'botao botao-claro')}</div></div></div>
</div>
<div class="r-friso">${arteRecrutamento()}</div>
</section>

<section class="secao" aria-labelledby="p"><div class="caixa">
<h2 id="p" class="titulo-2 estreito" data-revela>Onde a seleção costuma travar</h2>
<ul class="travas">
<li data-revela><strong>O perfil é vago.</strong><span>“Alguém proativo” não ajuda a escolher. Sem critério, cada entrevista vira uma conversa diferente.</span></li>
<li data-revela><strong>As etapas se arrastam.</strong><span>Sem combinar quem faz o quê, a resposta demora e bons candidatos seguem para outra empresa.</span></li>
<li data-revela><strong>A decisão é no feeling.</strong><span>Faltam informações comparáveis, e a escolha depende de quem causou a melhor impressão.</span></li>
</ul></div></section>

<section class="secao fundo-creme" aria-labelledby="a"><div class="caixa perguntas-grade">
<div class="fixa" data-revela><h2 id="a" class="titulo-2">Antes de divulgar, respondemos juntos</h2><p>Esse alinhamento evita critérios vagos e torna o processo mais compreensível para todos, inclusive para quem se candidata.</p>${foto(r, 'recrutamento', 'Duas mulheres em uma entrevista de trabalho, com computador e anotações sobre a mesa.', [1200, 900], 'foto-arco')}</div>
<ol class="perguntas">
<li data-revela>O que essa pessoa vai resolver nos primeiros meses?</li>
<li data-revela>Quais requisitos são indispensáveis e quais podem ser aprendidos?</li>
<li data-revela>Como é a equipe que vai recebê-la?</li>
<li data-revela>Quem participa das entrevistas e quem decide?</li>
<li data-revela>Como e quando os candidatos terão retorno?</li>
</ol></div></section>

<section class="secao" aria-labelledby="c"><div class="caixa">
<div class="cabeca" data-revela><h2 id="c" class="titulo-2">Como conduzimos</h2><p>As responsabilidades da empresa e da consultoria ficam claras antes do início.</p></div>
<ol class="esteira">
<li data-revela><h3>Entendimento da vaga</h3><p>A empresa apresenta o contexto da contratação e os requisitos necessários para a função.</p></li>
<li data-revela><h3>Definição do processo</h3><p>Combinamos escopo, etapas, responsabilidades e forma de comunicação com os candidatos.</p></li>
<li data-revela><h3>Condução das etapas</h3><p>O processo segue o que foi contratado, com cuidado no tratamento dos dados de quem participa.</p></li>
<li data-revela><h3>Apoio à decisão</h3><p>Reunimos o que foi observado em cada etapa para apoiar uma escolha alinhada à vaga. A decisão final é da empresa.</p></li>
</ol></div></section>

<section class="secao fundo-verde" aria-labelledby="b"><div class="caixa ganhos">
<h2 id="b" class="titulo-2" data-revela>O que a empresa ganha com um processo claro</h2>
<ul><li data-revela><h3>Critério compartilhado</h3><p>Todos os entrevistadores avaliam a partir da mesma referência.</p></li><li data-revela><h3>Etapas proporcionais</h3><p>Cada vaga pede um processo do tamanho dela, sem fases que não ajudam a decidir.</p></li><li data-revela><h3>Respeito a quem se candidata</h3><p>Comunicação e devolutivas combinadas desde o começo.</p></li></ul>
</div></section>

<section class="secao" aria-labelledby="q"><div class="caixa indicado" data-revela>
<h2 id="q" class="titulo-3">Para quem é indicado</h2>
<ul class="marcas"><li>Empresas com uma vaga importante para preencher.</li><li>Gestores que entrevistam sem apoio de um RH.</li><li>Negócios que querem padronizar a forma de avaliar candidatos.</li><li>Áreas de RH que precisam de reforço em um processo específico.</li></ul>
<p class="aviso">Está procurando emprego? Este site não recebe currículos. Por favor, não envie dados pessoais pelo canal de contato.</p>
</div></section>

<section class="secao fundo-creme" aria-labelledby="f"><div class="caixa duvidas-grade"><div data-revela><h2 id="f" class="titulo-2">Dúvidas sobre recrutamento e seleção</h2></div>
${faq([
    ['Posso contratar o serviço para uma única vaga?', 'Pode. Conte qual é a função, o contexto da contratação e a urgência. A possibilidade de atendimento é avaliada no primeiro contato.'],
    ['Quem decide a contratação?', 'A empresa. A consultoria organiza as informações obtidas nas etapas para apoiar uma decisão mais segura.'],
    ['Existe garantia de que a pessoa vai ficar?', 'Não. A permanência depende também da integração, da liderança e das condições de trabalho. As condições do serviço são descritas na proposta.'],
    ['Como ficam os dados dos candidatos?', 'Eles devem ser usados apenas para o processo seletivo, por canais combinados entre a empresa e a Damy. As responsabilidades de cada parte são definidas no início do projeto.'],
  ])}</div></section>
${relacionados(r, 'recrutamento', { estruturacao: 'Para que admissão e integração também tenham um caminho.', treinamento: 'O que não se contrata pronto pode ser desenvolvido.', liderancas: 'Quem recebe a nova pessoa faz diferença.' })}
${chamada('recrutamento', 'Qual vaga você precisa preencher?', 'Conte a função e o momento da equipe. Não é necessário enviar currículos nem dados de candidatos agora.', 'Falar sobre recrutamento')}`,
};
