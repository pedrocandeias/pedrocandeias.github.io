# CLAUDE.md

Página de projetos de Pedro Candeias: <https://pedrocandeias.github.io>. HTML, CSS e um pouco de JavaScript, sem dependências nem compilação. O GitHub Pages publica a raiz da branch `main`: **um push para `main` fica logo no ar**, incluindo este ficheiro.

A estrutura dos ficheiros está no `README.md`.

## Regras

- **Duas línguas:** `index.html` (pt-PT) e `en.html` (en-GB) mudam sempre em conjunto. O inglês é adaptado, não traduzido à letra.
- **Publicar:** mostrar primeiro o resultado e só fazer commit e push com autorização. Mensagens de commit em português.
- **Só projetos públicos:** confirmar que o repositório é público e que os links respondem antes de os juntar.
- **`CHANGELOG.md`:** acrescentar uma linha por alteração, na secção da data.
- **Factos:** as descrições partem do README ou da página de cada projeto. Não inventar resultados nem funcionalidades.

## Textos

- Português europeu com o Acordo Ortográfico: "projeto", "projetor", "ecrã".
- Primeira pessoa, frases curtas, tom direto com algum humor.
- O título de cada destaque é o nome do projeto. A graça fica na frase por baixo, dentro do mesmo `<hgroup>`.
- "Nozzle" não se traduz.
- "G-⁠code" e "fazê-⁠la" têm um carácter invisível (U+2060) depois do hífen, para não se partirem no fim da linha. Uma pesquisa pelo texto simples não os encontra.

## Design

- Preto, branco e um só azul, `#0038ff` (`--blue`). Letras grandes, muito espaço em branco, sem caixas nem sombras.
- Títulos em Google Sans Flex arredondada (`--title`), texto em Host Grotesk. Na abertura, as duas linhas do nome tocam-se: se mudar a letra, acertar o `line-height`.
- Imagens em tons de cinzento, com o azul como único destaque. Os renders têm fundo branco e uma parte em azul.
- Imagens em WebP, com cerca de 1200 px de largura, `width` e `height` reais e `alt` nas duas línguas.
- As imagens dos destaques alternam de lado sozinhas (`:nth-of-type`). A largura é dada por `--img` e `--txt`, em 12 colunas. O texto começa no topo, a seguir ao título e à frase.
- Até 760 px de largura há uma só coluna: título e frase, imagem, texto.

## Juntar um projeto em destaque

1. Copiar um `<article class="feature …" id="…">` nas duas páginas e mudar a classe, o `id`, os textos e os links.
2. Juntar a linha ao `<nav id="menu">` pela mesma ordem, renumerar `--i` e atualizar `--n`.
3. Pôr a imagem em `assets/`. Se for quadrada ou ao alto, dar-lhe menos colunas em `site.css`.

Os projetos com menos destaque vão para a lista "E ainda...", num `<li>` do grupo certo.

## Verificar antes de publicar

- Abrir com `python3 -m http.server`. Em `file://`, o link PT do seletor de língua mostra a pasta em vez da página.
- Ver as duas línguas a 320, 390, 820, 1280 e 1440 px, sem scroll horizontal nem texto cortado.
- Menu: abre com rato, toque e teclado, cada linha vai dar ao sítio certo e Esc fecha.
- Se mudar o texto da abertura, refazer `assets/partilha.png` e `assets/partilha-en.png` (1200 × 630), cada uma na sua língua.
- Depois do push, o Pages pode demorar cerca de um minuto. Confirmar no site publicado.
