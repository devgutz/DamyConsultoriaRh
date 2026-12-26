import { cabecalho, secaoAtual } from './cabecalho.js';
import { revelar, ilustracoes } from './movimento.js';
import { faq, paineis, seletor, flutuante, ano } from './interacoes.js';

[cabecalho, secaoAtual, revelar, ilustracoes, faq, paineis, seletor, flutuante, ano].forEach((iniciar) => iniciar());
