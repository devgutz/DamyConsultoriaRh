// Ilustrações do site. O vocabulário vem do símbolo da Damy: o losango largo,
// a coluna central com serifas e as hastes curvas. Nenhuma peça redesenha o símbolo.
// Classes "a-*" recebem movimento em src/css/70-animacoes.css.

const COR = {
  verde: '#20352d', verde2: '#29473b', verde3: '#3d5f50', salvia: '#839b89', salvia2: '#b4c4b6', salvia3: '#dfe6dc',
  creme: '#f5f0e6', creme2: '#ebe2d1', areia: '#d8bd90', terra: '#b86f53', terra2: '#9a513a', terra3: '#e6ad92',
};

let contador = 0;
const uid = (p) => `${p}${++contador}`;
export const reiniciarIds = () => { contador = 0; };

// Losango na proporção do símbolo (cerca de 1,7 : 1).
export const losango = (cx, cy, l, extra = '') => {
  const h = l / 1.7;
  return `<path d="M${cx - l / 2} ${cy}L${cx} ${cy - h / 2}L${cx + l / 2} ${cy}L${cx} ${cy + h / 2}Z" ${extra}/>`;
};

const cabelos = {
  curto: (c) => `<path d="M30 40C27 14 40 7 52 8c15 1 21 14 18 31-2-9-7-14-13-16-8 4-19 5-23 6-2 3-3 7-4 11Z" fill="${c}"/>`,
  coque: (c) => `<circle cx="50" cy="7" r="9" fill="${c}"/><path d="M29 43C26 19 38 11 50 11s24 8 21 32c-2-11-9-18-21-18s-19 7-21 18Z" fill="${c}"/>`,
  liso: (c) => `<path d="M27 74C22 48 22 9 51 9s28 39 23 65c-4 3-9 3-12 1V32c-9 0-17-3-21-8-3 6-5 9-5 14v37c-3 2-6 2-9-1Z" fill="${c}"/>`,
  crespo: (c) => `<path d="M31 45c-8-3-9-12-4-17-2-9 5-16 12-15 4-7 17-8 22-1 8-1 14 6 12 14 5 6 3 15-4 19-1-9-5-15-9-17-8 4-19 4-25 1-3 4-4 10-4 16Z" fill="${c}"/>`,
  raspado: (c) => `<path d="M31 37c-1-17 8-25 19-25s20 8 19 25c-3-8-8-12-19-12s-16 4-19 12Z" fill="${c}"/>`,
};

// Busto em caixa 100 x 130, sem traços faciais.
const pessoa = ({ x, y, e = 1, pele, cabelo, roupa, gola = COR.creme, tipo = 'curto', cls = '' }) => {
  const atras = tipo === 'liso' ? `<path d="M26 74C20 40 26 10 50 10s30 30 24 64Z" fill="${cabelo}"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${e})"><g class="${cls}">${atras}` +
    `<path d="M-4 131C-3 101 14 88 38 82h24c24 6 41 19 42 49Z" fill="${roupa}"/>` +
    `<path d="M36 82l14 24 14-24-4-3H40Z" fill="${gola}"/>` +
    `<path d="M41 55h18v26c0 6-18 6-18 0Z" fill="${pele}"/><path d="M41 64c5 5 13 5 18 0v7c-6 4-13 3-18-1Z" fill="#20352d" opacity=".16"/>` +
    `<ellipse cx="50" cy="42" rx="19" ry="24" fill="${pele}"/>${cabelos[tipo](cabelo)}</g></g>`;
};

const P = {
  ana: { pele: '#c98f6b', cabelo: '#2b211c', tipo: 'liso' },
  bia: { pele: '#7d4f38', cabelo: '#1c1714', tipo: 'crespo' },
  caio: { pele: '#e3b595', cabelo: '#6b4330', tipo: 'curto' },
  duda: { pele: '#a86d4c', cabelo: '#241a16', tipo: 'coque' },
  edu: { pele: '#5f3c2c', cabelo: '#17120f', tipo: 'raspado' },
  fabi: { pele: '#ecc4a6', cabelo: '#a8613d', tipo: 'coque' },
};

const svg = (w, h, cls, corpo) => `<svg class="arte ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${corpo}</svg>`;

// Haste curva, como as pontas do símbolo.
const haste = (x, y, e, cor, cls = '', espelho = false) =>
  `<g transform="translate(${x} ${y}) scale(${espelho ? -e : e} ${e})"><path class="${cls}" d="M0 0C-2-34 4-66-20-94c34 6 54 38 40 84Z" fill="${cor}"/></g>`;

// Hero da página inicial: pessoas em janelas que se encaixam, unidas pelo losango.
export const arteHero = () => {
  const [a, b, c] = [uid('h'), uid('h'), uid('h')];
  return svg(640, 700, 'arte-hero', `
<defs>
<clipPath id="${a}"><path d="M20 420V170a140 140 0 0 1 280 0v250Z"/></clipPath>
<clipPath id="${b}"><path d="M320 60h170a130 130 0 0 1 130 130v110H320Z"/></clipPath>
<clipPath id="${c}"><path d="M320 320h300v170a150 150 0 0 1-150 150H320Z"/></clipPath>
</defs>
${losango(310, 350, 760, `class="a-traco" pathLength="1" fill="none" stroke="${COR.creme}" stroke-width="2"`)}
<path class="a-traco a-t2" pathLength="1" d="M310 24v652" fill="none" stroke="${COR.creme}" stroke-width="2"/>
<path class="a-traco a-t2" pathLength="1" d="M276 24h68M276 676h68" fill="none" stroke="${COR.creme}" stroke-width="2"/>
<g class="a-peca a-p1"><g clip-path="url(#${a})"><path d="M0 0h320v440H0Z" fill="${COR.terra}"/><circle cx="220" cy="130" r="120" fill="${COR.terra3}" opacity=".45"/>${pessoa({ x: 38, y: 106, e: 2.46, ...P.bia, roupa: COR.creme, gola: COR.areia, cls: 'a-respira' })}</g></g>
<g class="a-peca a-p2"><g clip-path="url(#${b})"><path d="M320 60h300v240H320Z" fill="${COR.salvia2}"/>${losango(470, 180, 360, `fill="${COR.salvia}" opacity=".5"`)}${pessoa({ x: 338, y: 112, e: 1.5, ...P.caio, roupa: COR.verde3, cls: 'a-respira a-r2' })}${pessoa({ x: 456, y: 134, e: 1.34, ...P.ana, roupa: COR.terra2, gola: COR.terra3, cls: 'a-respira' })}</g></g>
<g class="a-peca a-p3"><g clip-path="url(#${c})"><path d="M320 320h300v320H320Z" fill="${COR.areia}"/><path d="M320 640V480a160 160 0 0 1 160 160Z" fill="${COR.creme2}"/>${pessoa({ x: 366, y: 378, e: 2.06, ...P.fabi, roupa: COR.terra2, gola: COR.creme, cls: 'a-respira a-r2' })}</g></g>
<g class="a-peca a-p4"><path d="M80 440h220v130a90 90 0 0 1-90 90H80Z" fill="${COR.verde3}"/><path d="M110 630v-44h48v-44h48v-44h64" fill="none" stroke="${COR.creme}" stroke-width="3"/>${haste(136, 584, .5, COR.terra3, 'a-haste')}${haste(184, 540, .5, COR.salvia2, 'a-haste')}</g>`);
};

// Estruturação: placas soltas que se alinham em torno de uma coluna.
export const arteEstruturacao = (rotulos = true) => {
  const placa = (y, cor, n) => `<g class="a-placa a-pl${n}">${losango(290, y + 16, 400, `fill="${COR.verde}" opacity=".18"`)}${losango(290, y, 400, `fill="${cor}"`)}${losango(290, y, 296, 'fill="none" stroke="#f5f0e6" stroke-opacity=".55" stroke-width="1.5"')}</g>`;
  const rot = (y, t, n) => `<g class="a-rotulo a-rt${n}"><path d="M492 ${y}h46" stroke="${COR.terra2}" stroke-width="1.5"/><text x="548" y="${y + 6}" class="arte-texto">${t}</text></g>`;
  return svg(rotulos ? 680 : 580, 600, 'arte-estruturacao', `
<path d="M250 40h80M250 570h80" stroke="${COR.verde}" stroke-width="10"/>
${placa(452, COR.salvia, 1)}<path d="M277 330h26v122h-26Z" fill="${COR.verde}"/>
${placa(316, COR.areia, 2)}<path d="M277 180h26v136h-26Z" fill="${COR.verde}"/>
${placa(180, COR.terra, 3)}<path d="M277 42h26v138h-26Z" fill="${COR.verde}"/><path d="M277 570h26V452h-26Z" fill="${COR.verde}" opacity=".92"/>
${rotulos ? rot(180, 'Rotinas', 1) + rot(316, 'Papéis', 2) + rot(452, 'Prioridades', 3) : ''}`);
};

// Recrutamento: um friso de pessoas e a moldura que encontra a vaga certa.
export const arteRecrutamento = (n = 6) => {
  const gente = [P.caio, P.duda, P.edu, P.ana, P.fabi, P.bia].slice(0, n);
  const fundos = [COR.verde3, COR.salvia, COR.verde3, COR.terra, COR.salvia, COR.verde3];
  const roupas = [COR.salvia2, COR.creme2, COR.areia, COR.creme, COR.verde, COR.terra3];
  const w = 200;
  const alvo = Math.min(3, n - 1);
  return svg(n * w + 20, 420, 'arte-recrutamento', gente.map((g, i) => {
    const id = uid('r'); const x = 10 + i * w; const topo = i === alvo ? 60 : 110;
    return `<g class="a-peca a-p${(i % 4) + 1}"><clipPath id="${id}"><path d="M${x} 420V${topo + 90}a90 90 0 0 1 180 0V420Z"/></clipPath><g clip-path="url(#${id})"><path d="M${x} 0h180v420H${x}Z" fill="${fundos[i]}"/>${pessoa({ x: x + 10, y: i === alvo ? 146 : 196, e: 1.6, ...g, roupa: roupas[i], gola: i % 2 ? COR.areia : COR.creme })}<path d="M${x} ${i === alvo ? 352 : 400}h180v80H${x}Z" fill="${roupas[i]}"/></g></g>`;
  }).join('') + `<g class="a-moldura">${losango(10 + alvo * w + 90, 214, 330, `fill="none" stroke="${COR.creme}" stroke-width="4"`)}<circle cx="${10 + alvo * w + 90}" cy="${214 - 330 / 3.4}" r="8" fill="${COR.creme}"/><circle cx="${10 + alvo * w + 90}" cy="${214 + 330 / 3.4}" r="8" fill="${COR.creme}"/></g>`);
};

// Treinamento: degraus em arco, com hastes que crescem.
export const arteTreinamento = () => {
  const arco = (x, h, cor, n) => `<path class="a-sobe a-s${n}" d="M${x} 560V${560 - h + 65}a65 65 0 0 1 130 0V560Z" fill="${cor}"/>`;
  const planta = (x, base, alt, n) => `<path class="a-traco a-t${n}" pathLength="1" d="M${x} ${base}v-${alt}" stroke="${COR.verde}" stroke-width="4" fill="none"/>${haste(x, base - alt * .2, .62, COR.verde2, `a-haste a-h${n}`)}${haste(x, base - alt * .5, .62, COR.verde3, `a-haste a-h${n}`, true)}`;
  return svg(580, 580, 'arte-treinamento', `
<circle class="a-sol" cx="400" cy="170" r="130" fill="${COR.terra3}"/>
${arco(20, 170, COR.salvia, 1)}${arco(155, 260, COR.terra, 2)}${arco(290, 350, COR.verde3, 3)}${arco(425, 440, COR.verde, 4)}
${planta(85, 390, 70, 1)}${planta(220, 300, 100, 2)}${planta(355, 210, 120, 3)}
<g class="a-peca a-p4">${losango(490, 78, 120, `fill="none" stroke="${COR.verde}" stroke-width="4"`)}${losango(490, 78, 52, `fill="${COR.terra2}"`)}</g>
<path d="M0 562h580" stroke="${COR.verde}" stroke-width="4"/>`);
};

// Lideranças: uma pessoa ao centro, em conversa com as demais.
export const arteLiderancas = () => {
  const [a] = [uid('l')];
  const roda = (x, y, r, fundo, g, roupa, n) => { const id = uid('l'); return `<g class="a-peca a-p${n}"><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="${fundo}"/><g clip-path="url(#${id})">${pessoa({ x: x - r * .72, y: y - r * .7, e: r / 69, ...g, roupa, cls: 'a-respira' })}</g></g>`; };
  return svg(640, 580, 'arte-liderancas', `
<g fill="none" stroke="${COR.creme}" stroke-width="2"><circle class="a-onda" cx="320" cy="290" r="190"/><circle class="a-onda a-o2" cx="320" cy="290" r="240"/><circle class="a-onda a-o3" cx="320" cy="290" r="286"/></g>
<g stroke="${COR.creme}" stroke-width="2" fill="none"><path class="a-traco" pathLength="1" d="M320 290L96 132"/><path class="a-traco" pathLength="1" d="M320 290L544 132"/><path class="a-traco a-t2" pathLength="1" d="M320 290L96 448"/><path class="a-traco a-t2" pathLength="1" d="M320 290L544 448"/></g>
${roda(96, 132, 72, COR.salvia2, P.caio, COR.verde3, 1)}${roda(544, 132, 72, COR.areia, P.bia, COR.verde, 2)}${roda(96, 448, 72, COR.areia, P.fabi, COR.terra2, 3)}${roda(544, 448, 72, COR.salvia2, P.edu, COR.creme, 4)}
<clipPath id="${a}"><path d="M200 430V260a120 120 0 0 1 240 0v170Z"/></clipPath><g clip-path="url(#${a})"><path d="M200 130h240v300H200Z" fill="${COR.verde}"/>${losango(320, 262, 300, `fill="${COR.verde3}"`)}${pessoa({ x: 218, y: 172, e: 2.04, ...P.duda, roupa: COR.terra3, gola: COR.creme, cls: 'a-respira a-r2' })}</g>`);
};

// Sobre: uma conversa entre duas pessoas.
export const arteSobre = () => {
  const [a, b] = [uid('s'), uid('s')];
  return svg(620, 620, 'arte-sobre', `
<clipPath id="${a}"><path d="M20 600V300a140 140 0 0 1 280 0v300Z"/></clipPath><clipPath id="${b}"><path d="M320 600V340a140 140 0 0 1 280 0v260Z"/></clipPath>
<g class="a-peca a-p1"><g clip-path="url(#${a})"><path d="M20 160h280v440H20Z" fill="${COR.salvia}"/>${pessoa({ x: 46, y: 270, e: 2.28, ...P.duda, roupa: COR.verde, gola: COR.terra3 })}<path d="M20 560h280v40H20Z" fill="${COR.verde}"/></g></g>
<g class="a-peca a-p2"><g clip-path="url(#${b})"><path d="M320 200h280v400H320Z" fill="${COR.terra}"/>${pessoa({ x: 346, y: 306, e: 2.28, ...P.caio, roupa: COR.creme2, gola: COR.areia })}</g></g>
<g class="a-peca a-p3">${losango(250, 110, 250, `fill="${COR.verde}"`)}<path d="M190 104h120M206 118h88" stroke="${COR.creme}" stroke-width="3"/></g>
<g class="a-peca a-p4">${losango(420, 150, 210, `fill="${COR.creme}" stroke="${COR.terra2}" stroke-width="3"`)}<path d="M372 150h96" stroke="${COR.terra2}" stroke-width="3"/></g>`);
};

// Ícones de linha, mesma espessura em todo o site.
const icone = (corpo, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${corpo}</svg>`;
export const ico = {
  seta: icone('<path d="M4 12h15M13 6l6 6-6 6"/>', 'ico-seta'),
  mais: icone('<path d="M5 12h14"/><path class="ico-v" d="M12 5v14"/>', 'ico-mais'),
  whatsapp: '<svg class="ico ico-wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.2-.6-2.400-1.300-3.200-2.700-.2-.3 0-.4.1-.6l.5-.6c.1-.2.1-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.900-.6 3 .9 2.300 2.700 4.100 5 5.100 1.900.8 2.700.7 3.600.4.6-.2 1.300-.7 1.400-1.300.1-.5.1-.9 0-1-.1-.1-.300-.200-.600-.3Z"/></svg>',
  estruturacao: icone('<path d="M12 3l9 5-9 5-9-5 9-5Z"/><path d="M3 12.500l9 5 9-5"/><path d="M3 17l9 5 9-5"/>'),
  recrutamento: icone('<path d="M12 2.500 22 12l-10 9.500L2 12 12 2.500Z"/><circle cx="12" cy="10" r="2.300"/><path d="M7.800 16c.5-2 2.100-3 4.200-3s3.700 1 4.200 3"/>'),
  treinamento: icone('<path d="M3 21h5v-5h5v-5h5V6"/><path d="M14.500 7.500 18 4l3.500 3.500"/>'),
  liderancas: icone('<circle cx="12" cy="12" r="3"/><path d="M6.500 6.500a8 8 0 0 0 0 11M17.500 6.500a8 8 0 0 1 0 11"/><path d="M3.500 3.700a12 12 0 0 0 0 16.600M20.500 3.700a12 12 0 0 1 0 16.600"/>'),
};
export const artes = { estruturacao: () => arteEstruturacao(false), recrutamento: () => arteRecrutamento(4), treinamento: arteTreinamento, liderancas: arteLiderancas };
