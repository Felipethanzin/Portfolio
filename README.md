# FM / ARC — Cinematic Edition V2

Abra `index.html` no navegador ou execute `ABRIR.bat` (Windows). Não requer instalação de dependências ou conexão para a interface local.

A abertura usa um recorte da referência visual fornecida pelo usuário. O modo «Explorar armadura 3D» abre um modelo procedural WebGL separado, com superfícies suavizadas, materiais metálicos, rotação, zoom e vista explodida. O modelo não é o mesmo da imagem cinematográfica. O visualizador precisa de WebGL; em navegadores sem aceleração gráfica, mostra uma imagem estática e desabilita os controles 3D.

A seção Conexão substitui o formulário. E-mail, WhatsApp e currículo foram preenchidos com os dados do PDF anexado. Instagram, LinkedIn e GitHub não foram informados e permanecem sem endereço até serem preenchidos em `config.js`. Confirme que deseja publicar os dados de contato e as imagens antes de disponibilizar o site publicamente. O currículo PDF está em `assets/curriculo.pdf`. As seções de formação e certificações foram preenchidas a partir dele. Os cartões de laboratório e robótica são conceitos editáveis, não projetos publicados.

O terminal e o assistente funcionam localmente. Não existe backend, envio de formulário ou API de IA. As animações podem ser desativadas no cabeçalho. Para publicar, hospede a pasta inteira em um serviço de páginas estáticas.

Validação: sintaxe JavaScript verificada; a página foi renderizada em teste com conteúdo incorporado. A política do navegador do ambiente impediu a abertura direta do arquivo e a disponibilidade de WebGL, portanto o teste completo do 3D e das interações não foi concluído.
