/* Opções do montador: estruturas, letras, paletas, departamentos, dicas e o exemplo. */
window.MONTADOR = {
  layouts: [
    { id: 'assinatura', nome: 'Assinatura', desc: 'O nosso modelo: lateral clara e foto no topo', lado: true },
    { id: 'lateral', nome: 'Lateral colorida', desc: 'Coluna da esquerda toda na cor', lado: true },
    { id: 'direita', nome: 'Lateral à direita', desc: 'Experiências na frente, dados ao lado', lado: true },
    { id: 'faixa', nome: 'Faixa', desc: 'Faixa colorida no topo e uma coluna', lado: false },
    { id: 'faixa2', nome: 'Faixa e colunas', desc: 'Faixa no topo e duas colunas', lado: true },
    { id: 'minimal', nome: 'Minimalista', desc: 'Limpo, só linhas e uma coluna', lado: false },
    { id: 'tempo', nome: 'Linha do tempo', desc: 'Experiências numa linha do tempo', lado: true },
    { id: 'centro', nome: 'Centralizado', desc: 'Nome no centro, elegante', lado: true, contatoTopo: true }
  ],
  fontes: [
    { id: 'classica', nome: 'Clássica', ft: 'Montserrat, Arial, sans-serif', fx: 'Montserrat, Arial, sans-serif' },
    { id: 'forte', nome: 'Forte', ft: 'Oswald, "Arial Narrow", sans-serif', fx: 'Lato, Arial, sans-serif' },
    { id: 'elegante', nome: 'Elegante', ft: '"Playfair Display", Georgia, serif', fx: 'Lato, Arial, sans-serif' },
    { id: 'editorial', nome: 'Editorial', ft: '"Cormorant Garamond", Georgia, serif', fx: 'Montserrat, Arial, sans-serif' },
    { id: 'moderna', nome: 'Moderna', ft: 'Raleway, Arial, sans-serif', fx: '"Open Sans", Arial, sans-serif' },
    { id: 'suave', nome: 'Suave', ft: 'Nunito, Arial, sans-serif', fx: 'Nunito, Arial, sans-serif' }
  ],
  // papel = fundo da página, tinta = texto, painel = blocos coloridos, dest = destaque
  paletas: [
    { id: 'vab', nome: 'Azul Vida a Bordo', papel: '#ffffff', tinta: '#1f2a37', suave: '#56606d', painel: '#002445', painelTinta: '#ffffff', dest: '#0082A0' },
    { id: 'perola', nome: 'Pérola e Marinho', papel: '#fbfaf7', tinta: '#1d2433', suave: '#5d6472', painel: '#1f3a5f', painelTinta: '#ffffff', dest: '#1f3a5f' },
    { id: 'areia', nome: 'Areia', papel: '#f7f2eb', tinta: '#2b2520', suave: '#6b6058', painel: '#BAA28C', painelTinta: '#2b2520', dest: '#8a6d4f' },
    { id: 'dourado', nome: 'Dourado', papel: '#ffffff', tinta: '#1f2a37', suave: '#5b6470', painel: '#002445', painelTinta: '#ffffff', dest: '#b08d57' },
    { id: 'oceano', nome: 'Oceano', papel: '#f4f8fb', tinta: '#16283a', suave: '#536577', painel: '#0f4c75', painelTinta: '#ffffff', dest: '#1b8ab5' },
    { id: 'menta', nome: 'Menta', papel: '#f4f9f6', tinta: '#1c2d27', suave: '#55665f', painel: '#2f6f5e', painelTinta: '#ffffff', dest: '#3f9a7f' },
    { id: 'ingles', nome: 'Verde inglês', papel: '#ffffff', tinta: '#1d2a24', suave: '#5a665f', painel: '#1f3d33', painelTinta: '#f3efe4', dest: '#a8874f' },
    { id: 'bordo', nome: 'Bordô', papel: '#fffdfb', tinta: '#2a1d20', suave: '#6a5a5d', painel: '#5a1f2b', painelTinta: '#ffffff', dest: '#a8783a' },
    { id: 'grafite', nome: 'Grafite', papel: '#ffffff', tinta: '#202326', suave: '#5f656b', painel: '#2b2f33', painelTinta: '#ffffff', dest: '#3d8fc4' },
    { id: 'coral', nome: 'Coral', papel: '#ffffff', tinta: '#262a33', suave: '#626772', painel: '#2d3142', painelTinta: '#ffffff', dest: '#d9674e' },
    { id: 'noite', nome: 'Noite (escuro)', papel: '#161a20', tinta: '#e9ecf0', suave: '#a7afb9', painel: '#0d1014', painelTinta: '#e9ecf0', dest: '#d4b483' },
    { id: 'marinho', nome: 'Marinho (escuro)', papel: '#002445', tinta: '#eef2f6', suave: '#aab9c9', painel: '#001a33', painelTinta: '#ffffff', dest: '#BAA28C' }
  ],
  destaques: ['#0082A0', '#002445', '#1b8ab5', '#3f9a7f', '#2f6f5e', '#b08d57', '#BAA28C', '#a8783a', '#d9674e', '#c0392b', '#7a2e3b', '#6c5ce7', '#2b2f33', '#000000'],

  // Sugestões por departamento: cargos, certificados e habilidades (em inglês, como vai no CV).
  departamentos: {
    deck: {
      nome: 'Deck (convés)',
      cargos: ['Junior Deckhand', 'Deckhand', 'Lead Deckhand', 'Bosun', 'Mate', 'Chief Officer', 'Captain'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD', 'RYA Powerboat Level 2', 'RYA VHF/SRC', 'RYA Yachtmaster Offshore', 'PWC Instructor'],
      habilidades: ['Tender driving', 'Line handling', 'Washdowns', 'Teak care', 'Varnishing and paintwork', 'Water toys and watersports', 'Anchoring and mooring']
    },
    interior: {
      nome: 'Interior',
      cargos: ['Junior Stewardess', 'Junior Steward', 'Stewardess', 'Steward', '2nd Stewardess', 'Chief Stewardess', 'Housekeeper', 'Laundry Stewardess'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD', 'Food Hygiene Level 2', 'WSET Level 1', 'WSET Level 2', 'Barista course'],
      habilidades: ['Guest service', 'Silver service', 'Table setting', 'Housekeeping', 'Laundry and pressing', 'Turndown service', 'Wine service', 'Cocktails', 'Flower arranging', 'Discretion']
    },
    engenharia: {
      nome: 'Engenharia',
      cargos: ['Junior Engineer', '3rd Engineer', '2nd Engineer', 'Chief Engineer', 'Sole Engineer', 'ETO'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD', 'AEC 1', 'AEC 2', 'MEOL', 'Y4'],
      habilidades: ['Generators', 'Watermakers', 'HVAC', 'Electrical systems', 'Tender maintenance', 'Planned maintenance', 'Hydraulics']
    },
    galley: {
      nome: 'Galley (cozinha)',
      cargos: ['Crew Chef', 'Sole Chef', 'Sous Chef', 'Head Chef'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD', 'Food Hygiene Level 2', 'Food Hygiene Level 3', "Ship's Cook Certificate"],
      habilidades: ['Menu planning', 'Fine dining', 'Dietary requirements', 'Provisioning', 'Crew meals', 'Pastry', 'Galley hygiene']
    }
  },
  vistos: ['B1/B2 Visa', 'Schengen', 'Brazilian Passport', 'European Passport', 'Seaman\'s Book'],
  niveis: ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'],

  // Seções do CV: título padrão (em inglês) e onde ficam quando o modelo tem coluna lateral.
  secoes: {
    resumo: { nome: 'Sobre você (resumo)', titulo: 'Profile', area: 'lado' },
    contato: { nome: 'Contato', titulo: 'Contact', area: 'lado' },
    vistos: { nome: 'Vistos e passaportes', titulo: 'Visas', area: 'lado' },
    certificados: { nome: 'Certificados', titulo: 'Certificates / Trainings', area: 'lado' },
    idiomas: { nome: 'Idiomas', titulo: 'Languages', area: 'lado' },
    habilidades: { nome: 'Habilidades', titulo: 'Skills', area: 'lado' },
    hobbies: { nome: 'Hobbies', titulo: 'Hobbies', area: 'lado' },
    experiencia: { nome: 'Experiências', titulo: 'Experiences', area: 'principal' },
    formacao: { nome: 'Formação', titulo: 'Education', area: 'principal' },
    referencias: { nome: 'Referências', titulo: 'References', area: 'principal' }
  },
  ordem: ['resumo', 'contato', 'experiencia', 'vistos', 'certificados', 'idiomas', 'formacao', 'habilidades', 'referencias', 'hobbies'],

  // Dicas de cada etapa (para a Bárbara revisar).
  dicas: {
    visual: 'Na dúvida, fique com o modelo Assinatura e cores claras: é o que a gente usa nos CVs que monta. Fundo escuro chama atenção, mas gasta mais tinta se o capitão imprimir.',
    area: 'Escolha a área da vaga que você quer. As sugestões de cargo, certificados e habilidades mudam conforme a área.',
    sobre: 'Escreva de 3 a 4 linhas sobre quem você é e o que oferece a bordo. Foto no padrão de Yacht: rosto bem iluminado, fundo claro, sorriso e aparência arrumada.',
    contato: 'Coloque o WhatsApp com o código do país (+55) e quando você pode começar. Não coloque número de passaporte nem de documentos: o CV passa por muitas mãos.',
    vistos: 'Os Yachts pedem o visto B1/B2 americano. Coloque também o passaporte e a validade.',
    certificados: 'STCW Basic Safety e ENG1 são os primeiros que o capitão confere. Coloque a validade de cada um.',
    experiencia: 'Tudo numa lista só, da mais recente para a mais antiga, sem separar navio, hotel ou restaurante. Para cada vaga, 3 ou 4 tópicos que mostrem o que importa num Yacht: atendimento, discrição, atenção aos detalhes, apresentação e higiene. Não invente nada: só o que você fez de verdade.',
    formacao: 'Coloque a formação principal e cursos que ajudem na vaga (hotelaria, gastronomia, idiomas).',
    idiomas: 'Seja sincero no nível: na entrevista o inglês aparece na hora.',
    habilidades: 'Escolha as que você realmente domina. Menos e verdadeiro vale mais que uma lista enorme.',
    referencias: 'Cartas de referência são obrigatórias nos Yachts e precisam ser bem escritas. No CV, você pode só escrever "available on request".',
    hobbies: 'Uma linha basta. Esportes e atividades de equipe contam pontos a bordo.',
    organizar: 'Mude a ordem, esconda o que não quer mostrar, troque o título e escolha se cada parte fica na coluna lateral ou no corpo.'
  },

  // Exemplo (pessoa fictícia) para a prévia não começar vazia.
  exemplo: {
    pessoal: {
      nome: 'Sofia Almeida', cargo: 'Junior Stewardess', departamento: 'interior',
      resumo: 'Warm and detail-oriented hospitality professional with experience in fine dining and luxury hotels. Discreet, organised and used to high guest standards. Ready to bring attentive, five-star service to a Yacht interior team.',
      foto: '', email: 'sofia.almeida@email.com', telefone: '+55 11 90000 0000', local: 'Antibes, France',
      disponibilidade: 'Now', nascimento: '1998-03-15', nacionalidade: 'Brazilian'
    },
    vistos: [{ nome: 'B1/B2 Visa', obs: 'expires 2034' }, { nome: 'Brazilian Passport', obs: 'valid' }, { nome: 'Schengen', obs: 'visa-free (Brazilian)' }],
    certificados: [{ nome: 'STCW Basic Safety', obs: 'exp. 2030' }, { nome: 'ENG1 Medical', obs: 'exp. 2028' }, { nome: 'Food Hygiene Level 2', obs: '' }],
    experiencias: [
      { cargo: 'Waitress', empresa: 'Fine Dining Restaurant', detalhe: '', local: 'São Paulo, Brazil', inicio: '01/2023', fim: '04/2025', topicos: 'Table and wine service for a discerning clientele\nMenu and wine recommendations\nTable setting and silverware polishing\nTeamwork in a fast-paced, high-volume service' },
      { cargo: 'Receptionist', empresa: 'Luxury Hotel', detalhe: '', local: 'Rio de Janeiro, Brazil', inicio: '03/2021', fim: '12/2022', topicos: 'Welcomed international guests at the front desk\nManaged check-in, check-out and reservations\nHandled special requests with discretion' },
      { cargo: 'Housekeeping Attendant', empresa: 'Boutique Hotel', detalhe: '', local: 'Florianópolis, Brazil', inicio: '01/2020', fim: '02/2021', topicos: 'Prepared guest rooms to the hotel\'s standards\nTurndown service and amenity set-up\nLaundry and linen management' }
    ],
    formacao: [{ curso: 'Hospitality Management', escola: 'Example University', ano: '2019' }],
    idiomas: [{ idioma: 'Portuguese', nivel: 'Native' }, { idioma: 'English', nivel: 'Fluent' }, { idioma: 'Spanish', nivel: 'Intermediate' }],
    habilidades: ['Guest service', 'Silver service', 'Housekeeping', 'Wine service'],
    referencias: [], referenciasPedido: true,
    hobbies: 'Swimming, yoga and travelling'
  }
};
