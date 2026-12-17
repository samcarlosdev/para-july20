# July 20 — V2 revisada e homologação técnica

Pacote preparado para publicação na **raiz** do repositório `samcarlosdev/para-july20`.

## Estrutura

- `index.html` — experiência principal e carta.
- `style.css` — identidade visual e responsividade.
- `app.js` — galeria, coelhinho, desafio de xadrez, memórias, 20 motivos, diálogos, vela e música.
- `assets/images/` — 19 imagens da versão anterior + 21 fotografias adicionais do ZIP enviado em 17/12.
- `assets/audio/domingas.mp3` — trilha escolhida para a experiência.

## Publicação

1. Abra `samcarlosdev/para-july20`, branch `master`.
2. Extraia este ZIP.
3. Envie o conteúdo extraído diretamente para a raiz do repositório, substituindo os arquivos correspondentes.
4. Inclua as pastas `assets/images/` e `assets/audio/` completas.
5. Faça o commit e aguarde a atualização do GitHub Pages.

Não crie uma pasta extra `v2/`. O endereço público permanece:
https://samcarlosdev.github.io/para-july20/

## Revisão desta edição

- Corrigidos os caminhos das imagens para a estrutura publicada na raiz.
- Galeria ampliada de 19 para 40 fotografias: 19 imagens anteriores + 21 fotos novas.
- Contador, miniaturas, navegação e textos alternativos atualizados para 40 imagens.
- Corrigida a visibilidade dos 20 cartões criados dinamicamente.
- Ajustado o texto de erro da música para não afirmar que o arquivo está ausente quando a reprodução é bloqueada pelo navegador.
- Protegido o cálculo da barra de progresso quando não há rolagem.
- Revisados os textos de abertura, capítulos, memórias e 20 motivos para ficarem mais próximos do tom informal e carinhoso do Sam.
- A carta original de 25/11/2026 foi preservada sem reescrita.
- A memória do Dr. Stein foi mantida com um tom mais sério e possessivo, expressando o ciúme do Sam sem transformar o trecho em brincadeira.

## Validação executada

- Sintaxe JavaScript verificada com `node --check`.
- As 40 imagens referenciadas pela galeria foram conferidas e decodificadas.
- Arquivo MP3 presente e assinatura ID3 reconhecida.
- Caminhos antigos `../assets/images/` eliminados.
- Correção dos 20 cartões dinâmicos confirmada por inspeção do código.

O teste de navegador automatizado foi tentado, mas o ambiente de execução bloqueou a navegação local (`ERR_BLOCKED_BY_ADMINISTRATOR`). Portanto, ainda é necessário conferir a experiência visual e as interações no navegador depois da publicação no GitHub Pages.


Atualização de 17/12/2026: galeria ampliada para 40 fotos. Foram adicionadas 21 imagens individuais do arquivo enviado; um print de rede social foi excluído por não ser uma foto original.


## Auditoria complementar de 17/12/2026

- Corrigida uma vírgula ausente entre duas entradas consecutivas do array da galeria, que causava erro em tempo de execução ao inicializar as miniaturas.
- Conferida a correspondência entre as 40 entradas da galeria e os 40 arquivos WebP.

- O motivo sobre criatividade foi atualizado para mencionar as maquiagens, as histórias compartilhadas e os personagens criados pelo casal.
