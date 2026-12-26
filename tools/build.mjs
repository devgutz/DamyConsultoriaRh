// Gera as páginas HTML, o CSS, o JavaScript, o sitemap e o robots a partir de src/.
// Sem dependências: basta Node 20 ou superior. Uso: node tools/build.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { site, servicos } from '../src/site.config.mjs';
import { cabecalho, rodape, esc } from '../src/componentes.mjs';
import { reiniciarIds } from '../src/arte.mjs';
import inicio from '../src/paginas/inicio.mjs';
import estruturacao from '../src/paginas/estruturacao.mjs';
import recrutamento from '../src/paginas/recrutamento.mjs';
import treinamento from '../src/paginas/treinamento.mjs';
import liderancas from '../src/paginas/liderancas.mjs';
import { privacidade, termos, naoEncontrada } from '../src/paginas/legais.mjs';

const raiz = new URL('../', import.meta.url);
const ler = (p) => readFileSync(new URL(p, raiz), 'utf8');
const gravar = (p, t) => { writeFileSync(new URL(p, raiz), t); console.log(`${p}  ${(t.length / 1024).toFixed(1)} KB`); };
const versao = (t) => createHash('sha256').update(t).digest('hex').slice(0, 8);

// CSS: junta os arquivos em ordem e remove comentários e espaços.
const css = readdirSync(new URL('src/css/', raiz)).filter((f) => f.endsWith('.css')).sort().map((f) => ler(`src/css/${f}`)).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};]) ?/g, '$1').replace(/;}/g, '}').trim();

// JavaScript: une os módulos em um só arquivo, que também funciona abrindo o HTML direto do disco.
const js = `(() => {\n'use strict';\n${['util', 'cabecalho', 'movimento', 'interacoes', 'principal'].map((m) => ler(`src/js/${m}.js`)).join('\n')
  .replace(/^import .*$/gm, '').replace(/^export /gm, '').replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*\n+/g, '\n')}})();\n`;

gravar('assets/css/site.css', css);
gravar('assets/js/site.js', js);
const vCss = versao(css);
const vJs = versao(js);

const csp = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests";
const url = (p) => site.url + (p.arquivo === 'index.html' ? '' : p.arquivo);
const idOrg = `${site.url}#organizacao`;

const dados = (p) => {
  const org = {
    '@type': 'Organization', '@id': idOrg, name: site.nome, url: site.url, logo: `${site.url}assets/img/apple-touch-icon.png`,
    description: 'Consultoria de RH para empresas: estruturação de processos, recrutamento e seleção, treinamento e desenvolvimento de lideranças.',
    telephone: site.telefoneInternacional,
    contactPoint: { '@type': 'ContactPoint', telephone: site.telefoneInternacional, contactType: 'customer service', availableLanguage: 'pt-BR' },
  };
  const pagina = { '@type': 'WebPage', '@id': `${url(p)}#pagina`, url: url(p), name: p.titulo, description: p.descricao, inLanguage: 'pt-BR', isPartOf: { '@id': `${site.url}#site` } };
  if (p.id === 'inicio') {
    org.hasOfferCatalog = { '@type': 'OfferCatalog', name: 'Serviços de consultoria de RH', itemListElement: servicos.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nome, description: s.resumo, url: site.url + s.arquivo } })) };
    return [org, { '@type': 'WebSite', '@id': `${site.url}#site`, name: site.nome, url: site.url, inLanguage: 'pt-BR', publisher: { '@id': idOrg } }, pagina];
  }
  const servico = servicos.find((s) => s.id === p.id);
  const nome = servico?.nome ?? p.titulo.split(' | ')[0];
  const trilha = { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: site.url }, { '@type': 'ListItem', position: 2, name: nome, item: url(p) }] };
  if (!servico) return [pagina, trilha];
  return [{ '@type': 'Service', name: nome, serviceType: nome, description: p.descricao, url: url(p), provider: { '@type': 'Organization', '@id': idOrg, name: site.nome, url: site.url, telephone: site.telefoneInternacional }, audience: { '@type': 'BusinessAudience', audienceType: 'Empresas' } }, pagina, trilha];
};

const montar = (p) => {
  reiniciarIds();
  // A 404 pode ser servida em qualquer nível de pasta, por isso usa caminhos absolutos.
  const r = p.absoluta ? new URL(site.url).pathname : '';
  const og = `${site.url}assets/img/og-${servicos.some((s) => s.id === p.id) ? p.id : 'inicio'}.jpg`;
  const ctx = { r, id: p.id, assunto: p.assunto };
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.descricao)}">
${p.semIndice ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(p)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${site.nome}">
<meta property="og:url" content="${url(p)}">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(p.descricao)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.titulo)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.titulo)}">
<meta name="twitter:description" content="${esc(p.descricao)}">
<meta name="twitter:image" content="${og}">`}
<meta name="theme-color" content="${p.id === 'liderancas' ? '#98503a' : p.temaTopo === 'escuro' ? '#20352d' : '#f5f0e6'}">
<link rel="icon" href="${r}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${r}assets/img/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${r}assets/img/apple-touch-icon.png">
<link rel="preload" href="${r}assets/fonts/playfair-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/site.css?v=${vCss}">
<noscript><link rel="stylesheet" href="${r}assets/css/sem-js.css"></noscript>
<script src="${r}assets/js/site.js?v=${vJs}" defer></script>
${p.semIndice ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': dados(p) }).replace(/</g, '\\u003c')}</script>`}
</head>
<body class="tema-${p.temaTopo} pg-${p.id}">
${cabecalho(ctx)}
<main id="conteudo" tabindex="-1">${p.corpo(r)}
</main>
${rodape(ctx)}
</body>
</html>
`.replace(/\n{2,}/g, '\n');
};

const paginas = [inicio, estruturacao, recrutamento, treinamento, liderancas, termos, privacidade, naoEncontrada];
paginas.forEach((p) => gravar(p.arquivo, montar(p)));

gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.filter((p) => !p.semIndice).map((p) => `  <url><loc>${url(p)}</loc><lastmod>${site.atualizadoEm}</lastmod></url>`).join('\n')}
</urlset>
`);
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`;
gravar('robots.txt', robots);
gravar('robots-raiz-github-pages.txt', robots);
