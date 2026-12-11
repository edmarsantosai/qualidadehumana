# HUMANA — qualidadehumana.com

Site institucional B2B de bem-estar corporativo. HTML/CSS/JS puro, sem framework.
Hospedagem: cPanel HostGator (Apache, .htaccess). Deploy por upload (File Manager/FTP).

## Stack e comandos
- Sem build obrigatório para rodar: é site estático. Para pré-visualizar: `python3 -m http.server 8080` na raiz.
- CSS: `assets/css/tokens.css` (carrega 1º) + `assets/css/base.css`. Zero valor cravado fora dos tokens.
- JS: `assets/js/humana.js` (≤15 KB, defer, sem dependências, IntersectionObserver — sem listener de scroll).
- Fontes self-hosted em `assets/fonts/` (Poppins 500/700, Carlito 400/700, woff2 subset latin).

## Regras inegociáveis
1. **Posicionamento NACIONAL.** Nunca cidade, endereço ou CNPJ — em nenhum texto, schema, meta ou comentário.
2. **Contato:** WhatsApp/telefone 0800 605 5544 (`wa.me/5508006055544`), e-mail humana@qualidadehumana.com.
3. **CTA:** retangular, raio 8px (`--r-sm`), nunca pílula. Primário = fundo laranja #F26A10 + texto navy. Texto branco só sobre #C94F00.
4. **Trava anti-IA (visual e código).** Ver seção abaixo.
5. **Mídia:** hero = motion/abstrato de marca em SVG/CSS (sem foto de IA realista). Galeria/prova social = só foto real. Nunca gerar rosto real.
6. **8 serviços**, nesta ordem: SIPAT, Ginástica Laboral, Quick Massage, Team Building, Ergonomia, Teatro Empresarial, Avaliação Física Ocupacional, Palestras (→ palestras360.com.br). Palestras 360 faz parte do grupo HUMANA e vice-versa.
7. Copy vem do PDF "Textos e SEO para o desenvolvedor" (Jackson Baia). Nada inventado. Falta → `<!-- PENDENTE -->` + item em `PENDENCIAS.md`.

## Números oficiais (padronizados)
20 anos · +1.000 palestras · ~2.000 clientes · atendimento em todo o Brasil.

## Anti-IA no código (checar no QA)
- Sem `<meta name="generator">`, sem comentário de ferramenta, sem "gerado por".
- HTML semântico (header/nav/main/section/article/footer), headings em ordem, listas reais.
- BEM leve e consistente (`.card`, `.card__media`, `.card--sipat`). Sem utilitário aleatório + inline.
- CSS em camadas (tokens → base → layout → componentes). Comentários em PT, só onde não é óbvio.
- Sem lixo: nada de TODO esquecido no ar, wrapper vazio, `!important` espalhado, classe morta.
- Valores com intenção, não só múltiplos redondos. Commits pequenos em PT, sem atribuição a IA.

## Metas
Lighthouse 100/100/100/100 mobile em Home e SIPAT. LCP <2s, CLS 0, INP <200ms.
JSON-LD espelha o conteúdo visível. `curl` de cada página mostra o conteúdo (sem depender de JS).
