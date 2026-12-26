# Damy Consultoria de RH

Site institucional estático: HTML, CSS e JavaScript, sem framework e sem dependências em produção.

- Produção: https://devgutz.github.io/DamyConsultoriaRh/ (GitHub Pages, a partir da `main`)
- Páginas: início, quatro serviços, Termos de Uso, Política de Privacidade e 404

## Como editar

Os arquivos `.html`, `assets/css/site.css`, `assets/js/site.js`, `sitemap.xml` e `robots.txt` são **gerados**. Edite em `src/` e gere de novo:

```bash
node tools/build.mjs      # requer Node 20 ou superior
```

Depois envie ao GitHub tanto o `src/` quanto os arquivos gerados. O GitHub Pages publica direto da raiz, sem etapa de build.

| Quero mudar | Onde |
| --- | --- |
| Número do WhatsApp, mensagens, endereço do site, crédito | `src/site.config.mjs` |
| Textos de uma página | `src/paginas/` |
| Termos e Política de Privacidade | `src/legal/` (atualize também a data em `site.config.mjs` e em `src/paginas/legais.mjs`) |
| Cores, fontes, espaçamentos | `src/css/10-tokens.css` |
| Animações | `src/css/70-animacoes.css` e `src/js/movimento.js` |
| Cabeçalho, rodapé, botões, FAQ | `src/componentes.mjs` e `src/css/30-componentes.css` |
| Ilustrações e ícones | `src/arte.mjs` |
| Fotografias | `assets/img/fotos/` (origem em `CREDITOS.md`) |
| Imagens de compartilhamento | `node tools/og.mjs` (requer Playwright) |

`damy-rh-symbol.png` é o símbolo original e não deve ser alterado. As versões em `assets/img/` são recortes otimizados dele, com a mesma proporção.

## Ver no computador

Abra `index.html` no navegador ou rode `python3 -m http.server` na pasta. A página 404 usa caminhos absolutos do endereço de produção e só aparece corretamente publicada.

## Hospedagem

- **GitHub Pages**: funciona no subdiretório `/DamyConsultoriaRh/`. As URLs antigas foram mantidas. O Pages não aceita cabeçalhos HTTP próprios, então a Content Security Policy vai em uma metatag em cada página.
- **Cloudflare Pages ou Netlify**: o arquivo `_headers` já traz os cabeçalhos de segurança e cache. O Cloudflare Pages remove o `.html` das URLs com redirecionamento; se migrar, revise as URLs canônicas.
- **Trocar de domínio**: altere `url` em `src/site.config.mjs` e gere o site. Canonical, Open Graph, sitemap, robots, dados estruturados e 404 acompanham.
- **robots.txt**: em um subdiretório do `github.io` ele não é lido pelos buscadores, que consultam só a raiz do host. `robots-raiz-github-pages.txt` é o modelo para o repositório `devgutz.github.io`, se existir. Enquanto isso, envie o sitemap pelo Google Search Console.

## Privacidade e segurança

Sem formulário, cookies, analytics, armazenamento local ou requisições a terceiros. As fontes ficam no próprio site. O seletor de assunto só monta o texto que abre no WhatsApp. Antes de adicionar qualquer ferramenta de medição, revise a Política de Privacidade e a CSP em `tools/build.mjs`.

## A confirmar com a Damaris

- Nome empresarial ou CNPJ e identificação da responsável nos documentos legais.
- Canal para pedidos de titulares de dados e prazo de conservação das conversas. Os textos legais precisam de validação jurídica.
- Formato de atendimento e região, hoje descritos como "a combinar".
- Fotos reais da Damaris e do trabalho, para substituir as de banco de imagens.
- Alcance real de cada serviço e respostas das perguntas frequentes.

Fontes: Playfair Display e Manrope, licença SIL Open Font (textos em `assets/fonts/`).
