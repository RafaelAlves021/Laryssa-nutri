# Laryssa Carriço • Nutrição para cada fase da vida

Prévia comercial independente com página inicial, sete páginas de serviços e produto, política de privacidade e página 404. O projeto usa HTML5, CSS, JavaScript Vanilla, Bootstrap Grid 5.3.8, GSAP e ScrollTrigger 3.13.0, Lucide 0.468.0 e Google Fonts. As bibliotecas e as fontes são servidas localmente. O mapa carrega sob demanda e o carrossel usa JavaScript nativo.

## Executar localmente

Na pasta `Laryssa nutri`, execute `python -m http.server 8765 --bind 127.0.0.1` e abra [a prévia local](http://127.0.0.1:8765/). A versão estática dispensa compilação e backend.

## Atualizar dados e conteúdo

- Altere telefone, WhatsApp, endereço, redes, avaliações, mapa, mensagens, e-book, serviços e seções opcionais em `assets/js/config.js`. O campo `crn` aceita somente o registro confirmado. Use `whatsappAtivo: false` para encaminhar os botões ao telefone. Os links ao Instagram continuam na página.
- Mantenha o HTML estático, os metadados e o JSON-LD de `index.html` sincronizados quando alterar dados públicos. A configuração alimenta os painéis dinâmicos, o formulário e os pontos da interface marcados com atributos `data-*`. As páginas HTML mantêm conteúdo próprio para leitura sem JavaScript e indexação.
- O preço, o conteúdo detalhado e o link de compra do e-book dependem de confirmação. Preencha `ebook.compra` com a URL oficial para exibir o botão de aquisição.
- Os depoimentos fornecidos no briefing estão na prévia comercial. Desative `secoes.depoimentos` até obter autorização de reutilização. A nota e o volume de avaliações são os valores informados no briefing e devem ser reconferidos no perfil do Google.
- A revista digital contém textos originais de demonstração para aprovação da profissional. O mosaico do Instagram é gráfico e leva ao perfil oficial. Para inserir publicações, use apenas conteúdo real disponibilizado ou autorizado.

## Alterar a identidade e as imagens

Edite a paleta e as famílias tipográficas no bloco `:root` de `assets/css/style.css`. Os arquivos `brand.svg` e `favicon.svg` são assinaturas visuais provisórias.

As imagens em `assets/images` usam WebP, com variantes AVIF no destaque. Ao receber fotografias originais e autorizadas:

1. Coloque o retrato em `laryssa-hero.webp` e gere uma versão leve para telas pequenas. Atualize o preload, as fontes do `picture`, o `src`, o `srcset`, as dimensões e o texto alternativo no início de `index.html`.
2. Substitua o monograma de `#sobre` por `laryssa-sobre.webp`. Se houver mídia adicional, mantenha nomes como `laryssa-profissional.webp`, `laryssa-atendimento.webp` e `consultorio.webp`. Adicione dimensões reais e carregamento tardio quando a imagem estiver fora da primeira dobra.
3. Substitua as imagens complementares pelo arquivo correspondente ou altere os caminhos no HTML e em `config.js`. Atualize as imagens de compartilhamento após definir a URL pública. Substitua o mockup provisório do e-book pela capa original assim que estiver autorizada.

### Imagens editoriais da prévia

Geradas com o ImageGen integrado. As cenas são ilustrativas e não representam a profissional, pacientes ou instalações.

| Arquivo | Descrição do prompt |
| --- | --- |
| Variantes `editorial-hero` em WebP e AVIF | Fotografia vertical de figos, pera e folhas em cerâmica verde sobre linho, com luz lateral e tons de oliva e pêssego. |
| `nutricao-materna.webp` | Fotografia editorial de mãos apoiando a barriga, com roupa de linho pêssego e luz de janela. |
| `nutricao-infantil.webp` | Fotografia editorial de mãos de uma criança e de um adulto preparando frutas juntos, com cerâmica verde e luz natural. |
| `alimentacao-familiar.webp` | Fotografia editorial de uma mesa familiar com cerâmica, legumes, laranjas e uma mão passando um prato. |

<details>
<summary>Prompts de geração</summary>

- **Destaque.** Photorealistic editorial still life for a premium Brazilian family nutrition website, portrait 4:5 composition, daylight photography. A muted sage-green Portuguese ceramic bowl full of dark figs, one halved fig showing rosy interior, a few deep green loose fig leaves and a cut pear, on a cream linen cloth and beige plaster tabletop. Side sunlight from upper left, soft strong shadows, olive plant softly blurred behind on right. Subject centered and extends lower half, quiet botanical depth in upper half. Contemporary upscale magazine food still life, warm olive green and dusty peach color grading, rich natural textures. No people, no words, no letters, no marks, no frames.
- **Maternidade.** Natural editorial photograph, close-up side view of expecting mother, only hands and torso, both hands gently supporting pregnant belly, soft textured pale peach linen dress, warm window light indoors, cream walls and minimal muted shadows, sophisticated Brazilian wellness magazine, no text, horizontal 4:3 crop.
- **Infância.** Natural editorial lifestyle photograph for Brazilian family nutrition. Close up of child and parent's hands preparing fruit together at a well-worn wooden kitchen table, pieces of pear and strawberries in a sage ceramic dish, neutral linen clothes, warmth and gentle window light. Emphasis on hands and everyday food, no recognizable faces, no text, horizontal 4:3.
- **Família.** Sophisticated realistic lifestyle editorial photography for Brazilian family nutrition: the everyday family table just set with simple roast vegetables, oranges, rustic ceramics, folded linen napkins, olive branches and cutlery, a hand passing a dish at the edge of the frame. Natural angled window light, warm cream and sage tones, no text and no recognizable people. Horizontal 4:3.

</details>

## Publicar no GitHub Pages

1. Crie ou escolha um repositório e copie os arquivos do projeto para a raiz da branch de publicação. Inclua `assets/` e `.nojekyll`. Em **Settings → Pages**, selecione a branch e a pasta **/ (root)**.
2. Ao receber a URL pública, substitua `https://example.invalid/` no `sitemap.xml` pela URL completa com barra final. Em um site de projeto, mantenha o prefixo do repositório. Ajuste a diretiva `Sitemap` em `robots.txt` quando o arquivo for servido na raiz de um domínio. Em URLs com subdiretório, o protocolo robots usa o arquivo da raiz do host. Envie o sitemap diretamente no Search Console, se disponível.
3. Insira URLs canônicas absolutas por página e use URLs absolutas nos campos de compartilhamento `og:url`, `og:image` e `twitter:image`. Para um 404 em caminhos aninhados, defina um `<base href="…">` em `404.html` com a raiz pública do projeto e barra final.
4. Para domínio próprio, informe-o em **Settings → Pages → Custom domain** e siga as instruções do GitHub para os registros no provedor atual. Após validar a entrega e o HTTPS, atualize canônicas, sitemap, links do Google e Instagram de acordo com a migração aprovada.

### Referências e migração

O Wix apresenta navegação por públicos — reeducação alimentar, crianças e bebês, e gestantes — além de Sobre, Serviços e Contato. A estrutura nova mantém essas intenções de navegação nas páginas `emagrecimento.html`, `nutricao-infantil.html` e `materno-infantil.html`, e nas âncoras `#sobre`, `#servicos` e `#contato`. Valide e exporte as URLs antigas antes de planejar redirecionamentos.

O Wix combina rosa intenso, branco e texto escuro, com títulos serifados e texto em Raleway. A página Sobre traz a marca Mais Nutre, um arquivo de logotipo e um retrato. A página Serviços combina imagens de alimentos e atendimento. A linguagem direta, centrada em cuidado infantil e rotina familiar, orientou a nova apresentação. A proposta preserva os tons rosados em uma paleta provisória mais suave, acrescenta atalhos de contato por assunto e organiza a descoberta de serviços por fase da vida. O perfil do Instagram não abriu na consulta pública.

O Wix lista unidades em Del Castilho e Tijuca, enquanto o briefing posiciona a profissional na Barra da Tijuca. O WhatsApp publicado no Wix aponta para o mesmo número do briefing. Confirme o recebimento e o endereço atual antes da publicação.

- [Wix atual](https://nutrilaryssacarrico.wixsite.com/nutrilaryssacarrico)
- [Sobre a nutricionista](https://nutrilaryssacarrico.wixsite.com/nutrilaryssacarrico/sobre-nos)
- [Serviços do Wix](https://nutrilaryssacarrico.wixsite.com/nutrilaryssacarrico/servi%C3%A7os)
- [Contato no Wix](https://nutrilaryssacarrico.wixsite.com/nutrilaryssacarrico/contato)
- [Instagram informado](https://instagram.com/nutrilaryssacarrico/)

O trabalho foi feito como prévia local. O Wix, o DNS e as contas da profissional permanecem intactos.

## Verificação da prévia

Os testes locais cobriram as dez páginas e seus links internos, navegação em seis larguras entre 320 e 2.560 px, teclado, seletor de serviços, árvore, planejador, mitos, carrossel, modal, FAQ, mapa sob demanda e as mensagens do formulário. O redirecionamento do formulário foi interceptado no navegador para verificar os campos sem enviar mensagens. A hospedagem em subpasta foi simulada localmente.

Na versão com compressão HTTP, o Lighthouse móvel registrou 97 em desempenho e 100 em acessibilidade, boas práticas e SEO. LCP de 2,4 s e CLS de 0,002 foram medidos em laboratório, na página inicial. INP de campo e resultados no GitHub Pages devem ser verificados após publicação.

## Confirmar antes da publicação definitiva

- CRN, formação acadêmica e identidade visual oficial.
- Liberação das fotografias originais, do retrato e de eventuais imagens do consultório e do Instagram.
- Recebimento no WhatsApp, endereço completo, CEP, unidade e horários atualizados.
- Detalhes dos serviços, escopo materno-infantil, etapas do acompanhamento e temas das palestras.
- Capa, conteúdo, preço, disponibilidade e link de aquisição do e-book.
- Número e nota das avaliações e autorização para reproduzir cada depoimento.
- Aprovação do texto em primeira pessoa, conteúdos educativos, política de privacidade e adequação às normas de publicidade nutricional.
- URL pública para configurar canônicas, sitemap e imagens de compartilhamento.

### Referências técnicas

- [Publicação com GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Domínio personalizado](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [Bootstrap](https://getbootstrap.com/) · [GSAP](https://gsap.com/) · [Lucide](https://lucide.dev/)

