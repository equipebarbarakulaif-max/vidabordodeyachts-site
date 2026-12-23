/* Montador de CV de Yacht: formulário em etapas + prévia ao vivo com marca d'água. Tudo fica salvo só neste navegador. */
(function () {
  'use strict';
  var M = window.MONTADOR;
  var CHAVE = 'vab-montador-cv-v2';
  var A4 = 1123;

  function clonar(o) { return JSON.parse(JSON.stringify(o)); }
  function novoEstado() {
    var s = clonar(M.exemplo);
    s.exemplo = true;
    s.visual = { layout: 'assinatura', fonte: 'classica', paleta: 'vab', destaque: '', foto: 'circulo', fotoTam: 140, tamanho: 1, espaco: 1, titMaiusc: true, nomeMaiusc: true };
    s.ordem = M.ordem.slice();
    s.ocultas = [];
    s.titulos = {};
    s.areas = {};
    return s;
  }
  var S;
  try { S = JSON.parse(localStorage.getItem(CHAVE)) || novoEstado(); } catch (e) { S = novoEstado(); }
  var etapaAtual = 0;
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* foto grande demais: segue sem salvar */ } }

  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function achar(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return lista[0]; }
  function dep() { return M.departamentos[S.pessoal.departamento] || M.departamentos.interior; }

  /* ---------- Prévia do CV ---------- */
  var ICONES = {
    email: '<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zM4 7v.5l8 5.5 8-5.5V7zm0 2.9V17h16V9.9l-8 5.5z"/></svg>',
    tel: '<svg viewBox="0 0 24 24"><path d="M6.6 2.5 9.8 6 8 8.7c1.2 2.7 3.6 5.1 6.3 6.3l2.7-1.8 3.5 3.2-2 3.6C11 19.8 4.2 13 3 4.5z"/></svg>',
    local: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
    disp: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1 5v6l5 3 1-1.7-4-2.3V7z"/></svg>',
    nasc: '<svg viewBox="0 0 24 24"><path d="M3 5h18v16H3zm2 6v8h14v-8zM7 2h2v4H7zm8 0h2v4h-2z"/></svg>',
    nac: '<svg viewBox="0 0 24 24"><path d="M5 2h2v20H5zm3 1h12l-2.5 4.5L20 12H8z"/></svg>'
  };
  function idade(iso) {
    var d = new Date(iso + 'T12:00:00'); if (isNaN(d)) return '';
    var h = new Date(), a = h.getFullYear() - d.getFullYear();
    if (h.getMonth() < d.getMonth() || (h.getMonth() === d.getMonth() && h.getDate() < d.getDate())) a--;
    return a;
  }
  function dataBR(iso) { var p = String(iso).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso; }
  function linhasContato() {
    var p = S.pessoal, l = [];
    if (p.email) l.push(['email', esc(p.email)]);
    if (p.telefone) l.push(['tel', esc(p.telefone)]);
    if (p.local) l.push(['local', esc(p.local)]);
    if (p.disponibilidade) l.push(['disp', 'Availability: ' + esc(p.disponibilidade)]);
    if (p.nascimento) l.push(['nasc', 'DOB: ' + dataBR(p.nascimento) + ' (' + idade(p.nascimento) + 'y)']);
    if (p.nacionalidade) l.push(['nac', esc(p.nacionalidade)]);
    return l.map(function (x) { return '<li>' + ICONES[x[0]] + '<span>' + x[1] + '</span></li>'; }).join('');
  }
  function titulo(id) { return esc(S.titulos[id] || M.secoes[id].titulo); }
  function itensSimples(lista) {
    var v = lista.filter(function (x) { return x.nome; });
    if (!v.length) return '';
    return '<ul class="itens">' + v.map(function (x) { return '<li>' + esc(x.nome) + (x.obs ? ' <small>(' + esc(x.obs) + ')</small>' : '') + '</li>'; }).join('') + '</ul>';
  }
  function corpoSecao(id) {
    switch (id) {
      case 'resumo': return S.pessoal.resumo ? '<p class="resumo">' + esc(S.pessoal.resumo) + '</p>' : '';
      case 'contato': var c = linhasContato(); return c ? '<ul class="contato">' + c + '</ul>' : '';
      case 'vistos': return itensSimples(S.vistos);
      case 'certificados': return itensSimples(S.certificados);
      case 'idiomas':
        var i = S.idiomas.filter(function (x) { return x.idioma; });
        return i.length ? '<ul class="itens">' + i.map(function (x) { return '<li>' + esc(x.idioma) + (x.nivel ? ' <small>(' + esc(x.nivel) + ')</small>' : '') + '</li>'; }).join('') + '</ul>' : '';
      case 'habilidades':
        return S.habilidades.length ? '<ul class="itens">' + S.habilidades.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '';
      case 'hobbies': return S.hobbies ? '<p class="resumo">' + esc(S.hobbies) + '</p>' : '';
      case 'experiencia':
        return S.experiencias.filter(function (e) { return e.cargo || e.empresa; }).map(function (e) {
          var partes = [e.cargo, e.empresa, e.detalhe, e.local].filter(Boolean).map(esc).join(' | ');
          var datas = [e.inicio, e.fim].filter(Boolean).join(' – ');
          var tops = String(e.topicos || '').split('\n').map(function (t) { return t.trim(); }).filter(Boolean);
          return '<div class="exp"><div class="exp-tit">' + partes + (datas ? ' | <span class="data">' + esc(datas) + '</span>' : '') + '</div>' +
            (tops.length ? '<ul>' + tops.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
        }).join('');
      case 'formacao':
        var f = S.formacao.filter(function (x) { return x.curso; });
        return f.length ? '<ul class="itens">' + f.map(function (x) { return '<li><b>' + esc(x.curso) + '</b>' + (x.escola ? ' · ' + esc(x.escola) : '') + (x.ano ? ' <small>(' + esc(x.ano) + ')</small>' : '') + '</li>'; }).join('') + '</ul>' : '';
      case 'referencias':
        if (S.referenciasPedido) return '<p class="resumo">Available on request.</p>';
        var r = S.referencias.filter(function (x) { return x.nome; });
        return r.length ? '<ul class="itens">' + r.map(function (x) { return '<li><b>' + esc(x.nome) + '</b>' + (x.cargo ? ' · ' + esc(x.cargo) : '') + (x.contato ? '<br><small>' + esc(x.contato) + '</small>' : '') + '</li>'; }).join('') + '</ul>' : '';
    }
    return '';
  }
  function variaveis(v) {
    var pal = achar(M.paletas, v.paleta), fon = achar(M.fontes, v.fonte);
    return '--papel:' + pal.papel + ';--tinta:' + pal.tinta + ';--suave:' + pal.suave + ';--painel:' + pal.painel + ';--painel-tinta:' + pal.painelTinta +
      ';--dest:' + (v.destaque || pal.dest) + ';--ft:' + fon.ft + ';--fx:' + fon.fx + ';--esc:' + v.tamanho + ';--esp:' + v.espaco + ';--foto:' + v.fotoTam + 'px';
  }
  function htmlCV(v) {
    var lay = achar(M.layouts, v.layout);
    var contatoTopo = !lay.lado || lay.contatoTopo;
    var lado = '', principal = '';
    S.ordem.forEach(function (id) {
      if (S.ocultas.indexOf(id) >= 0) return;
      if (id === 'contato' && contatoTopo) return;
      var corpo = corpoSecao(id); if (!corpo) return;
      var bloco = '<div class="sec sec-' + id + '"><h2>' + titulo(id) + '</h2>' + corpo + '</div>';
      var area = S.areas[id] || M.secoes[id].area;
      if (lay.lado && area === 'lado') lado += bloco; else principal += bloco;
    });
    var p = S.pessoal;
    var foto = p.foto ? '<img src="' + p.foto + '" alt="">' : '<span class="sem"></span>';
    var topoContato = (contatoTopo && S.ocultas.indexOf('contato') < 0) ? '<ul class="contato-topo">' + linhasContato() + '</ul>' : '';
    var cls = 'cv L-' + lay.id + ' foto-' + v.foto + (v.titMaiusc ? ' tit-maiusc' : '') + (v.nomeMaiusc ? ' nome-maiusc' : '');
    return '<div class="' + cls + '" style="' + esc(variaveis(v)) + '">' +
      '<div class="cv-foto">' + foto + '</div>' +
      '<div class="cv-nome"><h1 class="nome">' + esc(p.nome || 'Your Name') + '</h1>' + (p.cargo ? '<div class="cargo">' + esc(p.cargo) + '</div>' : '') + topoContato + '</div>' +
      (lay.lado ? '<div class="cv-lado">' + lado + '</div>' : '') +
      '<div class="cv-principal">' + principal + '</div></div>';
  }

  var moldura = $('moldura'), escala = $('escala'), cvBox = $('cv');
  function desenhar() {
    cvBox.innerHTML = htmlCV(S.visual);
    var cv = cvBox.firstChild;
    cv.style.minHeight = A4 + 'px';
    var paginas = Math.max(1, Math.ceil((cv.scrollHeight - 4) / A4));
    cv.style.minHeight = (paginas * A4) + 'px';
    var q = '';
    for (var i = 1; i < paginas; i++) q += '<div class="quebra" style="top:' + (i * A4) + 'px"><span>página ' + (i + 1) + '</span></div>';
    $('quebras').innerHTML = q;
    $('paginas').textContent = paginas + (paginas > 1 ? ' páginas' : ' página');
    ajustarEscala();
    if (etapas[etapaAtual].id === 'visual') miniaturas();
  }
  function ajustarEscala() {
    var cv = cvBox.firstChild; if (!cv) return;
    var k = moldura.clientWidth / 794;
    escala.style.transform = 'scale(' + k + ')';
    moldura.style.height = (cv.offsetHeight * k) + 'px';
  }
  window.addEventListener('resize', ajustarEscala);

  var tMini;
  function miniaturas() {
    clearTimeout(tMini);
    tMini = setTimeout(function () {
      document.querySelectorAll('[data-mini]').forEach(function (el) {
        var v = clonar(S.visual); v.layout = el.getAttribute('data-mini');
        el.innerHTML = htmlCV(v);
      });
    }, 60);
  }

  /* ---------- Campos do formulário ---------- */
  function campo(rotulo, caminho, opc) {
    opc = opc || {};
    var id = 'f-' + caminho.replace(/\W/g, '-');
    var valor = ler(caminho);
    var lista = opc.lista ? ' list="' + id + '-l"><datalist id="' + id + '-l">' + opc.lista.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist' : '';
    var entrada = opc.area
      ? '<textarea id="' + id + '" data-c="' + caminho + '" rows="' + (opc.linhas || 4) + '"' + (opc.max ? ' maxlength="' + opc.max + '"' : '') + ' placeholder="' + esc(opc.ph || '') + '">' + esc(valor) + '</textarea>'
      : '<input id="' + id + '" type="' + (opc.tipo || 'text') + '" data-c="' + caminho + '" value="' + esc(valor) + '" placeholder="' + esc(opc.ph || '') + '"' + (opc.auto ? ' autocomplete="' + opc.auto + '"' : '') + lista + '>';
    return '<div class="campo"><label for="' + id + '">' + rotulo + (opc.opcional ? ' <i>(opcional)</i>' : '') + '</label>' + entrada + (opc.ajuda ? '<small>' + opc.ajuda + '</small>' : '') + '</div>';
  }
  function ler(c) { return c.split('.').reduce(function (o, k) { return o == null ? '' : o[k]; }, S); }
  function gravar(c, v) {
    var k = c.split('.'), o = S;
    for (var i = 0; i < k.length - 1; i++) o = o[k[i]];
    o[k[k.length - 1]] = v;
  }
  function dica(id) { return M.dicas[id] ? '<div class="dica"><b>Dica da equipe</b><p>' + M.dicas[id] + '</p></div>' : ''; }
  function chips(lista, acao, marcados) {
    return '<div class="chips">' + lista.map(function (x) {
      var on = marcados && marcados.indexOf(x) >= 0;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-' + acao + '="' + esc(x) + '">' + (on ? '✓ ' : '+ ') + esc(x) + '</button>';
    }).join('') + '</div>';
  }

  // Lista repetível (vistos, certificados, experiências...)
  function repetidor(nome, campos, rotuloItem, vazio) {
    var lista = S[nome];
    var html = lista.map(function (item, i) {
      return '<fieldset class="item"><legend>' + rotuloItem + ' ' + (i + 1) + '</legend>' +
        campos.map(function (c) { return campo(c.r, nome + '.' + i + '.' + c.k, c); }).join('') +
        '<div class="item-acoes">' +
        '<button type="button" class="mini-btn" data-mover="' + nome + ':' + i + ':-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="Subir ' + rotuloItem + ' ' + (i + 1) + '">↑ Subir</button>' +
        '<button type="button" class="mini-btn" data-mover="' + nome + ':' + i + ':1"' + (i === lista.length - 1 ? ' disabled' : '') + ' aria-label="Descer ' + rotuloItem + ' ' + (i + 1) + '">↓ Descer</button>' +
        '<button type="button" class="mini-btn perigo" data-remover="' + nome + ':' + i + '">Remover</button></div></fieldset>';
    }).join('');
    return html + '<button type="button" class="btn sec add" data-adicionar="' + nome + '">+ Adicionar ' + vazio + '</button>';
  }
  var MODELOS_ITEM = {
    vistos: { nome: '', obs: '' }, certificados: { nome: '', obs: '' },
    experiencias: { cargo: '', empresa: '', detalhe: '', local: '', inicio: '', fim: '', topicos: '' },
    formacao: { curso: '', escola: '', ano: '' }, idiomas: { idioma: '', nivel: 'Intermediate' },
    referencias: { nome: '', cargo: '', contato: '' }
  };

  /* ---------- Etapas ---------- */
  var etapas = [
    { id: 'visual', nome: 'Visual', html: function () {
      var v = S.visual;
      var lay = '<div class="grade-modelos">' + M.layouts.map(function (l) {
        var on = v.layout === l.id;
        return '<button type="button" class="modelo' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-layout="' + l.id + '"><span class="mini-moldura"><span class="mini" data-mini="' + l.id + '"></span></span><b>' + l.nome + '</b><small>' + l.desc + '</small></button>';
      }).join('') + '</div>';
      var fon = '<div class="grade-fontes">' + M.fontes.map(function (f) {
        var on = v.fonte === f.id;
        return '<button type="button" class="fonte' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-fonte="' + f.id + '"><span style="font-family:' + esc(f.ft) + '">Aa</span>' + f.nome + '</button>';
      }).join('') + '</div>';
      var pal = '<div class="grade-paletas">' + M.paletas.map(function (p) {
        var on = v.paleta === p.id;
        return '<button type="button" class="paleta' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-paleta="' + p.id + '"><span class="bola" style="background:linear-gradient(135deg,' + p.papel + ' 50%,' + p.painel + ' 50%);box-shadow:inset 0 0 0 4px ' + p.dest + '"></span>' + p.nome + '</button>';
      }).join('') + '</div>';
      var dests = '<div class="bolinhas"><button type="button" class="bolinha auto' + (!v.destaque ? ' on' : '') + '" data-destaque="" aria-label="Cor de destaque da paleta">A</button>' +
        M.destaques.map(function (c) { return '<button type="button" class="bolinha' + (v.destaque === c ? ' on' : '') + '" style="background:' + c + '" data-destaque="' + c + '" aria-label="Destaque ' + c + '"></button>'; }).join('') +
        '<label class="bolinha livre" title="Escolher outra cor"><span class="sr">Escolher outra cor de destaque</span><input type="color" id="cor-livre" value="' + (v.destaque || '#0082a0') + '"></label></div>';
      function opcoes(nome, chave, lista) {
        return '<div class="segmento" role="group" aria-label="' + nome + '">' + lista.map(function (o) {
          var on = String(v[chave]) === String(o[0]);
          return '<button type="button" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '" data-ajuste="' + chave + ':' + o[0] + '">' + o[1] + '</button>';
        }).join('') + '</div>';
      }
      return '<h2>Escolha o visual</h2>' + dica('visual') +
        '<h3>Modelo</h3>' + lay +
        '<h3>Letra</h3>' + fon +
        '<h3>Cores</h3><p class="leve">Escolha a paleta e, se quiser, troque a cor de destaque.</p>' + pal + dests +
        '<h3>Foto</h3>' + opcoes('Formato da foto', 'foto', [['circulo', 'Redonda'], ['arredondada', 'Cantos suaves'], ['quadrada', 'Quadrada'], ['nenhuma', 'Sem foto']]) +
        opcoes('Tamanho da foto', 'fotoTam', [[110, 'Pequena'], [140, 'Média'], [170, 'Grande']]) +
        '<h3>Texto</h3>' + opcoes('Tamanho do texto', 'tamanho', [[0.92, 'Menor'], [1, 'Normal'], [1.08, 'Maior']]) +
        opcoes('Espaçamento', 'espaco', [[0.75, 'Compacto'], [1, 'Normal'], [1.3, 'Arejado']]) +
        '<label class="marcar"><input type="checkbox" data-check="titMaiusc"' + (v.titMaiusc ? ' checked' : '') + '> Títulos das seções em MAIÚSCULAS</label>' +
        '<label class="marcar"><input type="checkbox" data-check="nomeMaiusc"' + (v.nomeMaiusc ? ' checked' : '') + '> Nome em MAIÚSCULAS</label>';
    } },
    { id: 'area', nome: 'Área', html: function () {
      return '<h2>Em qual área você quer trabalhar?</h2>' + dica('area') + '<div class="grade-area">' +
        Object.keys(M.departamentos).map(function (k) {
          var on = S.pessoal.departamento === k;
          return '<button type="button" class="area' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-dep="' + k + '">' + M.departamentos[k].nome + '</button>';
        }).join('') + '</div>';
    } },
    { id: 'sobre', nome: 'Sobre você', html: function () {
      var p = S.pessoal;
      return '<h2>Sobre você</h2>' + dica('sobre') +
        campo('Nome completo', 'pessoal.nome', { auto: 'name' }) +
        campo('Cargo que você quer', 'pessoal.cargo', { lista: dep().cargos, ajuda: 'Comece a digitar ou escolha uma sugestão da sua área.' }) +
        campo('Resumo (em inglês, se conseguir)', 'pessoal.resumo', { area: true, max: 500, ph: 'Quem você é e o que oferece a bordo, em 3 ou 4 linhas.' }) +
        '<div class="campo"><label for="foto">Foto <i>(opcional)</i></label><input type="file" id="foto" accept="image/*">' +
        (p.foto ? '<div class="foto-atual"><img src="' + p.foto + '" alt="Sua foto atual"><button type="button" class="mini-btn perigo" id="tirar-foto">Tirar a foto</button></div>' : '') +
        '<small>A foto fica só no seu navegador até você baixar o CV.</small></div>';
    } },
    { id: 'contato', nome: 'Contato', html: function () {
      return '<h2>Contato e dados pessoais</h2>' + dica('contato') +
        campo('E-mail', 'pessoal.email', { tipo: 'email', auto: 'email' }) +
        campo('WhatsApp / telefone', 'pessoal.telefone', { tipo: 'tel', auto: 'tel', ph: '+55 11 90000 0000' }) +
        campo('Onde você está', 'pessoal.local', { ph: 'Ex.: Antibes, France', opcional: true }) +
        campo('Disponibilidade', 'pessoal.disponibilidade', { ph: 'Ex.: Now, ou From 01/04/2027' }) +
        campo('Data de nascimento', 'pessoal.nascimento', { tipo: 'date', opcional: true, ajuda: 'Os CVs de Yacht costumam mostrar a idade. Se preferir, deixe em branco.' }) +
        campo('Nacionalidade', 'pessoal.nacionalidade', { ph: 'Ex.: Brazilian', opcional: true });
    } },
    { id: 'vistos', nome: 'Vistos', html: function () {
      return '<h2>Vistos e passaportes</h2>' + dica('vistos') + '<p class="leve">Toque para adicionar:</p>' + chips(M.vistos, 'addvisto', S.vistos.map(function (x) { return x.nome; })) +
        repetidor('vistos', [{ r: 'Visto ou passaporte', k: 'nome' }, { r: 'Validade ou observação', k: 'obs', ph: 'Ex.: expires 2034', opcional: true }], 'Item', 'visto ou passaporte');
    } },
    { id: 'certificados', nome: 'Certificados', html: function () {
      return '<h2>Certificados e cursos</h2>' + dica('certificados') + '<p class="leve">Sugestões para a sua área:</p>' + chips(dep().certificados, 'addcert', S.certificados.map(function (x) { return x.nome; })) +
        repetidor('certificados', [{ r: 'Certificado', k: 'nome' }, { r: 'Validade', k: 'obs', ph: 'Ex.: exp. 2030', opcional: true }], 'Certificado', 'certificado');
    } },
    { id: 'experiencia', nome: 'Experiências', html: function () {
      return '<h2>Experiências</h2>' + dica('experiencia') +
        repetidor('experiencias', [
          { r: 'Cargo', k: 'cargo', lista: dep().cargos },
          { r: 'Barco ou empresa', k: 'empresa', ph: 'Ex.: M/Y Example ou Luxury Hotel' },
          { r: 'Detalhes do barco', k: 'detalhe', ph: 'Ex.: 45m | Private', opcional: true },
          { r: 'Cidade, país', k: 'local', opcional: true },
          { r: 'Início (mês/ano)', k: 'inicio', ph: '05/2025' },
          { r: 'Fim (mês/ano)', k: 'fim', ph: '10/2025 ou Present' },
          { r: 'O que você fazia (um tópico por linha)', k: 'topicos', area: true, linhas: 5 }
        ], 'Experiência', 'experiência');
    } },
    { id: 'formacao', nome: 'Formação', html: function () {
      return '<h2>Formação</h2>' + dica('formacao') +
        repetidor('formacao', [{ r: 'Curso', k: 'curso' }, { r: 'Escola', k: 'escola', opcional: true }, { r: 'Ano', k: 'ano', opcional: true }], 'Formação', 'formação');
    } },
    { id: 'idiomas', nome: 'Idiomas', html: function () {
      return '<h2>Idiomas</h2>' + dica('idiomas') + S.idiomas.map(function (x, i) {
        return '<fieldset class="item linha"><legend>Idioma ' + (i + 1) + '</legend>' + campo('Idioma', 'idiomas.' + i + '.idioma', { ph: 'Ex.: English' }) +
          '<div class="campo"><label for="nv' + i + '">Nível</label><select id="nv' + i + '" data-c="idiomas.' + i + '.nivel">' + M.niveis.map(function (n) { return '<option' + (x.nivel === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div>' +
          '<div class="item-acoes"><button type="button" class="mini-btn perigo" data-remover="idiomas:' + i + '">Remover</button></div></fieldset>';
      }).join('') + '<button type="button" class="btn sec add" data-adicionar="idiomas">+ Adicionar idioma</button>';
    } },
    { id: 'habilidades', nome: 'Habilidades', html: function () {
      return '<h2>Habilidades</h2>' + dica('habilidades') + '<p class="leve">Toque para marcar ou desmarcar:</p>' + chips(dep().habilidades.concat(S.habilidades.filter(function (h) { return dep().habilidades.indexOf(h) < 0; })), 'hab', S.habilidades) +
        '<div class="campo linha-add"><label for="nova-hab">Outra habilidade</label><input id="nova-hab" placeholder="Ex.: First aid"><button type="button" class="btn sec" id="add-hab">Adicionar</button></div>';
    } },
    { id: 'referencias', nome: 'Referências', html: function () {
      return '<h2>Referências</h2>' + dica('referencias') +
        '<label class="marcar"><input type="checkbox" data-checkraiz="referenciasPedido"' + (S.referenciasPedido ? ' checked' : '') + '> Escrever só "References available on request"</label>' +
        (S.referenciasPedido ? '' : repetidor('referencias', [{ r: 'Nome', k: 'nome' }, { r: 'Cargo e barco/empresa', k: 'cargo', opcional: true }, { r: 'Contato', k: 'contato', ph: 'E-mail ou telefone (peça autorização antes)', opcional: true }], 'Referência', 'referência'));
    } },
    { id: 'hobbies', nome: 'Hobbies', html: function () {
      return '<h2>Hobbies</h2>' + dica('hobbies') + campo('Hobbies e interesses', 'hobbies', { area: true, linhas: 2, ph: 'Ex.: Swimming, yoga and travelling' });
    } },
    { id: 'organizar', nome: 'Organizar', html: function () {
      var lay = achar(M.layouts, S.visual.layout);
      return '<h2>Organize as seções</h2>' + dica('organizar') + '<ol class="secoes">' + S.ordem.map(function (id, i) {
        var oculta = S.ocultas.indexOf(id) >= 0, area = S.areas[id] || M.secoes[id].area;
        return '<li class="' + (oculta ? 'oculta' : '') + '"><div class="sec-topo"><b>' + M.secoes[id].nome + '</b>' +
          '<span class="sec-botoes"><button type="button" class="mini-btn" data-ordem="' + i + ':-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="Subir ' + M.secoes[id].nome + '">↑</button>' +
          '<button type="button" class="mini-btn" data-ordem="' + i + ':1"' + (i === S.ordem.length - 1 ? ' disabled' : '') + ' aria-label="Descer ' + M.secoes[id].nome + '">↓</button></span></div>' +
          '<div class="sec-ops"><label class="marcar"><input type="checkbox" data-mostrar="' + id + '"' + (oculta ? '' : ' checked') + '> Mostrar</label>' +
          (lay.lado ? '<label class="marcar"><input type="checkbox" data-lado="' + id + '"' + (area === 'lado' ? ' checked' : '') + '> Na coluna lateral</label>' : '') +
          '<label class="tit-sec"><span>Título no CV</span><input data-titulo="' + id + '" value="' + esc(S.titulos[id] || '') + '" placeholder="' + esc(M.secoes[id].titulo) + '"></label></div></li>';
      }).join('') + '</ol>' + (lay.lado ? '' : '<p class="leve">Este modelo tem uma coluna só, então a opção "coluna lateral" não aparece.</p>');
    } },
    { id: 'baixar', nome: 'Baixar', html: function () {
      var faltam = [];
      if (S.exemplo) faltam.push('Ainda tem dados do exemplo (Sofia Almeida). Troque pelos seus.');
      if (!S.pessoal.nome) faltam.push('Falta o seu nome.');
      if (!S.pessoal.email && !S.pessoal.telefone) faltam.push('Falta um contato (e-mail ou WhatsApp).');
      if (!S.pessoal.foto && S.visual.foto !== 'nenhuma') faltam.push('Falta a foto. CV de Yacht costuma ter foto.');
      var certs = S.certificados.map(function (c) { return c.nome.toLowerCase(); }).join(' ');
      if (certs.indexOf('stcw') < 0) faltam.push('Não vi o STCW Basic Safety nos certificados. Se você já tem, coloque.');
      if (certs.indexOf('eng1') < 0 && certs.indexOf('eng 1') < 0) faltam.push('Não vi o ENG1 nos certificados. Se você já tem, coloque.');
      if (!S.experiencias.some(function (e) { return e.cargo; })) faltam.push('Coloque pelo menos uma experiência.');
      if (!S.pessoal.disponibilidade) faltam.push('Diga quando pode começar (disponibilidade).');
      return '<h2>Conferir e baixar</h2>' +
        (faltam.length ? '<div class="conferir"><b>Antes de baixar, confira:</b><ul>' + faltam.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div>' : '<div class="conferir ok"><b>Tudo certo!</b> O seu CV tem o que os capitães procuram primeiro.</div>') +
        '<div class="pagar"><p class="preco">R$ 67</p><p>Você recebe o PDF limpo, sem a marca de prévia e em alta qualidade, pronto para mandar para as agências e capitães.</p>' +
        '<button type="button" class="btn grande" id="pagar">Pagar e baixar o meu CV</button>' +
        '<p class="leve">Quer que a gente monte por você, com diagnóstico do seu perfil? Conheça a <a href="../curriculo/">Criação de Currículo</a>.</p></div>';
    } }
  ];

  /* ---------- Navegação ---------- */
  function mostrarEtapa(n, focar) {
    etapaAtual = Math.max(0, Math.min(etapas.length - 1, n));
    $('passos').innerHTML = etapas.map(function (e, i) {
      return '<li><button type="button" data-passo="' + i + '"' + (i === etapaAtual ? ' aria-current="step" class="on"' : '') + '>' + (i + 1) + '. ' + e.nome + '</button></li>';
    }).join('');
    $('etapa').innerHTML = etapas[etapaAtual].html();
    $('voltar').disabled = etapaAtual === 0;
    $('avancar').hidden = etapaAtual === etapas.length - 1;
    if (S.exemplo && etapaAtual > 0 && etapaAtual < etapas.length - 1) {
      $('etapa').insertAdjacentHTML('afterbegin', '<div class="aviso-exemplo">Estes são dados de exemplo. <button type="button" class="mini-btn" id="limpar-exemplo">Apagar o exemplo e começar o meu</button></div>');
    }
    if (etapas[etapaAtual].id === 'visual') miniaturas();
    var atual = document.querySelector('#passos .on');
    if (atual) atual.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (focar) { var h = $('etapa').querySelector('h2'); if (h) { h.tabIndex = -1; h.focus(); } }
  }
  function mudou(redesenharEtapa) {
    if (S.exemplo !== false) { /* mexeu: deixa de ser "só exemplo" só quando ele apaga */ }
    salvar(); desenhar();
    if (redesenharEtapa) {
      var y = window.scrollY, foco = document.activeElement && document.activeElement.getAttribute('data-foco');
      mostrarEtapa(etapaAtual);
      window.scrollTo(0, y);
      if (foco) { var el = document.querySelector('[data-foco="' + foco + '"]'); if (el) el.focus(); }
    }
  }

  $('voltar').onclick = function () { mostrarEtapa(etapaAtual - 1, true); window.scrollTo({ top: $('etapa').offsetTop - 90, behavior: 'smooth' }); };
  $('avancar').onclick = function () { mostrarEtapa(etapaAtual + 1, true); window.scrollTo({ top: $('etapa').offsetTop - 90, behavior: 'smooth' }); };
  $('ver-previa').onclick = function () { document.querySelector('.previa').scrollIntoView({ behavior: 'smooth' }); };

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-c')) { gravar(t.getAttribute('data-c'), t.value); salvar(); desenhar(); }
    else if (t.hasAttribute('data-titulo')) { S.titulos[t.getAttribute('data-titulo')] = t.value; salvar(); desenhar(); }
    else if (t.id === 'cor-livre') { S.visual.destaque = t.value; salvar(); desenhar(); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-check')) { S.visual[t.getAttribute('data-check')] = t.checked; mudou(); }
    else if (t.hasAttribute('data-checkraiz')) { S[t.getAttribute('data-checkraiz')] = t.checked; mudou(true); }
    else if (t.hasAttribute('data-mostrar')) {
      var id = t.getAttribute('data-mostrar');
      S.ocultas = S.ocultas.filter(function (x) { return x !== id; }); if (!t.checked) S.ocultas.push(id);
      t.closest('li').classList.toggle('oculta', !t.checked); mudou();
    }
    else if (t.hasAttribute('data-lado')) { S.areas[t.getAttribute('data-lado')] = t.checked ? 'lado' : 'principal'; mudou(); }
    else if (t.id === 'cor-livre') { mudou(true); }
    else if (t.id === 'foto' && t.files[0]) { carregarFoto(t.files[0]); }
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var a;
    if ((a = b.getAttribute('data-passo')) !== null) { mostrarEtapa(+a, true); return; }
    if ((a = b.getAttribute('data-ir')) !== null) { mostrarEtapa(etapas.length - 1, true); $('etapa').scrollIntoView({ behavior: 'smooth' }); return; }
    if ((a = b.getAttribute('data-layout')) !== null) { S.visual.layout = a; return mudou(true); }
    if ((a = b.getAttribute('data-fonte')) !== null) { S.visual.fonte = a; return mudou(true); }
    if ((a = b.getAttribute('data-paleta')) !== null) { S.visual.paleta = a; S.visual.destaque = ''; return mudou(true); }
    if ((a = b.getAttribute('data-destaque')) !== null) { S.visual.destaque = a; return mudou(true); }
    if ((a = b.getAttribute('data-ajuste')) !== null) { var p = a.split(':'); S.visual[p[0]] = isNaN(+p[1]) ? p[1] : +p[1]; return mudou(true); }
    if ((a = b.getAttribute('data-dep')) !== null) { S.pessoal.departamento = a; return mudou(true); }
    if ((a = b.getAttribute('data-adicionar')) !== null) { S[a].push(clonar(MODELOS_ITEM[a])); mudou(true); focarUltimo(a); return; }
    if ((a = b.getAttribute('data-remover')) !== null) { var r = a.split(':'); S[r[0]].splice(+r[1], 1); return mudou(true); }
    if ((a = b.getAttribute('data-mover')) !== null) { var m = a.split(':'); trocar(S[m[0]], +m[1], +m[1] + +m[2]); return mudou(true); }
    if ((a = b.getAttribute('data-ordem')) !== null) { var o = a.split(':'); trocar(S.ordem, +o[0], +o[0] + +o[1]); return mudou(true); }
    if ((a = b.getAttribute('data-addvisto')) !== null) { alternar(S.vistos, a); return mudou(true); }
    if ((a = b.getAttribute('data-addcert')) !== null) { alternar(S.certificados, a); return mudou(true); }
    if ((a = b.getAttribute('data-hab')) !== null) {
      var k = S.habilidades.indexOf(a); if (k >= 0) S.habilidades.splice(k, 1); else S.habilidades.push(a); return mudou(true);
    }
    if (b.id === 'add-hab') { var v = $('nova-hab').value.trim(); if (v && S.habilidades.indexOf(v) < 0) S.habilidades.push(v); mudou(true); $('nova-hab').focus(); return; }
    if (b.id === 'tirar-foto') { S.pessoal.foto = ''; return mudou(true); }
    if (b.id === 'limpar-exemplo') { limparExemplo(); return; }
    if (b.id === 'pagar') { avisoPagamento(); return; }
    if (b.id === 'fechar-dialogo') { $('dialogo').close(); return; }
  });
  document.addEventListener('keydown', function (e) {
    if (e.target.id === 'nova-hab' && e.key === 'Enter') { e.preventDefault(); $('add-hab').click(); }
  });

  function trocar(l, i, j) { if (j < 0 || j >= l.length) return; var t = l[i]; l[i] = l[j]; l[j] = t; }
  function alternar(lista, nome) {
    for (var i = 0; i < lista.length; i++) if (lista[i].nome === nome) { lista.splice(i, 1); return; }
    lista.push({ nome: nome, obs: '' });
  }
  function focarUltimo(nome) {
    var itens = $('etapa').querySelectorAll('fieldset.item');
    var ult = itens[itens.length - 1]; if (ult) { var c = ult.querySelector('input,textarea'); if (c) c.focus(); }
  }
  function limparExemplo() {
    var v = S.visual, dp = S.pessoal.departamento;
    S = novoEstado(); S.visual = v; S.exemplo = false;
    S.pessoal = { nome: '', cargo: '', departamento: dp, resumo: '', foto: '', email: '', telefone: '', local: '', disponibilidade: '', nascimento: '', nacionalidade: '' };
    S.vistos = []; S.certificados = []; S.experiencias = [clonar(MODELOS_ITEM.experiencias)]; S.formacao = []; S.idiomas = [{ idioma: 'Portuguese', nivel: 'Native' }, { idioma: 'English', nivel: 'Intermediate' }];
    S.habilidades = []; S.referencias = []; S.referenciasPedido = true; S.hobbies = '';
    mudou(true);
  }

  // Foto: reduz para 500 px no navegador antes de guardar.
  function carregarFoto(arq) {
    var leitor = new FileReader();
    leitor.onload = function () {
      var img = new Image();
      img.onload = function () {
        var lado = Math.min(img.width, img.height), c = document.createElement('canvas');
        c.width = c.height = 500;
        c.getContext('2d').drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 500, 500);
        S.pessoal.foto = c.toDataURL('image/jpeg', 0.85);
        mudou(true);
      };
      img.src = leitor.result;
    };
    leitor.readAsDataURL(arq);
  }

  function avisoPagamento() {
    var d = $('dialogo');
    d.innerHTML = '<h2>Pagamento: próxima etapa</h2><p>Este é o rascunho do montador. Na versão final, este botão abre o pagamento de R$ 67 (Pix ou cartão) e, assim que o pagamento for aprovado, o PDF limpo chega no seu e-mail.</p><button type="button" class="btn" id="fechar-dialogo">Entendi</button>';
    d.showModal();
  }

  // Proteções da prévia: sem menu do botão direito, sem arrastar e sem imprimir (a impressão mostra um aviso).
  moldura.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  moldura.addEventListener('dragstart', function (e) { e.preventDefault(); });

  mostrarEtapa(0);
  desenhar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(desenhar);
})();
