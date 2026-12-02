# Ficha de Herói

Ficha de personagem em página única (Kira Hernandes), inspirada nos RPGs de investigação paranormal. Feita por fã, sem vínculo oficial com Ordem Paranormal. O personagem é original.

Publicado em https://fichheroi.netlify.app. Protótipo no [Figma](https://www.figma.com/make/nICBFvoguZRnjTFCotVjsB/Site-inspirado-em-RPG?p=f&t=VXMrcL9yRn29xgfv-0&fullscreen=1).

## Arquivos

```
ficha-heroi/
├── index.html    # estrutura da página
├── style.css     # cores, layout, animações e modo claro
├── script.js     # menu, tema, história, condição, XP, inventário e formulário
├── README.md
└── imagens/
    ├── kira.png
    └── atributos.png
```

## O que tem na página

1. **Sobre o Herói:** avatar com selo confidencial, dados do personagem e história, que abre e fecha com animação.
2. **Atributos e Habilidades:** roda de atributos, condição (PV, SAN e PE com barras), XP com níveis e títulos, combate, perícias, habilidades e rituais.
3. **Inventário e Conquistas:** itens gerados por JavaScript, com busca por nome e filtro por raridade, e conquistas em cards.
4. **Contato com a Guilda:** formulário com validação e links para Discord e GitHub.

## Como funciona

- **Menu:** botão sanduíche em todas as telas. No celular, abre uma gaveta à esquerda sobre um fundo escurecido, que fecha ao tocar fora. No computador, abre uma faixa logo abaixo do topo e empurra o conteúdo.
- **Tema:** ícone de lua e sol que deslizam ao trocar. A escolha fica salva no navegador.
- **XP:** cada clique dá 25 XP. A cada 100 XP o personagem sobe de nível, até o nível 5 (Mestre do Arquivo). A cada nível, PV, SAN e PE aumentam até um limite próprio. Perícias treinadas sobem +1 por nível e as de combate (Luta e Pontaria) sobem +2 e as sem treino sobem +1 a cada dois níveis.
- **Formulário:** valida nome, e-mail e mensagem e mostra todos os erros de uma vez. Não envia nada, porque o site não tem servidor.

## Como foi feito

- HTML com tags semânticas (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`).
- CSS externo, com cores em variáveis no `:root`. Fontes: Special Elite e Barlow (Google Fonts). Ícones: Font Awesome.
- Layout em Flexbox e Grid. Inventário com 1 coluna no celular, 2 a partir de 600px e 3 a partir de 992px.
- JavaScript puro, sem dependências.

## Decisões de UI/UX

- **Visual de dossiê:** fundo quase preto, vermelho sangue e fonte de máquina de escrever. O vermelho fica só em títulos, bordas, barras e botões.
- **Botões com canto cortado:** lembram fichas de arquivo, em vez de retângulos comuns.
- **Contraste:** o texto claro sobre fundo escuro passa de 4,5:1 (WCAG AA). Títulos vermelhos no card dão 5,9:1, e o branco no botão vermelho dá 7:1.
- **Toque:** links, botões e campos têm pelo menos 44px de altura.
- **Foco pelo teclado:** contorno amarelo em todos os elementos interativos.
- **Sem depender só da cor:** a raridade aparece escrita, e as perícias treinadas mostram o bônus.
- **Movimento:** as animações são curtas e respeitam a opção de reduzir movimento do sistema.

### Princípios de interação

- **Estado visível:** o botão do menu vira ✕ quando está aberto, e o filtro ativo fica marcado com `aria-pressed`.
- **Feedback imediato:** cada clique de XP mostra o ganho e uma mensagem, e o formulário responde na hora com erro ou sucesso.
- **Prevenção de erros:** o formulário valida nome, e-mail e mensagem antes do envio e mostra todos os erros de uma vez.
- **Controle do usuário:** o menu, a história e o filtro podem ser fechados ou desfeitos sem recarregar a página.
- **Consistência:** os estados novos (ativo, aberto, subiu de nível) usam as mesmas cores e transições da Parte 1.
