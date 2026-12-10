export const perfil = {
  nome: 'Matheus Rodrigues Ferreira',
  nomeCurto: 'Matheus Rodrigues',
  titulo: 'Desenvolvedor Full Stack',
  local: 'Brasília, DF',
  resumo:
    'Desenvolvo sistemas web com Laravel e Next.js, automações em Python e aplicações de IA local. Hoje construo sistemas internos de gestão de processos. Formado em ADS pelo CEUB e pós-graduando em Engenharia de Software.',
  email: 'mmatheus99@hotmail.com',
  telefone: '+55 61 9 8212-9045',
};

export const contatos = {
  email: `mailto:${perfil.email}`,
  linkedin: 'https://www.linkedin.com/in/matheus-rodrigues-ferreira-06754617a/',
  github: 'https://github.com/MatheusRoF',
  whatsapp: 'https://wa.me/5561982129045',
  telegram: 'https://t.me/Matheus_rodi',
};

export const stackPrincipal = [
  'PHP',
  'Laravel',
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'MySQL',
  'Supabase',
  'Ollama',
  'Kotlin',
  'Git',
];

export const habilidades = [
  { grupo: 'Linguagens', itens: ['PHP', 'JavaScript', 'TypeScript', 'Python', 'Java', 'Kotlin', 'Dart'] },
  { grupo: 'Frameworks', itens: ['Laravel', 'Next.js', 'React', 'Tailwind CSS', 'Angular', 'Flutter'] },
  { grupo: 'Banco de dados', itens: ['MySQL', 'SQLite', 'PostgreSQL (Supabase)', 'MongoDB'] },
  { grupo: 'IA', itens: ['RAG', 'Ollama', 'ChromaDB', 'Sentence Transformers', 'MCP'] },
  { grupo: 'Ferramentas', itens: ['Git', 'GitHub Actions', 'Vite', 'VS Code', 'Excel avançado', 'VBA', 'Power Platform', 'SAP'] },
  { grupo: 'Idiomas', itens: ['Inglês'] },
];

export const formacao = [
  {
    curso: 'Pós-graduação em Engenharia de Software',
    instituicao: 'FOCUS',
    periodo: '2024 — em andamento',
    descricao:
      'Aprofundamento em arquitetura de sistemas, engenharia de requisitos, testes, integração contínua e boas práticas de desenvolvimento, com foco em soluções escaláveis e de alta qualidade.',
  },
  {
    curso: 'Análise e Desenvolvimento de Sistemas',
    instituicao: 'CEUB',
    periodo: '2019 — 2023',
    descricao:
      'Base sólida em lógica de programação, estrutura de dados, metodologias ágeis e desenvolvimento de software, aplicada em projetos práticos e trabalhos colaborativos.',
  },
];
