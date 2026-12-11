export const projetos = [
  {
    id: 5,
    title: "Morar em Jampa",
    slug: "morar-em-jampa",
    tipo: "web",
    description: "Portal de imóveis de João Pessoa, com busca por bairro, painel para corretores com CRECI verificado e anúncios impulsionados por créditos.",
    longDescription: "Portal de imóveis para venda, aluguel e lançamentos em João Pessoa, construído com Next.js (App Router) e TypeScript sobre Supabase. Visitantes buscam por finalidade, tipo, bairro, número de quartos e faixa de preço, com páginas de bairro geradas para SEO, sitemap e dados estruturados. Cada imóvel tem página própria com fotos, características, contato direto com o corretor pelo WhatsApp e formulário de interesse. Corretores só publicam depois que a carteira do CRECI e a certidão de regularidade são conferidas por um analista, o que garante um acervo confiável. O modelo de negócio é baseado em créditos: o anunciante compra pacotes (com cupons de desconto) pagos via Asaas para dar visibilidade aos anúncios. O painel reúne moderação, denúncias, mensagens, propostas, alertas de busca, favoritos e o registro de negócios fechados. E-mails transacionais são enviados com Resend, o endereço é preenchido pelo CEP (BrasilAPI e ViaCEP) e as regras críticas têm testes com Vitest.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Asaas", "Vitest", "Vercel"],
    features: [
      "Busca por finalidade, tipo, bairro, quartos e faixa de preço, com páginas de bairro otimizadas para SEO",
      "Página do imóvel com contato direto pelo WhatsApp e formulário de interesse",
      "Verificação de CRECI e moderação de anúncios por analistas",
      "Créditos, pacotes e cupons com pagamento via Asaas",
      "Painel do corretor com mensagens, propostas e negócios fechados",
      "Alertas de busca e favoritos para quem procura imóvel",
      "E-mails transacionais com Resend e endereço automático pelo CEP"
    ],
    screenshots: [
      "/projetos/morar-em-jampa-1.png",
      "/projetos/morar-em-jampa-2.png",
      "/projetos/morar-em-jampa-3.png"
    ],
    imageSrc: "/projetos/morar-em-jampa-1.png"
    // TODO: adicionar demoUrl com o domínio de produção (repositório é privado, por isso sem githubUrl)
  },
  {
    id: 7,
    title: "Painel de Gestão de Processos",
    slug: "painel-processos",
    tipo: "web",
    description: "Sistema interno em Laravel que substituiu um banco Access na gestão de cerca de 23 mil processos administrativos, com bots e automações integrados.",
    longDescription: "Sistema web em produção desde junho de 2026 que substitui gradualmente o banco Microsoft Access usado pela equipe no acompanhamento de processos administrativos. O Access, com cerca de 23 mil processos e 173 campos na tabela principal, não suportava uso simultâneo, rastreabilidade nem relatórios. O painel reúne consulta da base com mapa e totais por estado, o fluxo completo de análise dos processos (com geração de parecer técnico, nota técnica, manifestação e requisitos legais em PDF), áreas de analista e de coordenação, indicadores, importação de planilhas e histórico de alterações. Ao longo do tempo, sistemas que rodavam soltos no servidor foram absorvidos pelo painel e passaram a ser monitorados e operados por uma tela própria, com indicador de situação de cada um. O código roda sobre três bancos diferentes (MySQL em produção, MariaDB em desenvolvimento e SQLite nos testes), tem versionamento semântico com changelog e integração contínua com testes e verificação de formatação.",
    technologies: ["Laravel", "PHP", "MySQL", "Python", "Node.js", "Tailwind CSS", "GitHub Actions"],
    features: [
      "Consulta da base por nome, CNPJ ou município, com mapa e exportação em XLSX",
      "Fluxo de análise de processos com documentos gerados em PDF e histórico de alterações",
      "Distribuição e acompanhamento do trabalho dos analistas pela coordenação",
      "Levantamentos e indicadores por período, com exportação",
      "Controle de acesso por perfil (admin, coordenação e analista)",
      "Integração contínua com testes automatizados e verificação de formatação"
    ],
    relacionados: ["bot-whatsapp", "avisala", "acesso-por-ia", "automacoes-planilhas"],
    // Telas capturadas de uma cópia com base fictícia; logotipos e nomes institucionais substituídos ou borrados
    dadosAnonimizados: true,
    screenshots: [
      "/projetos/painel-processos-1.png",
      "/projetos/painel-processos-2.png",
      "/projetos/painel-processos-3.png",
      "/projetos/painel-processos-4.png"
    ],
    imageSrc: "/projetos/painel-processos-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 9,
    title: "Bot de atendimento no WhatsApp",
    slug: "bot-whatsapp",
    tipo: "chatbot",
    parteDe: "painel-processos",
    description: "Robô de WhatsApp que informa, pelo CNPJ, o andamento dos processos cadastrados no painel. Cerca de 3 mil consultas por mês.",
    longDescription: "Robô de atendimento no WhatsApp: quem envia um CNPJ recebe o andamento dos processos vinculados a ele, consultado direto na base do painel. São cerca de 3 mil consultas por mês, e cada interação fica registrada em MySQL e pode ser acompanhada pela coordenação. O bot é um processo de longa duração que mantém uma sessão do WhatsApp aberta por meio de um navegador controlado pelo Puppeteer. Antes ele rodava solto no servidor e, quando a sessão caía fora do expediente, o QR de pareamento só aparecia no terminal, deixando quem escrevia sem resposta até alguém abrir o console. Integrado ao painel, ganhou uma tela para iniciar, encerrar, acompanhar o log e parear de novo pelo navegador, com trava contra duas instâncias simultâneas. Como clientes não oficiais do WhatsApp correm risco de bloqueio, o bot tem várias defesas: ignora grupos, listas e mensagens que não sejam texto, espera um intervalo aleatório antes de responder, limita as interações por contato e respeita pedidos de opt-out.",
    technologies: ["Node.js", "whatsapp-web.js", "Puppeteer", "MySQL", "Laravel"],
    features: [
      "Consulta do andamento dos processos pelo CNPJ, direto na base do painel",
      "Registro de todas as interações, consultáveis pela coordenação",
      "Tela no painel para iniciar, encerrar e acompanhar o log do bot",
      "QR de pareamento exibido no navegador quando a sessão cai",
      "Trava contra duas instâncias com a mesma sessão",
      "Defesas contra bloqueio: atraso aleatório, limite de mensagens por contato e opt-out"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/bot-whatsapp-1.png", "/projetos/bot-whatsapp-2.png"],
    imageSrc: "/projetos/bot-whatsapp-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 10,
    title: "AvisaLá",
    slug: "avisala",
    tipo: "email",
    parteDe: "painel-processos",
    description: "Avisos automáticos por e-mail para cadastros com prazo de validade perto de vencer e para processos que entram em diligência.",
    longDescription: "Serviço que avisa por e-mail os responsáveis por cadastros com prazo de validade perto de vencer, em quatro janelas: 1, 30, 150 e 360 dias antes do vencimento. É um job executado pelo Agendador de Tarefas do Windows, com envio pelo Microsoft Graph. Veio de um projeto antigo que tinha um painel web sem autenticação capaz de disparar os envios; ao ser absorvido pelo painel, o disparo passou a ficar atrás de login e permissão. A tela nova mostra a situação da base, a validade da credencial do Microsoft Graph, quantos destinatários cada janela alcançaria hoje, o histórico de envios e permite editar os textos dos e-mails. Depois ganhou um segundo tipo de aviso, o de diligência: uma tarefa diária consulta pela API do sistema de processos quem entrou nessa etapa nos últimos dias e avisa o responsável uma única vez por diligência, com link de acompanhamento, texto próprio, teto de envios por execução e prévia antes do envio real. O sistema também ganhou proteções que faltavam: os envios são bloqueados quando a base de processos fica sem atualização por muito tempo (antes, uma base congelada fazia quem já tinha renovado receber cobrança sem que ninguém percebesse), há proteção contra envio duplicado e a recuperação de dias perdidos respeita um limite por janela, para não mandar \"falta 1 dia\" a quem já venceu.",
    technologies: ["PHP", "Laravel", "Microsoft Graph", "MySQL", "Agendador do Windows"],
    features: [
      "Avisos de vencimento em quatro janelas: 1, 30, 150 e 360 dias",
      "Envio pelo Microsoft Graph, com validade da credencial visível na tela",
      "Prévia de quantos destinatários cada janela alcança hoje",
      "Histórico de envios e edição dos textos dos e-mails",
      "Bloqueio automático quando a base de processos está desatualizada",
      "Proteção contra envio duplicado e modo de simulação (dry run)",
      "Aviso de diligência: tarefa diária pela API do sistema de processos, um aviso por diligência",
      "Parâmetros na tela: envio automático, dias consultados, destinatários e teto por execução"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/avisala-1.png", "/projetos/avisala-2.png", "/projetos/avisala-3.png", "/projetos/avisala-4.png"],
    imageSrc: "/projetos/avisala-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 11,
    title: "Acesso por IA (MCP)",
    slug: "acesso-por-ia",
    tipo: "ia",
    parteDe: "painel-processos",
    description: "Servidor MCP somente leitura que permite a um agente de IA consultar o painel de gestão de processos, com acesso controlado por token e permissão do usuário.",
    longDescription: "Servidor MCP (Model Context Protocol) integrado ao painel de gestão de processos que permite a um agente de IA consultar os dados do painel em linguagem natural. É estritamente somente leitura: nenhuma ferramenta altera processo, documento ou cadastro. São 9 ferramentas, divididas entre consultas públicas (busca na base, mapa, totais e registros por estado, data de atualização) e consultas internas da coordenação (fila de processos, levantamentos, registros do bot e de indicadores). O acesso é a interseção entre o escopo do token e a permissão do usuário a que ele está vinculado, então marcar uma ferramenta interna para o token de um analista não concede nada, e ferramentas fora do alcance nem aparecem para o agente. Os tokens são guardados apenas como hash, podem ser restritos por IP de origem e são gerenciados por uma tela própria ou por comando. O consumidor previsto é um agente local na rede interna, de modo que os dados não saem da rede interna.",
    technologies: ["Laravel", "PHP", "MCP", "MySQL"],
    features: [
      "9 ferramentas de consulta, todas somente leitura",
      "Acesso pela interseção entre escopo do token e permissão do usuário",
      "Ferramentas fora do alcance não são listadas para o agente",
      "Tokens armazenados só como hash, com restrição opcional por IP",
      "Gestão de tokens por tela no painel ou por comando Artisan",
      "Pensado para agente local, sem dados saindo da rede interna"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/acesso-por-ia-1.png"],
    imageSrc: "/projetos/acesso-por-ia-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 12,
    title: "Automações de planilhas",
    slug: "automacoes-planilhas",
    tipo: "automacao",
    parteDe: "painel-processos",
    description: "Scripts Python disparados pelo painel que geram as planilhas de relatório da equipe a partir de várias bases internas.",
    longDescription: "Automações em Python que geram as planilhas de trabalho da equipe e que a coordenação dispara pela interface do painel, sem precisar abrir terminal. Um dos relatórios é montado a partir das extrações de um cadastro nacional, cruzadas com mapas de referência de códigos IBGE por município e nomes padronizados das ofertas. O Planilhão consolida as planilhas do sistema Lecom, da base Access e das fases da plataforma numa única visão dos processos. O Laravel executa cada automação como um processo isolado, com pasta temporária própria, codificação UTF-8 garantida e limite de tempo, e guarda os relatórios gerados para download. O painel também ganhou comandos para conferir e exportar os dados do Lecom e medir a interseção entre essa base e a do painel.",
    technologies: ["Python", "pandas", "openpyxl", "Laravel"],
    features: [
      "Relatório de cadastro com códigos IBGE e ofertas padronizadas",
      "Planilhão consolidando Lecom, Access e fases da plataforma",
      "Disparo pela interface da coordenação, sem terminal",
      "Execução isolada por processo, com pasta temporária e limite de tempo",
      "Relatórios gerados guardados para download",
      "Comandos de conferência e exportação da base Lecom"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/automacoes-planilhas-1.png", "/projetos/automacoes-planilhas-2.png"],
    imageSrc: "/projetos/automacoes-planilhas-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 8,
    title: "Chat interno com IA",
    slug: "chat-ia-interno",
    tipo: "chatbot",
    description: "Assistente interno com IA que responde com base nos documentos da equipe por busca semântica e pode rodar com modelo local.",
    longDescription: "Sistema web em Laravel para atendimento interno com IA, voltado ao apoio da equipe em temas de legislação, cadastros e documentos internos. O chat responde em português, com streaming e histórico recente, a partir de um prompt institucional e, quando há documentos indexados, usa os trechos encontrados como referência principal, mostrando as fontes recuperadas separadamente. A base de conhecimento aceita PDF, DOCX, planilhas, CSV e textos, indexados em Python com embeddings multilíngues e ChromaDB; documentos recorrentes com validade, como certificados, podem ser renovados quando chega uma versão nova. O provedor de IA é trocável em uma linha de configuração: Ollama com modelo local por padrão, para que nenhum dado saia da máquina, ou DeepSeek, OpenAI e Anthropic por API. O sistema inclui ainda uma área administrativa protegida para gerenciar documentos e o módulo Filtro de relatórios, que lê relatórios de atividades e identifica a organização, o CNPJ e as ofertas marcadas, usando um modelo com visão nos documentos escaneados, onde o OCR costuma errar.",
    technologies: ["Laravel", "PHP", "Python", "ChromaDB", "Ollama", "SQLite", "Tailwind CSS"],
    features: [
      "Chat em português com respostas em streaming e histórico recente",
      "Busca semântica nos documentos da equipe, com as fontes exibidas",
      "Provedor de IA trocável: modelo local (Ollama) ou DeepSeek, OpenAI e Anthropic",
      "Upload, renovação, reprocessamento e exclusão de documentos em área protegida",
      "Base de conhecimento com PDF, DOCX, XLS/XLSX, CSV e TXT",
      "Filtro de relatórios: extrai organização, CNPJ e ofertas, com leitura por visão nos escaneados"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/chat-ia-interno-1.png", "/projetos/chat-ia-interno-2.png"],
    imageSrc: "/projetos/chat-ia-interno-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 13,
    title: "Portal de consulta pública de processos",
    slug: "portal-consulta",
    tipo: "web",
    description: "Contribuição em um portal público onde qualquer pessoa consulta, por CNPJ ou protocolo, a situação de uma certificação e as etapas de cada processo.",
    longDescription: "Contribuição em um portal público, já existente, de consulta e emissão de comprovantes de processos administrativos. Construí a página de consulta pública: a busca aceita CNPJ ou número de protocolo, com ou sem pontuação, e mostra os dados da organização, a situação da certificação (válida, vencida ou em trâmite, com o período de vigência) e a lista de todos os processos dela. Cada processo abre um detalhamento com tipo, data do protocolo, fase atual, as análises já concluídas pela equipe técnica e as datas de publicação da decisão e de eventual recurso. Também fiz o novo modelo do comprovante emitido, o layout para celular e a limpeza dos apontamentos de qualidade do SonarQube. O portal é escrito em PHP sobre um framework MVC próprio, com JavaScript no front-end e MySQL.",
    technologies: ["PHP", "JavaScript", "MySQL", "SonarQube"],
    features: [
      "Busca por CNPJ ou protocolo, aceitando os dois com ou sem máscara",
      "Situação da certificação com período de vigência",
      "Lista de processos da organização com fase atual destacada",
      "Detalhe de cada processo com etapas e análises concluídas",
      "Novo modelo do comprovante emitido",
      "Layout responsivo e correções apontadas pelo SonarQube"
    ],
    relacionados: ["api-consulta"],
    dadosAnonimizados: true,
    screenshots: ["/projetos/portal-consulta-1.png", "/projetos/portal-consulta-2.png"],
    imageSrc: "/projetos/portal-consulta-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 14,
    title: "API de consulta por CNPJ",
    slug: "api-consulta",
    tipo: "api",
    description: "Contribuição em uma API REST somente leitura, protegida por token, que devolve o andamento de processos a partir de um CNPJ.",
    longDescription: "API REST em Laravel, desenvolvida em equipe, que permite a outros sistemas consultar por CNPJ o andamento de processos em duas bases internas. É somente leitura e exige um token Bearer em todas as rotas. Minha contribuição foi deixar a API pronta para uso: validação do formato do CNPJ, aceitando os 14 dígitos com ou sem máscara e devolvendo 422 para formatos inválidos; endurecimento do middleware de autenticação, com comparação do token em tempo constante e resposta 401 padronizada; retirada do arquivo .env do controle de versão, com um .env.example documentado; e uma suíte de testes cobrindo as consultas (com as bases simuladas por mocks), a validação do CNPJ, o middleware e as rotas. Também escrevi o README e as notas de versão. A API roda em Docker, com pipeline no GitLab CI.",
    technologies: ["Laravel", "PHP", "MySQL", "PHPUnit", "Docker", "GitLab CI"],
    features: [
      "Consulta somente leitura por CNPJ em duas bases",
      "Autenticação por token Bearer em todas as rotas",
      "Validação de CNPJ com ou sem máscara, com erro 422 para formatos inválidos",
      "Testes de consultas, validação, middleware e rotas, com bases simuladas",
      "Segredos fora do controle de versão e .env.example documentado",
      "README e notas de versão"
    ],
    relacionados: ["portal-consulta"]
    // Repositório privado (sistema interno) e sem interface, por isso sem telas
  },
  {
    id: 6,
    title: "Woofy",
    slug: "woofy",
    tipo: "tv",
    description: "Tela inicial para Android TV em Kotlin nativo, feita sob medida para o projetor HY300 Pro, com controle pelo celular via QR code.",
    longDescription: "Launcher escrito em Kotlin nativo para o projetor HY300 Pro, um aparelho Android 11 de 32 bits com apenas 960 MB de RAM que se apresenta como um Google ADT-3. Antes de escrever o código, o aparelho foi mapeado por ADB pela rede: hardware, teclas do controle remoto, componentes do fabricante e consumo de memória. A interface organiza os apps em camadas navegáveis pelo D-pad (Favoritos, apps de TV, apps de celular, Projeção e Aparelho), animadas apenas com translationY e alpha para rodarem no RenderThread sem engasgos. As dependências são deliberadamente mínimas, sem Compose, Material ou Leanback, para caber no orçamento de memória. Um serviço de acessibilidade desenha um cursor na tela e hospeda um pequeno servidor HTTP + WebSocket: pelo QR code, o celular vira touchpad, rolagem com dois dedos e teclado, o que torna usáveis apps feitos para toque, como o Netflix de celular.",
    technologies: ["Kotlin", "Android", "RecyclerView", "WebSocket", "ZXing"],
    features: [
      "Camadas navegáveis pelo controle remoto, com favoritos e banners dos apps de TV",
      "Controle pelo celular via QR code: touchpad, rolagem com dois dedos e teclado",
      "Cursor de tela por serviço de acessibilidade",
      "Entrada HDMI em tela cheia e opção de iniciar direto no HDMI",
      "Atalhos para as telas de projeção do fabricante (keystone, zoom, brilho)",
      "Consumo de memória medido e controlado para um aparelho com 960 MB de RAM"
    ],
    githubUrl: "https://github.com/MatheusRof/Woofy"
  },
  {
    id: 1,
    title: "Personal Website",
    slug: "personal-website",
    tipo: "web",
    description: "Este portfólio: Next.js e React com tema claro e escuro, páginas geradas estaticamente e foco em acessibilidade e performance.",
    longDescription: "Portfólio pessoal construído com Next.js (Pages Router) e React, com páginas geradas estaticamente no build. O visual foi redesenhado do zero a partir de um sistema de design próprio em variáveis CSS, com tema claro e escuro que respeita a preferência do sistema e fica salvo entre visitas, sem piscar o tema errado no carregamento. Os dados de perfil, projetos, experiências e certificados ficam separados das páginas, então a home e as páginas internas usam a mesma fonte e nunca se contradizem. Cada projeto tem página própria com galeria de telas navegável por teclado, e o build verifica quais imagens existem para mostrar uma capa substituta em vez de imagem quebrada. A tipografia é carregada com next/font, as imagens passam pelo otimizador do Next e o site tem metadados para buscadores e para prévias de link em redes sociais. A estilização usa CSS Modules, com layout responsivo pensado primeiro para o celular e cuidados de acessibilidade como foco visível, link para pular ao conteúdo e respeito a quem prefere menos animação.",
    technologies: ["Next.js", "React", "CSS Modules", "Javascript", "Vercel"],
    features: [
      "Tema claro e escuro, salvo entre visitas e sem piscar no carregamento",
      "Páginas geradas estaticamente, com uma página para cada projeto",
      "Galeria de telas com navegação por teclado",
      "Capa substituta automática quando um projeto não tem imagem",
      "Metadados para buscadores e prévias de link em redes sociais",
      "Layout responsivo e cuidados de acessibilidade"
    ],
    screenshots: [
      "/projetos/site-screenshot1.png",
      "/projetos/site-screenshot2.png",
      "/projetos/site-screenshot3.png",
      "/projetos/site-screenshot4.png",
      "/projetos/site-screenshot5.png"
    ],
    imageSrc: "/projetos/site-preview.png",
    githubUrl: "https://github.com/MatheusRoF/Personal_website"
  }
];
