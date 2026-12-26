# criarescala.com.br

Site publicado do Criar Escala: o sistema (`index.html`, arquivo único) e o blog em `/blog/`.

**Este repositório é a única fonte do Criar Escala.** Edite o `index.html` aqui. A pasta iCloud `Mavin/Criar Escala` (`app.src.html`, `build.py`, `deploy/`) está desatualizada e não deve ser usada para gerar nem publicar o site.

## Blog
- Posts em `blog/<slug>.html`, mas a URL pública é **sem `.html`** (`https://criarescala.com.br/blog/<slug>`): o Cloudflare Pages redireciona `.html` para a versão sem extensão. Canonical, og:url, JSON-LD, links internos, feed e sitemap usam sempre a URL sem `.html`. Lista em `blog/index.html`, feed em `blog/feed.xml`, URLs no `sitemap.xml` da raiz.
- Título (`<title>`) com no máximo 65 caracteres, para não ser cortado no Google.
- Ritmo: 2 a 3 posts por semana, só sobre escala de trabalho, jornada (EC 141/2026) e gestão de turnos.
- Rascunhos ficam em `drafts/`. A pasta é publicada, mas com cabeçalho `noindex` (ver `_headers`), e só entra no blog quando o arquivo é movido para `blog/`.

## O que o gerador faz (para não prometer o que não existe)
- Monta: 5x2 com 42h ou 40h, 12x36 (só dia ou dia e noite) e, por pessoa, meio período (6h ou 4h). A opção de 44h é da regra antiga.
- Não monta 6x2, 4x3, 5x1, 2x2, 4x2 nem 24x48. Não calcula hora noturna reduzida, banco de horas, convenção coletiva nem média do mês na 12x36.
- Não escrever que ele mostra "a escala atual e a da nova regra lado a lado": a versão atual não faz isso.
- Páginas de ferramenta: `/escala-5x2/`, `/escala-12x36/`, `/calculadora-hora-extra/`, `/calculadora-dsr/`, `/calculadora-adicional-noturno/` (contas em `assets/calc.js`). `/calculadora` (custo do funcionário) fica no Worker `criarescala-isca`.

## Publicação
Cloudflare Pages, projeto `criarescala`, por upload direto (`wrangler pages deploy`). O push no GitHub **não** publica.
