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
    title: "Painel DRSP/CGCEB",
    slug: "painel-drsp",
    tipo: "web",
    description: "Sistema interno em Laravel que substituiu um banco Access na gestão de cerca de 23 mil processos de certificação CEBAS, com bots e automações integrados.",
    longDescription: "Sistema web em produção desde junho de 2026 que substitui gradualmente o banco Microsoft Access usado pelo departamento no acompanhamento dos processos de certificação CEBAS (Certificação de Entidades Beneficentes de Assistência Social). O Access, com cerca de 23 mil processos e 173 campos na tabela principal, não suportava uso simultâneo, rastreabilidade nem relatórios. O painel reúne consulta da base com mapa e totais por estado, o fluxo completo de análise dos processos (com geração de parecer técnico, nota técnica, manifestação e requisitos legais em PDF), áreas de analista e de coordenação, indicadores, importação de planilhas e histórico de alterações. Ao longo do tempo, sistemas que rodavam soltos no servidor foram absorvidos pelo painel e passaram a ser monitorados e operados por uma tela própria, com indicador de situação de cada um. O código roda sobre três bancos diferentes (MySQL em produção, MariaDB em desenvolvimento e SQLite nos testes), tem versionamento semântico com changelog e integração contínua com testes e verificação de formatação.",
    technologies: ["Laravel", "PHP", "MySQL", "Python", "Node.js", "Tailwind CSS", "GitHub Actions"],
    features: [
      "Consulta da base CEBAS por entidade, CNPJ ou município, com mapa e exportação em XLSX",
      "Fluxo de análise de processos com documentos gerados em PDF e histórico de alterações",
      "Distribuição e acompanhamento do trabalho dos analistas pela coordenação",
      "Levantamentos e indicadores por período, com exportação",
      "Controle de acesso por perfil (admin, coordenação e analista)",
      "Integração contínua com testes automatizados e verificação de formatação"
    ],
    relacionados: ["bot-oscas", "avisala", "acesso-por-ia", "automacoes-cebas"],
    // Telas capturadas de uma cópia com base fictícia; logotipos e nomes de órgãos borrados
    dadosAnonimizados: true,
    screenshots: [
      "/projetos/painel-drsp-1.png",
      "/projetos/painel-drsp-2.png",
      "/projetos/painel-drsp-3.png",
      "/projetos/painel-drsp-4.png"
    ],
    imageSrc: "/projetos/painel-drsp-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 9,
    title: "Bot OSCas",
    slug: "bot-oscas",
    tipo: "chatbot",
    parteDe: "painel-drsp",
    description: "Robô de WhatsApp que informa às organizações da sociedade civil, pelo CNPJ, o andamento dos seus requerimentos de certificação. Cerca de 3 mil consultas por mês.",
    longDescription: "Robô de WhatsApp que atende as Organizações da Sociedade Civil (OSCs): a entidade envia o CNPJ e recebe o andamento dos seus requerimentos do CEBAS, consultado direto na base do painel. São cerca de 3 mil consultas por mês, e cada interação fica registrada em MySQL e pode ser acompanhada pela coordenação. O bot é um processo de longa duração que mantém uma sessão do WhatsApp aberta por meio de um navegador controlado pelo Puppeteer. Antes ele rodava solto no servidor e, quando a sessão caía fora do expediente, o QR de pareamento só aparecia no terminal, deixando as entidades sem resposta até alguém abrir o console. Integrado ao painel, ganhou uma tela para iniciar, encerrar, acompanhar o log e parear de novo pelo navegador, com trava contra duas instâncias simultâneas. Como clientes não oficiais do WhatsApp correm risco de bloqueio, o bot tem várias defesas: ignora grupos, listas e mensagens que não sejam texto, espera um intervalo aleatório antes de responder, limita as interações por contato e respeita pedidos de opt-out.",
    technologies: ["Node.js", "whatsapp-web.js", "Puppeteer", "MySQL", "Laravel"],
    features: [
      "Consulta do andamento dos requerimentos pelo CNPJ, direto na base do painel",
      "Registro de todas as interações, consultáveis pela coordenação",
      "Tela no painel para iniciar, encerrar e acompanhar o log do bot",
      "QR de pareamento exibido no navegador quando a sessão cai",
      "Trava contra duas instâncias com a mesma sessão",
      "Defesas contra bloqueio: atraso aleatório, limite de mensagens por contato e opt-out"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/bot-oscas-1.png", "/projetos/bot-oscas-2.png"],
    imageSrc: "/projetos/bot-oscas-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 10,
    title: "AvisaLá",
    slug: "avisala",
    tipo: "email",
    parteDe: "painel-drsp",
    description: "Avisos automáticos por e-mail para entidades cuja certificação CEBAS está perto de vencer, em quatro janelas de antecedência.",
    longDescription: "Serviço que avisa por e-mail as entidades cuja certificação CEBAS está perto de vencer, em quatro janelas: 1, 30, 150 e 360 dias antes do vencimento. É um job executado pelo Agendador de Tarefas do Windows, com envio pelo Microsoft Graph. Veio de um projeto antigo que tinha um painel web sem autenticação capaz de disparar os envios; ao ser absorvido pelo Painel DRSP, o disparo passou a ficar atrás de login e permissão. A tela nova mostra a situação da base, a validade da credencial do Microsoft Graph, quantas entidades cada janela alcançaria hoje, o histórico de envios e permite editar os textos dos e-mails. O sistema também ganhou proteções que faltavam: os envios são bloqueados quando a base de processos fica sem atualização por muito tempo (antes, uma base congelada fazia entidades já renovadas receberem cobrança sem que ninguém percebesse), há proteção contra envio duplicado e a recuperação de dias perdidos respeita um limite por janela, para não mandar \"falta 1 dia\" a quem já venceu.",
    technologies: ["PHP", "Laravel", "Microsoft Graph", "MySQL", "Agendador do Windows"],
    features: [
      "Avisos de vencimento em quatro janelas: 1, 30, 150 e 360 dias",
      "Envio pelo Microsoft Graph, com validade da credencial visível na tela",
      "Prévia de quantas entidades cada janela alcança hoje",
      "Histórico de envios e edição dos textos dos e-mails",
      "Bloqueio automático quando a base de processos está desatualizada",
      "Proteção contra envio duplicado e modo de simulação (dry run)"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/avisala-1.png", "/projetos/avisala-2.png"],
    imageSrc: "/projetos/avisala-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 11,
    title: "Acesso por IA (MCP)",
    slug: "acesso-por-ia",
    tipo: "ia",
    parteDe: "painel-drsp",
    description: "Servidor MCP somente leitura que permite a um agente de IA consultar o Painel DRSP, com acesso controlado por token e permissão do usuário.",
    longDescription: "Servidor MCP (Model Context Protocol) integrado ao Painel DRSP que permite a um agente de IA consultar os dados do painel em linguagem natural. É estritamente somente leitura: nenhuma ferramenta altera processo, documento ou cadastro. São 9 ferramentas, divididas entre consultas públicas (busca na base CEBAS, mapa, totais e registros por estado, data de atualização) e consultas internas da coordenação (fila de processos, levantamentos, registros do bot e de indicadores). O acesso é a interseção entre o escopo do token e a permissão do usuário a que ele está vinculado, então marcar uma ferramenta interna para o token de um analista não concede nada, e ferramentas fora do alcance nem aparecem para o agente. Os tokens são guardados apenas como hash, podem ser restritos por IP de origem e são gerenciados por uma tela própria ou por comando. O consumidor previsto é um agente local na rede interna, de modo que os dados não saem do órgão.",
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
    title: "Automações CNEAS e Planilhão",
    slug: "automacoes-cebas",
    tipo: "automacao",
    parteDe: "painel-drsp",
    description: "Scripts Python disparados pelo painel que geram as planilhas de relatório do departamento a partir de várias bases do órgão.",
    longDescription: "Automações em Python que geram as planilhas de trabalho do departamento e que a coordenação dispara pela interface do Painel DRSP, sem precisar abrir terminal. O Relatório CNEAS é montado a partir das extrações do Cadastro Nacional de Entidades de Assistência Social, cruzadas com mapas de referência de códigos IBGE por município e nomes padronizados das ofertas. O Planilhão (Processo CEBAS) consolida as planilhas do sistema Lecom, da base Access e das fases da plataforma numa única visão dos processos. O Laravel executa cada automação como um processo isolado, com pasta temporária própria, codificação UTF-8 garantida e limite de tempo, e guarda os relatórios gerados para download. O painel também ganhou comandos para conferir e exportar os dados do Lecom e medir a interseção entre essa base e a do painel.",
    technologies: ["Python", "pandas", "openpyxl", "Laravel"],
    features: [
      "Geração do Relatório CNEAS com códigos IBGE e ofertas padronizadas",
      "Planilhão consolidando Lecom, Access e fases da plataforma",
      "Disparo pela interface da coordenação, sem terminal",
      "Execução isolada por processo, com pasta temporária e limite de tempo",
      "Relatórios gerados guardados para download",
      "Comandos de conferência e exportação da base Lecom"
    ],
    dadosAnonimizados: true,
    screenshots: ["/projetos/automacoes-cebas-1.png", "/projetos/automacoes-cebas-2.png"],
    imageSrc: "/projetos/automacoes-cebas-1.png"
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
  },
  {
    id: 8,
    title: "Chat DRSP",
    slug: "chat-drsp",
    tipo: "chatbot",
    description: "Assistente interno com IA para apoio ao SUAS, que responde com base nos documentos da equipe por busca semântica e pode rodar com modelo local.",
    longDescription: "Sistema web em Laravel para atendimento interno com IA, voltado ao apoio do departamento em temas do SUAS, CEBAS, CNEAS e documentos internos. O chat responde em português, com streaming e histórico recente, a partir de um prompt institucional e, quando há documentos indexados, usa os trechos encontrados como referência principal, mostrando as fontes recuperadas separadamente. A base de conhecimento aceita PDF, DOCX, planilhas, CSV e textos, indexados em Python com embeddings multilíngues e ChromaDB; documentos recorrentes com validade, como certificados, podem ser renovados quando chega uma versão nova. O provedor de IA é trocável em uma linha de configuração: Ollama com modelo local por padrão, para que nenhum dado saia da máquina, ou DeepSeek, OpenAI e Anthropic por API. O sistema inclui ainda uma área administrativa protegida para gerenciar documentos e o módulo Filtro Entidade, que lê relatórios de atividades e identifica a entidade, o CNPJ e as ofertas marcadas, usando um modelo com visão nos documentos escaneados, onde o OCR costuma errar.",
    technologies: ["Laravel", "PHP", "Python", "ChromaDB", "Ollama", "SQLite", "Tailwind CSS"],
    features: [
      "Chat em português com respostas em streaming e histórico recente",
      "Busca semântica nos documentos da equipe, com as fontes exibidas",
      "Provedor de IA trocável: modelo local (Ollama) ou DeepSeek, OpenAI e Anthropic",
      "Upload, renovação, reprocessamento e exclusão de documentos em área protegida",
      "Base de conhecimento com PDF, DOCX, XLS/XLSX, CSV e TXT",
      "Filtro Entidade: extrai entidade, CNPJ e ofertas de relatórios, com leitura por visão nos escaneados"
    ]
    // Repositório privado (sistema interno), por isso sem githubUrl/demoUrl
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
