/* Opções do montador. O que aparece no CV fica em inglês; os rótulos do formulário ficam em português. */
window.MONTADOR = {
  // Estruturas de página. "tipo" alimenta os filtros; "paleta" é a cor do próprio modelo.
  layouts: [
    { id: 'assinatura', nome: 'Assinatura', tipo: 'classico', paleta: 'vab', lado: true },
    { id: 'lateral', nome: 'Lateral', tipo: 'forte', paleta: 'ceu', escura: 'marinho-claro', lado: true },
    { id: 'direita', nome: 'Direita', tipo: 'moderno', paleta: 'oceano', lado: true },
    { id: 'faixa', nome: 'Faixa', tipo: 'forte', paleta: 'areia-clara', escura: 'oceano', lado: false },
    { id: 'faixa2', nome: 'Faixa Dupla', tipo: 'moderno', paleta: 'nevoa', escura: 'dourado', lado: true },
    { id: 'minimal', nome: 'Minimal', tipo: 'minimal', paleta: 'perola', lado: false },
    { id: 'tempo', nome: 'Timeline', tipo: 'moderno', paleta: 'menta', lado: true },
    { id: 'centro', nome: 'Elegance', tipo: 'classico', paleta: 'areia', lado: true, contatoTopo: true },
    { id: 'bloco', nome: 'Bloco', tipo: 'forte', paleta: 'salvia', escura: 'ingles', lado: true },
    { id: 'compacto', nome: 'Compacto', tipo: 'minimal', paleta: 'gelo', lado: true }
  ],
  tipos: [['classico', 'Clássico'], ['moderno', 'Moderno'], ['forte', 'Forte'], ['minimal', 'Minimal'], ['escuro', 'Escuro'], ['claro', 'Claro']],
  // Todos os modelos vêm claros. Os que têm bloco grande de cor têm também uma versão escura ("escura"),
  // que só aparece no filtro "Escuro" (marinho, azul e verde; nada de preto).
  fontes: [
    { id: 'classica', nome: 'Classic', ft: 'Montserrat, Arial, sans-serif', fx: 'Montserrat, Arial, sans-serif' },
    { id: 'forte', nome: 'Bold', ft: 'Oswald, "Arial Narrow", sans-serif', fx: 'Lato, Arial, sans-serif' },
    { id: 'elegante', nome: 'Serif', ft: '"Playfair Display", Georgia, serif', fx: 'Lato, Arial, sans-serif' },
    { id: 'editorial', nome: 'Editorial', ft: '"Cormorant Garamond", Georgia, serif', fx: 'Montserrat, Arial, sans-serif' },
    { id: 'moderna', nome: 'Modern', ft: 'Raleway, Arial, sans-serif', fx: '"Open Sans", Arial, sans-serif' },
    { id: 'suave', nome: 'Soft', ft: 'Nunito, Arial, sans-serif', fx: 'Nunito, Arial, sans-serif' },
    { id: 'grotesk', nome: 'Grotesk', ft: '"Space Grotesk", Arial, sans-serif', fx: 'Inter, Arial, sans-serif' },
    { id: 'mono', nome: 'Mono', ft: '"IBM Plex Mono", "Courier New", monospace', fx: '"IBM Plex Sans", Arial, sans-serif' },
    { id: 'display', nome: 'Display', ft: '"DM Serif Display", Georgia, serif', fx: 'Lato, Arial, sans-serif' },
    { id: 'compacta', nome: 'Compact', ft: '"Roboto Condensed", "Arial Narrow", sans-serif', fx: 'Roboto, Arial, sans-serif' }
  ],
  // papel = fundo da página, tinta = texto, painel = blocos coloridos, dest = destaque
  paletas: [
    // Claras com painel em tom suave (padrão dos modelos com bloco de cor)
    { id: 'ceu', nome: 'Azul Claro', papel: '#ffffff', tinta: '#1d2a3a', suave: '#56606d', painel: '#dceaf3', painelTinta: '#12324d', dest: '#0082A0' },
    { id: 'areia-clara', nome: 'Areia Clara', papel: '#fffdf9', tinta: '#2b2520', suave: '#6b6058', painel: '#efe5d8', painelTinta: '#3a2f25', dest: '#8a6d4f' },
    { id: 'nevoa', nome: 'Névoa', papel: '#ffffff', tinta: '#1d2a3a', suave: '#59636f', painel: '#e7ecf2', painelTinta: '#1d2a3a', dest: '#b08d57' },
    { id: 'salvia', nome: 'Sálvia', papel: '#ffffff', tinta: '#1f2d27', suave: '#58665f', painel: '#e2eee7', painelTinta: '#1f3d33', dest: '#3f9a7f' },
    { id: 'rosa', nome: 'Rosé', papel: '#fffdfc', tinta: '#2d2226', suave: '#6c5e63', painel: '#f6e4e6', painelTinta: '#4a2a33', dest: '#c0587a' },
    { id: 'vab', nome: 'Azul Vida a Bordo', papel: '#ffffff', tinta: '#1f2a37', suave: '#56606d', painel: '#002445', painelTinta: '#ffffff', dest: '#0082A0' },
    { id: 'perola', nome: 'Branco Pérola', papel: '#fbfaf7', tinta: '#1d2433', suave: '#5d6472', painel: '#1f3a5f', painelTinta: '#ffffff', dest: '#1f3a5f' },
    { id: 'gelo', nome: 'Prata Gelo', papel: '#f3f5f8', tinta: '#1d2633', suave: '#5a6573', painel: '#3d5a80', painelTinta: '#ffffff', dest: '#3d5a80' },
    { id: 'areia', nome: 'Areia', papel: '#f7f2eb', tinta: '#2b2520', suave: '#6b6058', painel: '#BAA28C', painelTinta: '#2b2520', dest: '#8a6d4f' },
    { id: 'oceano', nome: 'Azul Céu', papel: '#f4f8fb', tinta: '#16283a', suave: '#536577', painel: '#0f4c75', painelTinta: '#ffffff', dest: '#1b8ab5' },
    { id: 'coral', nome: 'Marfim e Vermelho', papel: '#fffdf8', tinta: '#262a33', suave: '#626772', painel: '#2d3142', painelTinta: '#ffffff', dest: '#c8453b' },
    { id: 'menta', nome: 'Menta do Mar', papel: '#f4f9f6', tinta: '#1c2d27', suave: '#55665f', painel: '#2f6f5e', painelTinta: '#ffffff', dest: '#3f9a7f' },
    { id: 'marinho-claro', nome: 'Azul Marinho', papel: '#ffffff', tinta: '#1d2433', suave: '#59606c', painel: '#14213d', painelTinta: '#ffffff', dest: '#d4b06a' },
    { id: 'ingles', nome: 'Verde Inglês', papel: '#ffffff', tinta: '#1d2a24', suave: '#5a665f', painel: '#1f3d33', painelTinta: '#f3efe4', dest: '#a8874f' },
    { id: 'grafite', nome: 'Grafite', papel: '#ffffff', tinta: '#202326', suave: '#5f656b', painel: '#2b2f33', painelTinta: '#ffffff', dest: '#4aa8e0' },
    { id: 'dourado', nome: 'Marinho e Dourado', papel: '#ffffff', tinta: '#1f2a37', suave: '#5b6470', painel: '#002445', painelTinta: '#ffffff', dest: '#b08d57' },
    { id: 'bordo', nome: 'Bordô', papel: '#fffdfb', tinta: '#2a1d20', suave: '#6a5a5d', painel: '#4a1626', painelTinta: '#ffffff', dest: '#d9a441' },
    { id: 'noite', nome: 'Preto Noite (escuro)', papel: '#161a20', tinta: '#e9ecf0', suave: '#a7afb9', painel: '#0d1014', painelTinta: '#e9ecf0', dest: '#e0574f' },
    { id: 'marinho', nome: 'Marinho (escuro)', papel: '#002445', tinta: '#eef2f6', suave: '#aab9c9', painel: '#001a33', painelTinta: '#ffffff', dest: '#BAA28C' },
    { id: 'teal', nome: 'Oceano Profundo (escuro)', papel: '#0f2a30', tinta: '#e6f0f1', suave: '#9fb9bd', painel: '#0a1d21', painelTinta: '#e6f0f1', dest: '#f0a35e' }
  ],
  destaques: ['#E8C26A', '#F4A259', '#F26C4F', '#E5484D', '#E86FA6', '#7C5CFF', '#2F6FA3', '#0082A0', '#5AC8FA', '#1FA2A6', '#2E9E6B', '#AB8946', '#BAA28C', '#111111'],

  // Por departamento: cargos, certificados e habilidades (como vão no CV, em inglês).
  departamentos: {
    deck: {
      nome: 'Deck',
      cargos: ['Junior Deckhand', 'Deckhand', 'Lead Deckhand', 'Bosun', 'Deck/Engineer', 'Deck/Stew', 'Tender Driver', 'Watersports Instructor', 'Dive Instructor', '3rd Officer', '2nd Officer', 'Chief Officer', 'Mate', 'Captain', 'Relief Captain'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD (Designated Security Duties)', 'RYA Powerboat Level 2', 'RYA Personal Watercraft (PWC)', 'RYA VHF/SRC', 'Yachtmaster Coastal', 'Yachtmaster Offshore', 'GMDSS GOC', 'ECDIS', 'Advanced Fire Fighting', 'Medical First Aid'],
      todosCertificados: ['RYA Day Skipper', 'Yachtmaster Ocean', 'RYA Powerboat Instructor', 'RYA PWC Instructor', 'OOW (Yachts <3000 GT)', 'Chief Mate (Yachts <3000 GT)', 'Master (Yachts <500 GT)', 'Master (Yachts <3000 GT)', 'HELM (Operational)', 'HELM (Management)', 'GMDSS ROC', 'Medical Care', 'Ship Security Officer', 'PADI Open Water', 'PADI Advanced Open Water', 'PADI Rescue Diver', 'PADI Divemaster', 'PADI Instructor', 'Flybridge / Seabob training', 'Kitesurf Instructor', 'Wakeboard / Waterski Instructor'],
      habilidades: ['Tender driving', 'Jet tender', 'Chase boat', 'Mooring and anchoring', 'Line handling and splicing', 'Washdowns', 'Teak care', 'Varnishing', 'Paintwork (Awlgrip)', 'Polishing and detailing', 'Gelcoat and fibreglass repair', 'Crane operations', 'Watersports', 'Seabob', 'Wakeboard and waterski', 'Diving operations', 'Fishing', 'Beach set-ups', 'Navigation and watchkeeping', 'Passage planning', 'Radar / ARPA', 'ECDIS', 'GMDSS', 'LSA / FFE maintenance', 'Safety drills', 'ISM / ISPS / MLC', 'Helicopter operations', 'Tender and toys maintenance', 'Crew management', 'Charter operations', 'Refit and new build']
    },
    engenharia: {
      nome: 'Engineering',
      cargos: ['Junior Engineer', 'Motorman', 'Deck/Engineer', '3rd Engineer', '2nd Engineer', 'Sole Engineer', 'Chief Engineer', 'Relief Chief Engineer', 'ETO', 'AV/IT Officer', 'Project Engineer'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD (Designated Security Duties)', 'AEC 1', 'AEC 2', 'MEOL (Yacht)', 'Y4', 'Y3', 'Advanced Fire Fighting', 'Medical First Aid'],
      todosCertificados: ['MEOL', 'Y2', 'Y1', 'SV EOOW', 'SV Chief Engineer 3000 kW', 'SV Chief Engineer 9000 kW', 'EOOW III/1 Unlimited', '2nd Engineer III/2 Unlimited', 'Chief Engineer III/2 Unlimited', 'ETO III/6', 'High Voltage (Operational)', 'High Voltage (Management)', 'Engine Room Resource Management', 'HELM (Operational)', 'HELM (Management)', 'Fast Rescue Boat', 'Ship Security Officer', 'Marine Engineering Appreciation', 'Workshop Skills', 'RYA Powerboat Level 2', 'RYA VHF/SRC'],
      habilidades: ['MTU', 'Caterpillar', 'MAN', 'Cummins', 'Generators', 'Northern Lights', 'Kohler', 'Shafts and gearboxes', 'Stabilisers', 'Watermakers', 'Sewage treatment', 'HVAC and refrigeration', 'Hydraulics', 'Fuel and oil separators', 'Electrical systems', 'PLC and automation', 'Alarm and monitoring (AMS)', 'Fire suppression (Hi-Fog)', 'AV/IT and networks', 'VSAT', 'Tenders and toys maintenance', 'Welding and fabrication', 'Planned maintenance (IDEA, AMOS, Triton)', 'Spare parts ordering and budgets', 'Class and flag surveys', 'Dry dock and refit', 'New build']
    },
    interior: {
      nome: 'Interior',
      cargos: ['Junior Stewardess', 'Junior Steward', 'Stewardess', 'Steward', '3rd Stewardess', '2nd Stewardess', 'Chief Stewardess', 'Head of Housekeeping', 'Head of Service', 'Interior Manager', 'Purser', 'Butler', 'Housekeeper', 'Laundry Stewardess', 'Spa / Beauty Therapist', 'Nanny'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD (Designated Security Duties)', 'Food Hygiene Level 2', 'Crowd Management', 'GUEST Interior course', 'Silver Service course', 'WSET Level 1', 'WSET Level 2', 'Barista course', 'Medical First Aid'],
      todosCertificados: ['Crisis Management and Human Behaviour', 'WSET Level 3', 'Mixology / Cocktail course', 'Housekeeping course', 'Butler course', 'Flower arranging course', 'Massage therapy diploma', 'Beauty therapy diploma', 'Paediatric First Aid', 'Childcare qualification', 'Purser course', 'PADI Open Water'],
      habilidades: ['Silver service', 'Plated service', 'Family style', 'Buffet', 'Butler service', 'Table settings and tablescapes', 'Napkin folding', 'Theme nights and events', 'Turndown service', 'Cabin detailing', 'Surface care (marble, wood, leather)', 'Wardrobe and valet', 'Laundry and pressing', 'Stain removal', 'Sewing and mending', 'Wine and champagne service', 'Cocktails and mixology', 'Barista and latte art', 'Cigar service', 'Flower arranging', 'Massage', 'Hair and nails', 'Provisioning', 'Inventory', 'Budgets and accounts', 'Uniforms', 'Crew rotas', 'Interior SOPs', 'Crew travel and logistics', 'Guest preference sheets', 'Childcare', 'Crew cooking', 'Deck assist', 'Discretion']
    },
    galley: {
      nome: 'Galley',
      cargos: ['Crew Chef', 'Sole Chef', 'Chef de Partie', 'Pastry Chef', 'Sous Chef', 'Head Chef', 'Executive Chef', 'Cook / Stewardess', 'Galley Hand'],
      certificados: ['STCW Basic Safety', 'ENG1 Medical', 'PDSD (Designated Security Duties)', 'Food Hygiene Level 2', 'Food Hygiene Level 3', "Ship's Cook Certificate", 'Culinary diploma', 'Medical First Aid'],
      todosCertificados: ['Food Hygiene Level 4', 'HACCP Level 3', 'Allergen awareness', 'Pastry diploma', 'WSET Level 2', 'Nutrition course'],
      habilidades: ['Mediterranean', 'French', 'Italian', 'Asian', 'Japanese and sushi', 'Middle Eastern', 'Brazilian', 'Plant-based and vegan', 'Gluten-free and allergies', 'Healthy and keto', 'Pastry and baking', 'Bread', 'Fine dining', 'Canapés', 'BBQ', 'Crew meals', 'Menu planning', 'Provisioning abroad', 'Galley budget', 'Food safety and HACCP', 'Inventory', 'Galley hygiene']
    }
  },
  // Certificados que valem para qualquer área (sugestões ao digitar o nome do certificado).
  certificadosGerais: ['STCW Basic Safety', 'STCW Refresher', 'ENG1 Medical', 'PSA (Security Awareness)', 'PDSD (Designated Security Duties)', 'Proficiency in Survival Craft (PSCRB)', 'Advanced Fire Fighting', 'Medical First Aid', 'Crowd Management', 'Food Hygiene Level 2', 'RYA Powerboat Level 2', 'RYA VHF/SRC'],
  idiomasLista: ['English', 'Portuguese', 'Spanish', 'French', 'Italian', 'German', 'Dutch', 'Greek', 'Croatian', 'Russian', 'Ukrainian', 'Polish', 'Turkish', 'Arabic', 'Hebrew', 'Swedish', 'Norwegian', 'Danish', 'Afrikaans', 'Chinese (Mandarin)', 'Japanese', 'Korean', 'Hindi', 'Tagalog'],
  nacionalidades: ['Brazilian', 'Portuguese', 'Argentinian', 'Chilean', 'Colombian', 'Mexican', 'Uruguayan', 'Paraguayan', 'Peruvian', 'Venezuelan', 'American', 'Canadian', 'British', 'Irish', 'Spanish', 'Italian', 'French', 'German', 'Dutch', 'Belgian', 'Swiss', 'Austrian', 'Greek', 'Croatian', 'Montenegrin', 'Maltese', 'Polish', 'Czech', 'Slovak', 'Hungarian', 'Romanian', 'Bulgarian', 'Serbian', 'Slovenian', 'Estonian', 'Latvian', 'Lithuanian', 'Finnish', 'Swedish', 'Norwegian', 'Danish', 'Russian', 'Ukrainian', 'Turkish', 'South African', 'Australian', 'New Zealander', 'Filipino', 'Indian', 'Japanese'],

  // Opções que vão para o CV (em inglês)
  disponibilidade: ['Immediately', "2 weeks' notice", '1 month', '2 months'],
  tamanhos: ['Any size', 'Up to 30 m', '30–50 m', '50–70 m', '70–100 m', '100 m+'],
  usos: ['Private', 'Charter', 'Private & Charter'],
  contratos: ['Permanent', 'Rotation', 'Seasonal', 'Temporary / Relief', 'Freelance / Daywork'],
  fumante: ['Non-smoker', 'Smoker'],
  tatuagens: ['No tattoos', 'No visible tattoos', 'Visible tattoos'],
  vistos: ['US B1/B2', 'US C1/D', 'Schengen', 'EU passport', 'UK passport', 'Australian visa', 'Other'],
  niveis: ['Native', 'Fluent', 'Good', 'Basic'],
  tiposBarco: ['M/Y', 'S/Y', 'Explorer', 'Catamaran', 'Support yacht'],
  saidas: ['End of contract', 'End of season', 'Yacht sold', 'Yacht in refit', 'Relief finished', 'Career progression', 'Personal reasons', 'Other'],
  meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],

  // Dicas de cada parte (para a Bárbara revisar).
  dicas: {
    modelo: 'Na dúvida, fique com o modelo Assinatura e cores claras: é o que a gente usa nos CVs que monta. Fundo escuro chama atenção, mas gasta mais tinta se o capitão imprimir.',
    sobre: 'Escreva de 2 a 3 linhas: sua experiência, tamanho dos barcos e o que você oferece a bordo. Foto no padrão de Yacht: cabeça e ombros, sorriso, bem arrumada ou de uniforme.',
    dados: 'Não coloque número de passaporte nem de certificados: o CV passa por muitas mãos. Os Yachts pedem o visto americano B1/B2.',
    certificados: 'Coloque a validade quando tiver: o capitão confere STCW e ENG1 primeiro.',
    iates: 'A ordem do mais recente para o mais antigo é feita sozinha. De 3 a 6 linhas por barco, com números: hóspedes, tripulação, tamanho do tender, milhas. Não invente nada.',
    outras: 'Navios, hotéis, restaurantes, cruzeiros: seja breve e mostre o que serve a bordo (atendimento, discrição, atenção aos detalhes, apresentação, higiene).',
    referencias: 'Cartas de referência são obrigatórias nos Yachts e precisam ser bem escritas. Peça autorização antes de colocar o contato de alguém.',
    area: 'Escolha a área da vaga que você quer. Quem está começando costuma entrar como Junior Stewardess, Deckhand ou Crew Chef.',
    procura: 'Seja realista no cargo: comece pela posição de entrada da sua área. Aceitar vários tipos de contrato aumenta as chances.',
    contato: 'Coloque o WhatsApp com o código do país (+55) e um e-mail profissional, com o seu nome. Confira se não tem erro: é por aqui que o capitão vai te chamar.',
    habilidades: 'Marque só o que você realmente sabe fazer. Na entrevista e no trial perguntam sobre cada uma.',
    formacao: 'Coloque a formação principal e cursos que ajudam a bordo: hotelaria, gastronomia, idiomas, mergulho.',
    hobbies: 'Uma linha basta. Esportes e atividades em equipe contam pontos: mostram que você convive bem em espaço pequeno.',
    organizar: 'O capitão lê o CV em poucos segundos: deixe a experiência e os certificados bem à vista e esconda o que não ajuda.'
  },

  // Seções do CV: título padrão e lugar quando o modelo tem coluna lateral.
  secoes: {
    resumo: { nome: 'Resumo', titulo: 'About me', area: 'lado' },
    contato: { nome: 'Contato', titulo: 'Contact', area: 'lado' },
    procura: { nome: 'O que procura', titulo: 'Looking for', area: 'lado' },
    dados: { nome: 'Dados pessoais', titulo: 'Personal details', area: 'lado' },
    vistos: { nome: 'Vistos', titulo: 'Visas', area: 'lado' },
    idiomas: { nome: 'Idiomas', titulo: 'Languages', area: 'lado' },
    certificados: { nome: 'Certificados', titulo: 'Certificates & Qualifications', area: 'lado' },
    habilidades: { nome: 'Habilidades', titulo: 'Skills', area: 'lado' },
    hobbies: { nome: 'Hobbies', titulo: 'Hobbies', area: 'lado' },
    iates: { nome: 'Experiência em Yachts', titulo: 'Yacht Experience', area: 'principal' },
    outras: { nome: 'Outras experiências', titulo: 'Other Experience', area: 'principal' },
    formacao: { nome: 'Formação', titulo: 'Education', area: 'principal' },
    referencias: { nome: 'Referências', titulo: 'References', area: 'principal' }
  },
  ordem: ['resumo', 'contato', 'iates', 'outras', 'procura', 'dados', 'vistos', 'idiomas', 'certificados', 'habilidades', 'formacao', 'referencias', 'hobbies'],

  // Exemplo fictício para a prévia não começar vazia.
  exemplo: {
    pessoal: { nome: 'Sofia Almeida', cargo: 'Junior Stewardess', cargo2: '', local: 'Antibes, France', disp: 'Immediately', dispData: '', departamento: 'interior',
      resumo: 'Warm and detail-oriented hospitality professional with experience in fine dining and luxury hotels. Discreet, organised and used to high guest standards.', foto: '' },
    procura: { cargo: 'Stewardess', tamanho: '40–70 m'.replace('40', '50'), uso: 'Private & Charter', contratos: ['Permanent', 'Seasonal'], salario: '' },
    contato: { telefone: '+55 11 90000 0000', email: 'sofia.almeida@email.com', social: '' },
    dados: { nascimento: '1998-03-15', nacionalidade: 'Brazilian', passaporte2: '', fumante: 'Non-smoker', tatuagens: 'No visible tattoos', seaman: '', cnh: '' },
    vistos: [{ tipo: 'US B1/B2', outro: '', mes: 'Jun', ano: '2034' }, { tipo: 'Schengen', outro: '', mes: '', ano: '' }],
    idiomas: [{ idioma: 'Portuguese', nivel: 'Native' }, { idioma: 'English', nivel: 'Fluent' }, { idioma: 'Spanish', nivel: 'Good' }],
    certificados: [{ nome: 'STCW Basic Safety', mes: 'Mar', ano: '2030' }, { nome: 'ENG1 Medical', mes: 'Jan', ano: '2028' }, { nome: 'Food Hygiene Level 2', mes: '', ano: '' }],
    iates: [{ tipo: 'M/Y', nome: 'Example', nda: false, tamanho: '45', unidade: 'm', cargo: 'Junior Stewardess', contrato: 'Seasonal', mesIni: 'May', anoIni: '2025', mesFim: 'Oct', anoFim: '2025', atual: false, area: 'West Med', hospedes: '10 guests, 9 crew', motores: '', topicos: 'Guest cabin housekeeping and turndown service\nBreakfast, lunch and dinner service\nGuest laundry, pressing and folding\nInterior detailing to five-star standards', saida: 'End of season' }],
    trabalhos: [
      { cargo: 'Waitress', empresa: 'Fine Dining Restaurant', local: 'São Paulo, Brazil', mesIni: 'Jan', anoIni: '2023', mesFim: 'Apr', anoFim: '2025', atual: false, topicos: 'Table and wine service for a discerning clientele\nTeamwork in a fast-paced, high-volume service' },
      { cargo: 'Receptionist', empresa: 'Luxury Hotel', local: 'Rio de Janeiro, Brazil', mesIni: 'Mar', anoIni: '2021', mesFim: 'Dec', anoFim: '2022', atual: false, topicos: 'Welcomed international guests at the front desk\nHandled special requests with discretion' }
    ],
    habilidades: ['Guest service', 'Silver service', 'Housekeeping', 'Wine service'], outrasHab: '',
    formacao: [{ anos: '2016 – 2019', escola: 'Example University', curso: 'Hospitality Management' }],
    referencias: [], referenciasPedido: true,
    hobbies: 'Swimming\nYoga\nTravelling'
  }
};
