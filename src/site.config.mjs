// Configurações comerciais e técnicas do site.
// Altere aqui e rode "node tools/build.mjs": todas as páginas são atualizadas.

export const site = {
  // Endereço público, sempre com barra no final. Define canonical, Open Graph,
  // sitemap, robots, dados estruturados e os caminhos da página 404.
  url: 'https://devgutz.github.io/DamyConsultoriaRh/',
  nome: 'Damy Consultoria de RH',
  whatsapp: '5511967450869',
  telefone: '(11) 96745-0869',
  telefoneInternacional: '+55 11 96745-0869',
  anoInicial: 2026,
  atualizadoEm: '2026-12-26',
  // Preencha url com o endereço oficial para o crédito virar link.
  credito: { nome: 'DevGutz', url: '' },
};

// Mensagens que chegam prontas no WhatsApp, por assunto.
export const mensagens = {
  geral: 'Olá, Damaris! Conheci a Damy pelo site e gostaria de conversar sobre consultoria de RH para minha empresa.',
  estruturacao: 'Olá, Damaris! Conheci a Damy pelo site e gostaria de entender como funciona a estruturação de RH para minha empresa.',
  recrutamento: 'Olá, Damaris! Conheci a Damy pelo site e gostaria de entender como funciona o serviço de recrutamento e seleção para minha empresa.',
  treinamento: 'Olá, Damaris! Conheci a Damy pelo site e gostaria de conversar sobre treinamento e desenvolvimento para a equipe da minha empresa.',
  liderancas: 'Olá, Damaris! Conheci a Damy pelo site e gostaria de conversar sobre desenvolvimento de lideranças na minha empresa.',
  indefinido: 'Olá, Damaris! Conheci a Damy pelo site. Ainda não sei qual serviço faz sentido para minha empresa e gostaria de uma orientação.',
  privacidade: 'Olá, Damaris! Tenho uma dúvida sobre a Política de Privacidade do site.',
  termos: 'Olá, Damaris! Tenho uma dúvida sobre os Termos de Uso do site.',
};

export const servicos = [
  { id: 'estruturacao', arquivo: 'estruturacao-de-rh.html', nome: 'Estruturação de RH', resumo: 'Rotinas, papéis e processos de RH organizados para que a gestão de pessoas não dependa de improviso.' },
  { id: 'recrutamento', arquivo: 'recrutamento-e-selecao.html', nome: 'Recrutamento e seleção', resumo: 'Perfil bem definido, etapas claras e informação suficiente para decidir com segurança quem contratar.' },
  { id: 'treinamento', arquivo: 'treinamento-e-desenvolvimento.html', nome: 'Treinamento e desenvolvimento', resumo: 'Ações de aprendizagem planejadas a partir do que a equipe realmente precisa fazer melhor.' },
  { id: 'liderancas', arquivo: 'desenvolvimento-de-liderancas.html', nome: 'Desenvolvimento de lideranças', resumo: 'Apoio para líderes conversarem melhor, acompanharem de perto e conduzirem suas equipes no dia a dia.' },
];

export const wa = (assunto = 'geral') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagens[assunto])}`;
