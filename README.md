# Pedro Candeias · GitHub Pages

Página de projetos publicada em <https://pedrocandeias.github.io>, a partir da raiz da branch `main`.

- `index.html` (português) e `en.html` (inglês): conteúdo, sem passo de compilação. Qualquer alteração tem de ser feita nas duas. Para juntar um projeto à lista, copiar um `<li>` do grupo certo.
- Imagens dos destaques: cada `<img>` leva a sua proporção em `--ar` (largura / altura). A altura máxima está em `--h`, em `assets/site.css`.
- Menu: cada projeto em destaque tem um `id`, e a lista em `<nav id="menu">` aponta para ele. Ao juntar ou retirar um destaque, atualizar também o menu: cada linha tem a sua posição em `--i` (a começar em 0) e o total está em `--n`. O comportamento está em `assets/menu.js`.
- Remates da abertura: lista `r` no `<script>` do cabeçalho, pela mesma ordem nas duas línguas. Sai um ao acaso em cada visita, sem repetir o anterior.
- `assets/site.css`: estilos. As cores estão em `:root`.
- `assets/`: tipo de letra (Host Grotesk, licença OFL) e imagens. As imagens são a preto e branco, exceto o que já era azul no original, que passa para `#0038ff`.

A lista é uma seleção dos repositórios públicos próprios, sem forks. A dissertação continua em <https://pedrocandeias.github.io/IPCA-MDDP-2026-PEC/>.
