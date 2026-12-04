# Slides — Criptografia pós-quântica: impactos do seu uso comum

Apresentação do TCC em [reveal.js](https://revealjs.com), com todo o conteúdo em Markdown.

## Estrutura

```
slides/
├── index.html              # carrega o reveal.js e o slides.md
├── slides.md               # fonte única do conteúdo
├── css/theme.css           # identidade visual (navy + creme + laranja)
├── assets/img/             # dashboards extraídos do PDF
├── scripts/serve.mjs       # servidor estático local, sem dependências extras
└── package.json
```

## Rodar

```bash
cd slides
npm install          # uma vez
npm start            # http://localhost:8000
```

`npm start` serve a pasta `slides/`. A apresentação também abre direto em
`http://localhost:8000/`. Não abra o `index.html` por `file://`: o reveal.js
carrega o Markdown via `fetch` e o navegador bloqueia a leitura.

Atalhos: `←/→` navega, `F` tela cheia, `S` visão do apresentador, `O` visão
geral, `Esc` sai da visão geral.

O servidor observa `slides.md`, `index.html` e `css/theme.css` e **recarrega o
navegador sozinho a cada salvamento** (SSE em `/__reload`, mantendo o slide atual
pelo hash). Não é preciso apertar F5.

## Editar

Todo o conteúdo está em `slides.md`, em Markdown puro (sem HTML, classes ou
notas). Cada slide é separado por uma linha `---` **com uma linha em branco
antes e outra depois** — sem a linha em branco seguinte, o `---` vira uma régua
horizontal e os slides se fundem. Títulos usam `##`/`###`, listas usam `-` e os
dados tabulares usam tabelas Markdown.

## Edição em tempo real

Para editar `slides.md` simultaneamente com outra pessoa, o caminho que preserva
o repositório como fonte única é o **VS Code Live Share**:

1. **Anfitrião:** rode `npm start` e inicie a sessão com
   `Live Share: Start Collaboration Session`.
2. **Convidado:** abra o link recebido e aceite a extensão Live Share. O
   `slides.md` aparece no workspace compartilhado; cada um edita com seu próprio
   cursor e as alterações são gravadas na máquina do anfitrião.
3. **Ver a apresentação:** no painel **Shared Servers** do Live Share,
   compartilhe a porta `8000` — o convidado abre o endereço encaminhado no
   navegador. Na mesma rede local, também funciona `http://<ip-do-anfitrião>:8000`.

Com a recarga automática, cada save aparece em todas as abas abertas. O
`node_modules` fica só na máquina do anfitrião; o convidado não precisa rodar
nada. Requer VS Code e uma conta Microsoft ou GitHub.

Alternativas sem VS Code: **HackMD** (Slide Mode usa reveal.js, mas o conteúdo
sai do repositório) ou **HedgeDoc** self-hosted em Docker.

## Exportar PDF

Com o servidor rodando, abra `http://localhost:8000/?print-pdf` no Chrome e use
**Imprimir → Salvar como PDF** (paisagem, margens nenhuma, gráficos de fundo
ativados). Também é possível gerar por linha de comando:

```bash
google-chrome --headless --no-pdf-header-footer \
  --print-to-pdf=slides.pdf "http://localhost:8000/?print-pdf"
```

## Créditos

Conteúdo: Pedro Henrique Resende Menezes e Thiago Caetano Dantas (orientação de
Sinaide Bezerra Nunes). Identidade visual baseada no PDF original da apresentação.
