// Gera as imagens de compartilhamento (1200 x 630) em assets/img/.
// Requer Playwright com Chromium instalado. Rode só quando um título ou ilustração mudar.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { arteHero, arteEstruturacao, arteRecrutamento, arteTreinamento, arteLiderancas } from '../src/arte.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const b64 = (p) => readFileSync(new URL(`../${p}`, import.meta.url)).toString('base64');
const cartoes = {
  inicio: ['Pessoas bem desenvolvidas transformam empresas.', arteHero(`data:image/webp;base64,${b64('assets/img/fotos/inicio-700.webp')}`), '#20352d', '#f5f0e6'],
  estruturacao: ['Estruturação de RH', arteEstruturacao(false), '#ebe2d1', '#20352d'],
  recrutamento: ['Recrutamento e seleção', arteRecrutamento(4), '#20352d', '#f5f0e6'],
  treinamento: ['Treinamento e desenvolvimento', arteTreinamento(), '#ebe2d1', '#20352d'],
  liderancas: ['Desenvolvimento de lideranças', arteLiderancas(), '#98503a', '#fffdf8'],
};
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
for (const [id, [titulo, arte, fundo, cor]] of Object.entries(cartoes)) {
  await pagina.setContent(`<style>
@font-face{font-family:P;src:url(data:font/woff2;base64,${b64('assets/fonts/playfair-display.woff2')});font-weight:400 900}
@font-face{font-family:M;src:url(data:font/woff2;base64,${b64('assets/fonts/manrope.woff2')});font-weight:200 800}
body{margin:0;width:1200px;height:630px;display:grid;grid-template-columns:1fr 520px;gap:30px;align-items:center;padding:0 60px;box-sizing:border-box;background:${fundo};color:${cor};font-family:M}
h1{font:500 62px/1.08 P;margin:0 0 44px;letter-spacing:-.015em}svg{width:100%;max-height:540px}
div.m{display:flex;align-items:center;gap:16px;font-weight:700;font-size:22px}i{width:72px;height:72px;border-radius:50%;background:#20352d;display:grid;place-items:center;box-shadow:0 0 0 1px #ffffff55}img{width:76%}
</style><div><h1>${titulo}</h1><div class="m"><i><img src="data:image/webp;base64,${b64('assets/img/damy-simbolo-p.webp')}"></i>Damy Consultoria de RH</div></div>${arte}`);
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: new URL(`../assets/img/og-${id}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 84 });
}
await navegador.close();
