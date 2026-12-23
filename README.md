# Remadoras — landing page

Protótipo de uma landing page em página única, em português do Brasil, para apresentar uma entidade de remadoras. A experiência principal é uma narrativa em rolagem: a foto de fundo troca e o texto do capítulo muda conforme a pessoa desce a página.

O site está preparado para o GitHub Pages em [https://valentimm.github.io/remadoras-lp/](https://valentimm.github.io/remadoras-lp/).

## Como rodar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

O `base` do Vite está em `/remadoras-lp/`, então os arquivos e as fotos resolvem certo no GitHub Pages.

## Como trocar textos, números e contatos

Todo o conteúdo editável fica em [`src/data/siteContent.ts`](src/data/siteContent.ts):

- nome da entidade, slogan e capítulos
- números de conquistas (`placeholder: true` marca valores provisórios)
- itens da galeria
- Instagram, WhatsApp, e-mail e local de treino

Depois de editar, salve o arquivo e recarregue a página. Não é preciso mexer nos componentes para atualizar o texto.

## Como trocar as fotos

Há dois caminhos:

1. **Arquivo local.** Coloque a imagem em `public/images/` e aponte o campo `image` ou `src` no `siteContent.ts` para `images/nome-do-arquivo.jpg`.
2. **URL externa.** Use o endereço completo da foto, por exemplo `https://...`. Nesse caso, ajuste `assetUrl` só se quiser misturar URL absoluta e caminho local — hoje ele prefixa o `base` do GitHub Pages em caminhos relativos.

As fotos atuais são de protótipo (Pexels e Unsplash), em alta resolução, só para mostrar o layout. Troque-as pelos registros da própria entidade antes de publicar a versão final.

Sugestão de enquadramento:

- capítulos: fotos horizontais, com espaço para o texto à direita no desktop e na parte de baixo no celular
- galeria: qualquer proporção funciona; o grid recorta com `object-fit: cover`
- contato: uma foto larga, de preferência com o horizonte baixo

## Publicação

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) faz o build e publica a pasta `dist/` no GitHub Pages a cada push na `main`, ou manualmente pelo `workflow_dispatch`.

No repositório, em **Settings → Pages**, a origem precisa estar em **GitHub Actions**.

## Acessibilidade

A página respeita `prefers-reduced-motion`: sem esse ajuste, as fotos fazem um leve zoom e deslocamento; com redução de movimento, a troca fica só no corte da imagem e do texto.
