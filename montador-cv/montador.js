/* Montador de CV de Yacht: uma página com as partes numeradas + prévia ao vivo com marca d'água.
   O que a pessoa preenche fica salvo só neste navegador até ela pagar; aí o CV vai para o CRM e o link de baixar chega por e-mail.
   O CV antigo é lido pela IA no CRM e só é guardado se a pessoa marcar a caixa opcional.
   Página de baixar (baixar/?p=…&t=…): o mesmo montador, sem marca d'água, com o CV que está no CRM. */
(function () {
  'use strict';
  var M = window.MONTADOR;
  var CHAVE = 'vab-montador-cv-v3';
  var A4 = 1123;
  var params = new URLSearchParams(location.search);
  var CRM = params.get('crm') || 'https://crm-vida-a-bordo.vercel.app';
  var PAGO = document.body.classList.contains('modo-pago');
  var RAIZ = PAGO ? '../../' : '../';
  var PEDIDO = PAGO ? { id: Number(params.get('p')), token: params.get('t') || '' } : null;
  var podeEditar = false;
  function chamar(rota, corpo) {
    return fetch(CRM + '/api/montador/' + rota, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); });
  }

  function clonar(o) { return JSON.parse(JSON.stringify(o)); }
  function visualPadrao() { return { layout: 'assinatura', fonte: 'classica', paleta: '', destaque: '', foto: 'circulo', fotoTam: 140, tamanho: 1, espaco: 1, titMaiusc: true, nomeMaiusc: true }; }
  function vazio() {
    return {
      pessoal: { nome: '', cargo: '', cargo2: '', local: '', disp: 'Immediately', dispData: '', departamento: 'interior', resumo: '', foto: '' },
      procura: { cargo: '', tamanho: 'Any size', uso: '', contratos: [], salario: '' },
      contato: { telefone: '', email: '', social: '' },
      dados: { nascimento: '', nacionalidade: '', passaporte2: '', fumante: '', tatuagens: '', seaman: '', cnh: '' },
      vistos: [], idiomas: [{ idioma: 'Portuguese', nivel: 'Native' }, { idioma: 'English', nivel: 'Good' }], certificados: [],
      iates: [], trabalhos: [], habilidades: [], outrasHab: '', formacao: [], referencias: [], referenciasPedido: true, hobbies: ''
    };
  }
  function novoEstado(comExemplo) {
    var s = comExemplo ? clonar(M.exemplo) : vazio();
    s.exemplo = !!comExemplo;
    s.visual = visualPadrao();
    s.ordem = M.ordem.slice(); s.ocultas = []; s.titulos = {}; s.areas = {};
    s.juntar = true;
    return s;
  }
  var S;
  if (PAGO) CHAVE = 'vab-montador-cv-pago-' + PEDIDO.id;
  try { S = JSON.parse(localStorage.getItem(CHAVE)) || (PAGO ? null : novoEstado(true)); } catch (e) { S = PAGO ? null : novoEstado(true); }
  var verTodos = false, filtroTipo = '', filtroLayout = '';
  // Só mostramos na tela as mensagens escritas por nós (vindas do CRM); erro do navegador vira um aviso em português.
  function nosso(texto) { var e = new Error(texto || 'erro'); e.nosso = !!texto && texto.length < 200; return e; }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* espaço cheio: segue sem salvar */ } }

  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function achar(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return lista[0]; }
  function todosCertificados() { var d = dep(), l = d.certificados.concat(d.todosCertificados || [], M.certificadosGerais); return l.filter(function (x, i) { return l.indexOf(x) === i; }); }
  function dep() { return M.departamentos[S.pessoal.departamento] || M.departamentos.interior; }
  function linhas(t) { return String(t || '').split('\n').map(function (x) { return x.trim().replace(/^[-•·*]\s*/, ''); }).filter(Boolean); }

  /* ================= CV ================= */
  var IC = {
    tel: 'M6.6 2.5 9.8 6 8 8.7c1.2 2.7 3.6 5.1 6.3 6.3l2.7-1.8 3.5 3.2-2 3.6C11 19.8 4.2 13 3 4.5z',
    email: 'M2 5h20v14H2zM4 7v.5l8 5.5 8-5.5V7zm0 2.9V17h16V9.9l-8 5.5z',
    social: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 0 0-1 15.9V14H9v-3h2V9a3 3 0 0 1 3-3h2v3h-2v2h2l-.5 3H14v5.9A8 8 0 0 0 12 4z',
    local: 'M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    disp: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1 5v6l5 3 1-1.7-4-2.3V7z'
  };
  function icone(n) { return '<svg viewBox="0 0 24 24"><path d="' + IC[n] + '"/></svg>'; }
  function idade(iso) {
    var d = new Date(iso + 'T12:00:00'); if (isNaN(d)) return '';
    var h = new Date(), a = h.getFullYear() - d.getFullYear();
    if (h.getMonth() < d.getMonth() || (h.getMonth() === d.getMonth() && h.getDate() < d.getDate())) a--;
    return a;
  }
  function dataBR(iso) { var p = String(iso).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso; }
  function mesAno(m, a) { return [m, a].filter(Boolean).join(' '); }
  function periodo(x) {
    var ini = mesAno(x.mesIni, x.anoIni), fim = x.atual ? 'Present' : mesAno(x.mesFim, x.anoFim);
    return [ini, fim].filter(Boolean).join(' – ');
  }
  function chaveData(x) {
    if (x.atual) return 1e6;
    var a = +x.anoFim || +x.anoIni || 0, m = M.meses.indexOf(x.mesFim || x.mesIni);
    return a * 12 + (m < 0 ? 0 : m);
  }
  function disponibilidade() { return S.pessoal.disp === 'date' ? (S.pessoal.dispData ? 'From ' + S.pessoal.dispData : '') : S.pessoal.disp; }
  function itens(l) { return l.length ? '<ul class="itens">' + l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : ''; }
  function validade(x) { var v = mesAno(x.mes, x.ano); return v ? ' <small>(exp. ' + esc(v) + ')</small>' : ''; }
  function contatoLinhas() {
    var c = S.contato, p = S.pessoal, l = [];
    if (c.telefone) l.push(['tel', esc(c.telefone)]);
    if (c.email) l.push(['email', esc(c.email)]);
    if (c.social) l.push(['social', esc(c.social)]);
    if (p.local) l.push(['local', esc(p.local)]);
    if (disponibilidade()) l.push(['disp', 'Available: ' + esc(disponibilidade())]);
    return l.map(function (x) { return '<li>' + icone(x[0]) + '<span>' + x[1] + '</span></li>'; }).join('');
  }
  function expIate(x) {
    var barco = (x.tipo || 'M/Y') + ' ' + (x.nda ? 'Confidential' : (x.nome || ''));
    var tit = [x.cargo, barco.trim(), x.tamanho ? x.tamanho + (x.unidade || 'm') : '', x.contrato].filter(Boolean).map(esc).join(' | ');
    var meta = [x.area, x.hospedes, x.motores].filter(Boolean).map(esc).join(' · ');
    var tops = linhas(x.topicos);
    return '<div class="exp"><div class="exp-tit">' + tit + (periodo(x) ? ' | <span class="data">' + esc(periodo(x)) + '</span>' : '') + '</div>' +
      (meta ? '<div class="exp-meta">' + meta + '</div>' : '') +
      (tops.length ? '<ul>' + tops.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      (x.saida ? '<div class="exp-meta">Reason for leaving: ' + esc(x.saida) + '</div>' : '') + '</div>';
  }
  function expTrabalho(x) {
    var tit = [x.cargo, x.empresa, x.local].filter(Boolean).map(esc).join(' | ');
    var tops = linhas(x.topicos);
    return '<div class="exp"><div class="exp-tit">' + tit + (periodo(x) ? ' | <span class="data">' + esc(periodo(x)) + '</span>' : '') + '</div>' +
      (tops.length ? '<ul>' + tops.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
  }
  function ordenadas(l) { return l.slice().sort(function (a, b) { return chaveData(b) - chaveData(a); }); }

  function corpo(id) {
    var p = S.pessoal, d = S.dados, pr = S.procura;
    switch (id) {
      case 'resumo': return p.resumo ? '<p class="resumo">' + esc(p.resumo) + '</p>' : '';
      case 'contato': var c = contatoLinhas(); return c ? '<ul class="contato">' + c + '</ul>' : '';
      case 'procura':
        var l = [];
        if (pr.cargo) l.push('<b>' + esc(pr.cargo) + '</b>');
        if (pr.tamanho && pr.tamanho !== 'Any size') l.push(esc(pr.tamanho) + ' yachts');
        if (pr.uso) l.push(esc(pr.uso));
        if (pr.contratos.length) l.push(esc(pr.contratos.join(', ')));
        if (pr.salario) l.push('Salary: ' + esc(pr.salario));
        return itens(l);
      case 'dados':
        var dl = [];
        if (d.nascimento) dl.push('DOB: ' + dataBR(d.nascimento) + ' (' + idade(d.nascimento) + 'y)');
        if (d.nacionalidade) dl.push('Nationality: ' + esc(d.nacionalidade));
        if (d.passaporte2) dl.push('Second passport: ' + esc(d.passaporte2));
        if (d.seaman) dl.push("Seaman's book: " + esc(d.seaman));
        if (d.cnh) dl.push('Driving licence: ' + esc(d.cnh));
        if (d.fumante) dl.push(esc(d.fumante));
        if (d.tatuagens) dl.push(esc(d.tatuagens));
        return itens(dl);
      case 'vistos': return itens(S.vistos.filter(function (x) { return x.tipo; }).map(function (x) { return esc(x.tipo === 'Other' ? (x.outro || 'Other') : x.tipo) + validade(x); }));
      case 'idiomas': return itens(S.idiomas.filter(function (x) { return x.idioma; }).map(function (x) { return esc(x.idioma) + (x.nivel ? ' <small>(' + esc(x.nivel) + ')</small>' : ''); }));
      case 'certificados': return itens(S.certificados.filter(function (x) { return x.nome; }).map(function (x) { return esc(x.nome) + validade(x); }));
      case 'habilidades':
        var h = S.habilidades.concat(String(S.outrasHab || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean));
        return itens(h.map(esc));
      case 'hobbies': return itens(linhas(S.hobbies).map(esc));
      case 'iates':
        if (S.juntar) {
          var todas = S.iates.filter(function (x) { return x.cargo || x.nome; }).map(function (x) { return { k: chaveData(x), h: expIate(x) }; })
            .concat(S.trabalhos.filter(function (x) { return x.cargo || x.empresa; }).map(function (x) { return { k: chaveData(x), h: expTrabalho(x) }; }));
          return todas.sort(function (a, b) { return b.k - a.k; }).map(function (x) { return x.h; }).join('');
        }
        return ordenadas(S.iates.filter(function (x) { return x.cargo || x.nome; })).map(expIate).join('');
      case 'outras': return S.juntar ? '' : ordenadas(S.trabalhos.filter(function (x) { return x.cargo || x.empresa; })).map(expTrabalho).join('');
      case 'formacao': return itens(S.formacao.filter(function (x) { return x.curso || x.escola; }).map(function (x) { return '<b>' + esc(x.curso) + '</b>' + (x.escola ? ' · ' + esc(x.escola) : '') + (x.anos ? ' <small>(' + esc(x.anos) + ')</small>' : ''); }));
      case 'referencias':
        if (S.referenciasPedido) return '<p class="resumo">Available on request.</p>';
        return itens(S.referencias.filter(function (x) { return x.nome; }).map(function (x) { return '<b>' + esc(x.nome) + '</b>' + (x.cargo ? ' · ' + esc(x.cargo) : '') + (x.barco ? ', ' + esc(x.barco) : '') + (x.contato ? '<br><small>' + esc(x.contato) + '</small>' : ''); }));
    }
    return '';
  }
  function tituloSecao(id) {
    if (S.titulos[id]) return esc(S.titulos[id]);
    if (id === 'iates' && S.juntar) return 'Experience';
    return esc(M.secoes[id].titulo);
  }
  // Escuro: fundo da página escuro, ou modelo com área grande de cor escura (com a cor escolhida agora).
  function luz(hex) { var n = parseInt(String(hex).slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 255000; }
  // "Versão escura" (v.escuro): usa a paleta escura do próprio modelo, então continua valendo ao trocar de modelo.
  function paletaDe(v) {
    if (v.escuro && !v.paleta) { var l = achar(M.layouts, v.layout); if (l.escura) return achar(M.paletas, l.escura); }
    return achar(M.paletas, v.paleta || achar(M.layouts, v.layout).paleta); }
  function variaveis(v) {
    var pal = paletaDe(v), fon = achar(M.fontes, v.fonte);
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
      var c = corpo(id); if (!c) return;
      var bloco = '<div class="sec sec-' + id + '"><h2>' + tituloSecao(id) + '</h2>' + c + '</div>';
      if (lay.lado && (S.areas[id] || M.secoes[id].area) === 'lado') lado += bloco; else principal += bloco;
    });
    var p = S.pessoal;
    var foto = p.foto ? '<img src="' + p.foto + '" alt="' + esc('Foto de ' + (p.nome || 'quem fez o CV')) + '">' : '<span class="sem"></span>';
    var cargo = [p.cargo, p.cargo2].filter(Boolean).map(esc).join(' / ');
    var topo = (contatoTopo && S.ocultas.indexOf('contato') < 0) ? '<ul class="contato-topo">' + contatoLinhas() + '</ul>' : '';
    var cls = 'cv L-' + lay.id + ' foto-' + v.foto + (v.titMaiusc ? ' tit-maiusc' : '') + (v.nomeMaiusc ? ' nome-maiusc' : '');
    return '<div class="' + cls + '" style="' + esc(variaveis(v)) + '">' +
      '<div class="cv-foto">' + foto + '</div>' +
      '<div class="cv-nome"><h1 class="nome">' + esc(p.nome || 'Your Name') + '</h1>' + (cargo ? '<div class="cargo">' + cargo + '</div>' : '') + topo + '</div>' +
      (lay.lado ? '<div class="cv-lado">' + lado + '</div>' : '') +
      '<div class="cv-principal">' + principal + '</div></div>';
  }

  /* Proteção da prévia: só fica nítida a parte que a pessoa está preenchendo. O resto fica borrado e,
     por baixo do borrão, com as letras embaralhadas (quem tirar o borrão só vê texto sem sentido).
     Nome, cargo, foto, títulos e cores ficam sempre à vista para ela julgar o modelo. */
  var NITIDAS = { 3: ['resumo', 'contato'], 4: ['procura'], 5: ['contato'], 6: ['dados', 'vistos', 'idiomas'], 7: ['certificados'], 8: ['iates'], 9: ['outras', 'iates'], 10: ['habilidades'], 11: ['formacao'], 12: ['referencias'], 13: ['hobbies'] };
  var parteAtiva = 0;
  var LETRAS = 'eeeaaoosrinmdtculpvgqbfhjxz';
  function embaralhar(el) {
    var semente = 7, w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    function prox() { semente = (semente * 9301 + 49297) % 233280; return semente / 233280; }
    while ((n = w.nextNode())) {
      n.nodeValue = n.nodeValue.replace(/[A-Za-zÀ-ÿ0-9]/g, function (c) {
        if (/[0-9]/.test(c)) return String(Math.floor(prox() * 10));
        var l = LETRAS.charAt(Math.floor(prox() * LETRAS.length));
        return c === c.toUpperCase() ? l.toUpperCase() : l;
      });
    }
  }
  function proteger(raiz, nitidas) {
    if (PAGO) return;
    raiz.querySelectorAll('.sec, .contato-topo').forEach(function (sec) {
      var id = sec.classList.contains('contato-topo') ? 'contato' : (sec.className.match(/sec-(\w+)/) || [])[1];
      if (nitidas.indexOf(id) >= 0) return;
      sec.classList.add('borrada');
      Array.prototype.forEach.call(sec.children, function (c) { if (c.tagName !== 'H2') embaralhar(c); });
    });
  }
  document.addEventListener('focusin', function (e) {
    var parte = e.target.closest && e.target.closest('#form .parte');
    var n = parte ? Number((parte.id.match(/parte-(\d+)/) || [])[1]) : 0;
    if (n !== parteAtiva) { parteAtiva = n; if (S) desenharCV(); }
  });

  var moldura = $('moldura'), escala = $('escala'), cvBox = $('cv');
  function desenhar() { desenharCV(); miniaturas(); }
  function desenharCV() {
    cvBox.innerHTML = htmlCV(S.visual);
    var cv = cvBox.firstChild;
    cv.style.minHeight = A4 + 'px';
    var paginas = Math.max(1, Math.ceil((cv.scrollHeight - 4) / A4));
    cv.style.minHeight = (paginas * A4) + 'px';
    cv.style.setProperty('--paginas', paginas);
    var q = '';
    for (var i = 1; i < paginas; i++) q += '<div class="quebra" style="top:' + (i * A4) + 'px"><span>página ' + (i + 1) + '</span></div>';
    $('quebras').innerHTML = q;
    $('paginas').textContent = paginas + (paginas > 1 ? ' páginas' : ' página');
    proteger(cv, NITIDAS[parteAtiva] || []);
    ajustarEscala();
    if (!PAGO) virarImagem(cv, paginas);
  }

  /* Prévia como imagem: o CV (já borrado e embaralhado), a marca d'água e as quebras de página viram uma imagem
     em resolução baixa. Depois disso o CV sai da página: não sobra texto para copiar nem camada para apagar.
     Se o navegador não conseguir (algum muito antigo), a prévia fica como antes, com a marca por cima. */
  var cssCV = null, fontesCSS = {}, giro = 0;
  var RESOLUCAO = 0.75; // 75% do tamanho real: lê bem na tela, sai borrado se imprimir ou ampliar
  function paraDataURL(url) {
    return fetch(url).then(function (r) { return r.blob(); }).then(function (b) {
      return new Promise(function (ok) { var l = new FileReader(); l.onload = function () { ok(l.result); }; l.readAsDataURL(b); });
    });
  }
  function textoCSS() {
    if (cssCV) return Promise.resolve(cssCV);
    var href = document.querySelector('link[href$="cv.css"]').href;
    return fetch(href).then(function (r) { return r.text(); }).then(function (t) { cssCV = t; return t; });
  }
  // As letras do Google Fonts dentro da imagem (só a família usada no modelo, partes latin e latin-ext).
  function fontesDe(v) {
    var fon = achar(M.fontes, v.fonte);
    var familias = (fon.ft + ',' + fon.fx).split(',').map(function (x) { return x.trim().replace(/"/g, ''); });
    var chave = fon.id;
    if (fontesCSS[chave]) return fontesCSS[chave];
    var link = document.querySelector('link[href*="fonts.googleapis.com/css"]');
    fontesCSS[chave] = (link ? fetch(link.href).then(function (r) { return r.text(); }) : Promise.resolve(''))
      .then(function (css) {
        var blocos = css.split('/* ').filter(function (b) { return /^latin(-ext)? \*\//.test(b); }).map(function (b) { return b.replace(/^[^*]*\*\//, ''); })
          .filter(function (b) { var m = b.match(/font-family:\s*'([^']+)'/); return m && familias.indexOf(m[1]) >= 0; });
        return Promise.all(blocos.map(function (b) {
          var m = b.match(/url\(([^)]+)\)/);
          return m ? paraDataURL(m[1]).then(function (d) { return b.replace(m[1], d); }) : b;
        }));
      })
      .then(function (l) { return l.join('\n'); })
      .catch(function () { return ''; });
    return fontesCSS[chave];
  }
  function virarImagem(cv, paginas) {
    var meu = ++giro;
    var largura = 794, altura = paginas * A4;
    var xs = new XMLSerializer(), html = xs.serializeToString(cv); // XHTML: o SVG não aceita HTML solto
    var marca = '';
    for (var y = 0; y < altura + 190; y += 190) for (var x = -150; x < largura + 150; x += 300)
      marca += '<span style="left:' + (x + (y / 190 % 2 ? 150 : 0)) + 'px;top:' + y + 'px">VIDA A BORDO · PRÉVIA</span>';
    var quebras = Array.prototype.map.call($('quebras').children, function (q) { return xs.serializeToString(q); }).join('');
    Promise.all([textoCSS(), fontesDe(S.visual)]).then(function (r) {
      if (meu !== giro) return;
      var estilo = r[1] + '\n' + r[0] +
        '\n.quebra{position:absolute;left:0;right:0;height:0;border-top:2px dashed rgba(186,162,140,.9);z-index:2}' +
        '.quebra span{position:absolute;right:8px;top:-22px;font:700 12px Arial;color:#8a6d4f;background:#fff;padding:1px 6px;border-radius:4px}' +
        '.marca{position:absolute;inset:0;z-index:3;overflow:hidden}' +
        '.marca span{position:absolute;width:300px;text-align:center;transform:rotate(-30deg);font:700 22px Arial,sans-serif;color:rgba(128,138,150,.38);white-space:nowrap}';
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + largura + '" height="' + altura + '"><foreignObject width="100%" height="100%">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:' + largura + 'px;height:' + altura + 'px;background:#fff"><style>' + estilo.replace(/<\/style/gi, '') + '</style>' +
        html + quebras + '<div class="marca">' + marca + '</div></div></foreignObject></svg>';
      var xhtml = new XMLSerializer().serializeToString(new DOMParser().parseFromString(svg, 'image/svg+xml'));
      if (/parsererror/.test(xhtml)) throw new Error('svg');
      var img = new Image();
      img.onload = function () {
        if (meu !== giro) return;
        var tela = document.createElement('canvas');
        tela.width = Math.round(largura * RESOLUCAO); tela.height = Math.round(altura * RESOLUCAO);
        var ctx = tela.getContext('2d');
        ctx.drawImage(img, 0, 0, tela.width, tela.height);
        try { tela.toDataURL(); } catch (e) { return; } // navegador não deixou: fica a prévia de antes
        var alvo = $('previa-img');
        if (!alvo) { alvo = document.createElement('canvas'); alvo.id = 'previa-img'; alvo.className = 'previa-img'; alvo.setAttribute('role', 'img'); alvo.setAttribute('aria-label', 'Prévia do currículo com a marca Vida a Bordo'); moldura.appendChild(alvo); }
        alvo.width = tela.width; alvo.height = tela.height;
        alvo.getContext('2d').drawImage(tela, 0, 0);
        moldura.classList.add('em-imagem');
        cvBox.innerHTML = ''; // o CV sai da página: só a imagem fica
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xhtml);
    }).catch(function () { /* fica a prévia de antes */ });
  }
  var alturaCV = A4;
  function ajustarEscala() {
    var cv = cvBox.firstChild; if (cv) alturaCV = cv.offsetHeight;
    if (!moldura.clientWidth) return;
    var k = moldura.clientWidth / 794;
    escala.style.transform = 'scale(' + k + ')';
    moldura.style.height = (alturaCV * k) + 'px';
  }
  window.addEventListener('resize', ajustarEscala);
  var tMini;
  function miniaturas() {
    clearTimeout(tMini);
    tMini = setTimeout(function () {
      document.querySelectorAll('[data-mini]').forEach(function (el) {
        var v = clonar(S.visual), m = el.getAttribute('data-mini').split('|');
        v.layout = m[0]; v.fonte = m[1];
        el.innerHTML = htmlCV(v);
        proteger(el, []);
      });
    }, 80);
  }

  /* ================= Formulário ================= */
  function ler(c) { return c.split('.').reduce(function (o, k) { return o == null ? '' : o[k]; }, S); }
  function gravar(c, v) { var k = c.split('.'), o = S; for (var i = 0; i < k.length - 1; i++) o = o[k[i]]; o[k[k.length - 1]] = v; }
  var nId = 0;
  function campo(rotulo, caminho, o) {
    o = o || {};
    var id = 'c' + (nId++), v = ler(caminho), extra = '';
    if (o.lista) extra = ' list="' + id + 'l"';
    var entrada = o.area
      ? '<textarea id="' + id + '" data-c="' + caminho + '" rows="' + (o.linhas || 3) + '"' + (o.max ? ' maxlength="' + o.max + '"' : '') + ' placeholder="' + esc(o.ph || '') + '">' + esc(v) + '</textarea>'
      : '<input id="' + id + '" type="' + (o.tipo || 'text') + '" data-c="' + caminho + '" value="' + esc(v) + '" placeholder="' + esc(o.ph || '') + '"' + (o.auto ? ' autocomplete="' + o.auto + '"' : '') + extra + '>';
    if (o.lista) entrada += '<datalist id="' + id + 'l">' + o.lista.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist>';
    var cont = o.max ? '<small class="contador" data-cont="' + caminho + '">' + String(v || '').length + ' / ' + o.max + '</small>' : '';
    return '<div class="campo' + (o.cls ? ' ' + o.cls : '') + '"><label for="' + id + '">' + rotulo + (o.opcional ? ' <i>(opcional)</i>' : '') + '</label>' + entrada + (o.ajuda ? '<small>' + o.ajuda + '</small>' : '') + cont + '</div>';
  }
  function escolha(rotulo, caminho, opcoes, o) {
    o = o || {};
    var id = 'c' + (nId++), v = ler(caminho);
    return '<div class="campo' + (o.cls ? ' ' + o.cls : '') + '"><label for="' + id + '">' + rotulo + (o.opcional ? ' <i>(opcional)</i>' : '') + '</label><select id="' + id + '" data-c="' + caminho + '">' +
      (o.branco !== undefined ? '<option value="">' + o.branco + '</option>' : '') +
      opcoes.map(function (x) { var val = Array.isArray(x) ? x[0] : x, txt = Array.isArray(x) ? x[1] : x; return '<option value="' + esc(val) + '"' + (String(v) === String(val) ? ' selected' : '') + '>' + esc(txt) + '</option>'; }).join('') + '</select></div>';
  }
  function marca(rotulo, caminho) {
    return '<label class="marcar"><input type="checkbox" data-b="' + caminho + '"' + (ler(caminho) ? ' checked' : '') + '> ' + rotulo + '</label>';
  }
  function anos(de, ate) { var l = []; for (var a = de; a >= ate; a--) l.push(String(a)); return l; }
  var ANO = new Date().getFullYear();
  function mesAnoCampos(rot, base, caminhoMes, caminhoAno, futuro) {
    return '<div class="dupla"><div class="campo-rot">' + rot + '</div>' +
      escolha('Mês', base + caminhoMes, M.meses, { branco: 'Mês', cls: 'sem-rot' }) +
      escolha('Ano', base + caminhoAno, futuro ? anos(ANO + 12, ANO - 2) : anos(ANO + 1, ANO - 45), { branco: 'Ano', cls: 'sem-rot' }) + '</div>';
  }
  function chips(lista, acao, marcados) {
    return '<div class="chips">' + lista.map(function (x) {
      var on = marcados.indexOf(x) >= 0;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-' + acao + '="' + esc(x) + '">' + (on ? '✓ ' : '+ ') + esc(x) + '</button>';
    }).join('') + '</div>';
  }
  function dica(id) { return M.dicas[id] ? '<p class="dica">' + M.dicas[id] + '</p>' : ''; }
  function acoesItem(lista, i, total) {
    return '<div class="item-acoes">' +
      '<button type="button" class="mini-btn" data-mover="' + lista + ':' + i + ':-1"' + (i === 0 ? ' disabled' : '') + '>↑ Subir</button>' +
      '<button type="button" class="mini-btn" data-mover="' + lista + ':' + i + ':1"' + (i === total - 1 ? ' disabled' : '') + '>↓ Descer</button>' +
      '<button type="button" class="mini-btn perigo" data-remover="' + lista + ':' + i + '">Remover</button></div>';
  }
  var NOVO = {
    vistos: { tipo: 'US B1/B2', outro: '', mes: '', ano: '' }, idiomas: { idioma: '', nivel: 'Good' }, certificados: { nome: '', mes: '', ano: '' },
    iates: { tipo: 'M/Y', nome: '', nda: false, tamanho: '', unidade: 'm', cargo: '', contrato: 'Permanent', mesIni: '', anoIni: '', mesFim: '', anoFim: '', atual: false, area: '', hospedes: '', motores: '', topicos: '', saida: '' },
    trabalhos: { cargo: '', empresa: '', local: '', mesIni: '', anoIni: '', mesFim: '', anoFim: '', atual: false, topicos: '' },
    formacao: { anos: '', escola: '', curso: '' }, referencias: { nome: '', cargo: '', barco: '', contato: '' }
  };

  function secao(n, titulo, html, extraTitulo) {
    return '<section class="parte" id="parte-' + n + '"><h2><span>' + n + '.</span> ' + titulo + (extraTitulo || '') + '</h2>' + html + '</section>';
  }

  function parteModelo() {
    var combos = [];
    M.layouts.forEach(function (l) { M.fontes.forEach(function (f) { combos.push({ l: l, f: f }); }); });
    var total = combos.length;
    var filtrados = combos.filter(function (c) {
      var tipoOk = !filtroTipo || c.l.tipo === filtroTipo;
      return tipoOk && (!filtroLayout || c.l.id === filtroLayout);
    });
    var mostrar = verTodos ? filtrados : filtrados.slice(0, 12);
    var v = S.visual;
    var filtros = '<div class="chips filtros"><button type="button" class="chip' + (!filtroTipo ? ' on' : '') + '" data-filtro="">Todos</button>' +
      M.tipos.map(function (t) { return '<button type="button" class="chip' + (filtroTipo === t[0] ? ' on' : '') + '" data-filtro="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="campo filtro-estrutura"><label for="filtro-layout" class="sr">Estrutura</label><select id="filtro-layout"><option value="">Todas as estruturas</option>' +
      M.layouts.map(function (l) { return '<option value="' + l.id + '"' + (filtroLayout === l.id ? ' selected' : '') + '>' + l.nome + '</option>'; }).join('') + '</select></div>';
    var grade = '<div class="grade-modelos">' + mostrar.map(function (c) {
      var on = v.layout === c.l.id && v.fonte === c.f.id;
      var chave = c.l.id + '|' + c.f.id;
      return '<button type="button" class="modelo' + (on ? ' on' : '') + '" aria-pressed="' + on + '" aria-label="Modelo ' + c.l.nome + ', letra ' + c.f.nome + '" data-modelo="' + chave + '"><span class="mini-moldura" aria-hidden="true"><span class="mini" data-mini="' + chave + '"></span></span><b>' + c.l.nome + '</b><small>' + c.f.nome + '</small></button>';
    }).join('') + '</div>' +
      (filtrados.length > 12 ? '<button type="button" class="btn sec ver-todos" id="ver-todos">' + (verTodos ? 'Mostrar menos' : 'Mostrar todos os ' + filtrados.length) + '</button>' : '') +
      '<p class="leve dica-escuro">Quer o modelo escuro? Em <b>Cores</b>, logo abaixo, escolha <b>Versão escura</b>. Vale para todos os modelos.</p>';
    var lay = achar(M.layouts, v.layout), claro = achar(M.paletas, lay.paleta), esc = achar(M.paletas, lay.escura || lay.paleta);
    function bola(p) { return '<span class="bola" style="background:linear-gradient(135deg,' + p.papel + ' 50%,' + p.painel + ' 50%);box-shadow:inset 0 0 0 4px ' + p.dest + '"></span>'; }
    function botaoPaleta(p) { var on = v.paleta === p.id; return '<button type="button" class="paleta' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-paleta="' + p.id + '">' + bola(p) + p.nome + '</button>'; }
    var escuras = M.paletas.filter(function (p) { return luz(p.papel) < 0.4; }), claras = M.paletas.filter(function (p) { return luz(p.papel) >= 0.4; });
    var pal = '<div class="grade-paletas versoes">' +
      '<button type="button" class="paleta' + (!v.paleta && !v.escuro ? ' on' : '') + '" aria-pressed="' + (!v.paleta && !v.escuro) + '" data-versao="claro">' + bola(claro) + 'Cores do modelo</button>' +
      '<button type="button" class="paleta' + (!v.paleta && v.escuro ? ' on' : '') + '" aria-pressed="' + (!v.paleta && !!v.escuro) + '" data-versao="escuro">' + bola(esc) + 'Versão escura</button></div>' +
      '<p class="campo-rot">Claras</p><div class="grade-paletas">' + claras.map(botaoPaleta).join('') + '</div>' +
      '<p class="campo-rot">Escuras</p><div class="grade-paletas">' + escuras.map(botaoPaleta).join('') + '</div>';
    var dests = '<div class="bolinhas"><button type="button" class="bolinha auto' + (!v.destaque ? ' on' : '') + '" data-destaque="" aria-label="Cor de destaque da paleta">A</button>' +
      M.destaques.map(function (c) { return '<button type="button" class="bolinha' + (v.destaque === c ? ' on' : '') + '" style="background:' + c + '" data-destaque="' + c + '" aria-label="Destaque ' + c + '"></button>'; }).join('') +
      '<label class="bolinha livre"><span class="sr">Escolher outra cor de destaque</span><input type="color" id="cor-livre" value="' + (v.destaque || '#0082a0') + '"></label></div>';
    function seg(nome, chave, lista) {
      return '<div class="ajuste"><span>' + nome + '</span><div class="segmento" role="group" aria-label="' + nome + '">' + lista.map(function (o) {
        var on = String(v[chave]) === String(o[0]);
        return '<button type="button" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '" data-ajuste="' + chave + ':' + o[0] + '">' + o[1] + '</button>';
      }).join('') + '</div></div>';
    }
    var ajustes = '<details class="ajustes"><summary>Mais ajustes: foto, tamanho do texto, espaçamento</summary>' +
      seg('Foto', 'foto', [['circulo', 'Redonda'], ['arredondada', 'Cantos suaves'], ['quadrada', 'Quadrada'], ['nenhuma', 'Sem foto']]) +
      seg('Tamanho da foto', 'fotoTam', [[110, 'Pequena'], [140, 'Média'], [170, 'Grande']]) +
      seg('Texto', 'tamanho', [[0.92, 'Menor'], [1, 'Normal'], [1.08, 'Maior']]) +
      seg('Espaçamento', 'espaco', [[0.75, 'Compacto'], [1, 'Normal'], [1.3, 'Arejado']]) +
      '<label class="marcar"><input type="checkbox" data-v="titMaiusc"' + (v.titMaiusc ? ' checked' : '') + '> Títulos das seções em MAIÚSCULAS</label>' +
      '<label class="marcar"><input type="checkbox" data-v="nomeMaiusc"' + (v.nomeMaiusc ? ' checked' : '') + '> Nome em MAIÚSCULAS</label></details>';
    return secao(1, 'Modelo', dica('modelo') + filtros + grade, ' <em>' + filtrados.length + ' / ' + total + '</em>') +
      '<section class="parte sub"><h3>Cores</h3><p class="leve">Escolha a cor da página e depois o destaque. A prévia muda na hora.</p>' + pal + dests + ajustes + '</section>';
  }

  /* Foto: bloco grande no começo de "Sobre você", com prévia, instrução e aviso de erro.
     O botão é um <label> ligado ao <input type=file> escondido (dá para usar com Tab + Enter/Espaço). */
  function campoFoto() {
    var f = S.pessoal.foto, semFoto = S.visual.foto === 'nenhuma';
    return '<div class="foto-bloco' + (f ? ' tem' : '') + '" id="bloco-foto">' +
      '<div class="foto-previa">' + (f ? '<img src="' + f + '" alt="A foto que vai no seu CV">' : '<span class="foto-vazia" aria-hidden="true"></span>') + '</div>' +
      '<div class="foto-texto"><h3 id="foto-titulo">Sua foto ' + (f ? '<span class="ok-foto">✓ colocada</span>' : '<span class="falta-foto">(todo CV de Yacht tem foto)</span>') + '</h3>' +
      '<p class="leve">Foto de rosto, de frente e sorrindo, com os ombros à mostra. Fundo claro ou uma marina com barcos, boa luz, cabelo arrumado e roupa clara ou uniforme. Sem óculos escuros, boné ou outras pessoas na foto.</p>' +
      '<input type="file" id="foto" class="sr" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,image/*" aria-describedby="foto-status">' +
      '<div class="foto-acoes"><label for="foto" class="btn" id="btn-foto">' + (f ? 'Trocar a minha foto' : 'Escolher a minha foto') + '</label>' +
      (f ? '<button type="button" class="mini-btn perigo" id="tirar-foto">Tirar a foto</button>' : '') + '</div>' +
      '<p class="foto-status" id="foto-status" role="status" aria-live="polite">' +
      (semFoto && !f ? 'Você escolheu o modelo <b>Sem foto</b> em "Mais ajustes". Se quiser a foto, escolha Redonda, Cantos suaves ou Quadrada lá.' : '') + '</p>' +
      '</div></div>';
  }
  function statusFoto(txt, tipo) { var s = $('foto-status'); if (s) { s.innerHTML = txt; s.className = 'foto-status ' + (tipo || ''); } }

  function partes() {
    nId = 0;
    var p = 'pessoal.', h = '';
    h += parteModelo();
    h += secao(2, 'Área', dica('area') + '<div class="grade-area">' + Object.keys(M.departamentos).map(function (k) {
      var on = S.pessoal.departamento === k;
      return '<button type="button" class="area' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-dep="' + k + '">' + M.departamentos[k].nome + '</button>';
    }).join('') + '</div><p class="leve">Os cargos, certificados e habilidades sugeridos abaixo seguem a sua área.</p>');
    h += secao(3, 'Sobre você', dica('sobre') + campoFoto() +
      campo('Nome completo', p + 'nome', { auto: 'name', ph: 'Nome e sobrenome' }) +
      '<div class="dupla">' + campo('Cargo', p + 'cargo', { lista: dep().cargos, ph: 'Ex.: ' + dep().cargos[1] }) + campo('Segundo cargo', p + 'cargo2', { lista: dep().cargos, opcional: true }) + '</div>' +
      campo('Onde você está (cidade, país)', p + 'local', { ph: 'Ex.: Antibes, France' }) +
      '<div class="dupla">' + escolha('Disponível', p + 'disp', M.disponibilidade.concat([['date', 'A partir de uma data']])) +
      (S.pessoal.disp === 'date' ? campo('A partir de', p + 'dispData', { ph: 'Ex.: 1 March 2027' }) : '') + '</div>' +
      campo('Resumo', p + 'resumo', { area: true, max: 500, ph: 'Duas ou três linhas: sua experiência, tamanho dos barcos e o que você oferece a bordo.' }));
    h += secao(4, 'O que você procura', dica('procura') + campo('Cargo que você quer agora', 'procura.cargo', { lista: dep().cargos }) +
      '<div class="dupla">' + escolha('Tamanho do Yacht', 'procura.tamanho', M.tamanhos) + escolha('Privado ou charter', 'procura.uso', M.usos, { branco: 'Não mostrar' }) + '</div>' +
      '<div class="campo-rot">Tipo de contrato</div>' + chips(M.contratos, 'contrato', S.procura.contratos) +
      campo('Salário pretendido', 'procura.salario', { opcional: true, ajuda: 'A maioria deixa em branco.' }));
    h += secao(5, 'Contato', dica('contato') + '<div class="dupla">' + campo('WhatsApp / telefone', 'contato.telefone', { tipo: 'tel', auto: 'tel', ph: '+55 11 90000 0000' }) + campo('E-mail', 'contato.email', { tipo: 'email', auto: 'email' }) + '</div>' +
      campo('Instagram ou LinkedIn', 'contato.social', { opcional: true }));
    h += secao(6, 'Dados pessoais', dica('dados') +
      '<div class="dupla">' + campo('Data de nascimento', 'dados.nascimento', { tipo: 'date' }) + campo('Nacionalidade', 'dados.nacionalidade', { ph: 'Ex.: Brazilian', lista: M.nacionalidades }) + '</div>' +
      campo('Segundo passaporte', 'dados.passaporte2', { opcional: true, ph: 'Ex.: Italian' }) +
      '<div class="campo-rot">Vistos e documentos</div>' + S.vistos.map(function (x, i) {
        return '<fieldset class="item"><legend>Visto ' + (i + 1) + '</legend>' + escolha('Visto ou documento', 'vistos.' + i + '.tipo', M.vistos) +
          (x.tipo === 'Other' ? campo('Qual?', 'vistos.' + i + '.outro') : '') + mesAnoCampos('Validade', 'vistos.' + i + '.', 'mes', 'ano', true) +
          '<div class="item-acoes"><button type="button" class="mini-btn perigo" data-remover="vistos:' + i + '">Remover</button></div></fieldset>';
      }).join('') + '<button type="button" class="btn sec add" data-adicionar="vistos">+ Adicionar visto</button>' +
      '<div class="campo-rot">Idiomas</div>' + S.idiomas.map(function (x, i) {
        return '<div class="dupla linha-idioma">' + campo('Idioma', 'idiomas.' + i + '.idioma', { ph: 'Ex.: English', cls: 'sem-rot', lista: M.idiomasLista }) + escolha('Nível', 'idiomas.' + i + '.nivel', M.niveis, { cls: 'sem-rot' }) +
          '<button type="button" class="mini-btn perigo" data-remover="idiomas:' + i + '" aria-label="Remover idioma ' + (i + 1) + '">✕</button></div>';
      }).join('') + '<button type="button" class="btn sec add" data-adicionar="idiomas">+ Adicionar idioma</button>' +
      '<div class="dupla">' + escolha('Fumante', 'dados.fumante', M.fumante, { branco: 'Não mostrar' }) + escolha('Tatuagens', 'dados.tatuagens', M.tatuagens, { branco: 'Não mostrar' }) + '</div>' +
      '<div class="dupla">' + campo("Seaman's book", 'dados.seaman', { opcional: true, ph: 'Ex.: Malta' }) + campo('Carteira de motorista', 'dados.cnh', { opcional: true, ph: 'Ex.: Brazilian (B)' }) + '</div>');
    h += secao(7, 'Certificados', dica('certificados') + chips(dep().certificados, 'cert', S.certificados.map(function (x) { return x.nome; })) +
      S.certificados.map(function (x, i) {
        return '<fieldset class="item"><legend>Certificado ' + (i + 1) + '</legend>' + campo('Certificado', 'certificados.' + i + '.nome', { lista: todosCertificados(), ph: 'Comece a digitar para ver sugestões' }) + mesAnoCampos('Validade', 'certificados.' + i + '.', 'mes', 'ano', true) + acoesItem('certificados', i, S.certificados.length) + '</fieldset>';
      }).join('') + '<button type="button" class="btn sec add" data-adicionar="certificados">+ Adicionar certificado</button>');
    h += secao(8, 'Experiência em Yachts', dica('iates') + S.iates.map(function (x, i) {
      var b = 'iates.' + i + '.';
      return '<fieldset class="item"><legend>Yacht ' + (i + 1) + '</legend>' +
        '<div class="dupla">' + escolha('Tipo', b + 'tipo', M.tiposBarco) + campo('Nome do Yacht', b + 'nome') + '</div>' +
        marca('Confidencial (NDA): esconder o nome do Yacht', b + 'nda') +
        '<div class="dupla">' + campo('Tamanho', b + 'tamanho', { tipo: 'number', ph: '45' }) + escolha('Unidade', b + 'unidade', ['m', 'ft']) + '</div>' +
        '<div class="dupla">' + campo('Seu cargo', b + 'cargo', { lista: dep().cargos }) + escolha('Contrato', b + 'contrato', M.contratos, { branco: 'Não mostrar' }) + '</div>' +
        mesAnoCampos('Início', b, 'mesIni', 'anoIni') + (x.atual ? '' : mesAnoCampos('Fim', b, 'mesFim', 'anoFim')) + marca('Trabalho aqui agora', b + 'atual') +
        '<div class="dupla">' + campo('Área de navegação', b + 'area', { ph: 'Ex.: West Med, Caribbean', opcional: true }) + campo('Hóspedes / tripulação', b + 'hospedes', { ph: 'Ex.: 12 guests, 14 crew', opcional: true }) + '</div>' +
        (S.pessoal.departamento === 'engenharia' ? campo('Motores / geradores', b + 'motores', { ph: 'Ex.: 2 × MTU 16V 2000', opcional: true }) : '') +
        campo('O que você fazia (um por linha)', b + 'topicos', { area: true, linhas: 5, ph: 'Um tópico por linha, com números quando der.' }) +
        escolha('Motivo da saída', b + 'saida', M.saidas, { branco: 'Não mostrar', opcional: true }) +
        acoesItem('iates', i, S.iates.length) + '</fieldset>';
    }).join('') + '<button type="button" class="btn sec add" data-adicionar="iates">+ Adicionar Yacht</button>');
    h += secao(9, 'Outras experiências', dica('outras') + S.trabalhos.map(function (x, i) {
      var b = 'trabalhos.' + i + '.';
      return '<fieldset class="item"><legend>Trabalho ' + (i + 1) + '</legend>' +
        '<div class="dupla">' + campo('Cargo', b + 'cargo', { ph: 'Ex.: Waitress' }) + campo('Empresa', b + 'empresa', { ph: 'Ex.: Luxury Hotel' }) + '</div>' +
        campo('Cidade, país', b + 'local', { opcional: true }) +
        mesAnoCampos('Início', b, 'mesIni', 'anoIni') + (x.atual ? '' : mesAnoCampos('Fim', b, 'mesFim', 'anoFim')) + marca('Trabalho aqui agora', b + 'atual') +
        campo('O que você fazia (um por linha)', b + 'topicos', { area: true, linhas: 3 }) + acoesItem('trabalhos', i, S.trabalhos.length) + '</fieldset>';
    }).join('') + '<button type="button" class="btn sec add" data-adicionar="trabalhos">+ Adicionar trabalho</button>' +
      '<label class="marcar destaque-marcar"><input type="checkbox" data-raiz="juntar"' + (S.juntar ? ' checked' : '') + '> No CV, mostrar Yachts e outros trabalhos numa lista só, por data <i>(é como a gente faz)</i></label>');
    h += secao(10, 'Habilidades', dica('habilidades') + chips(dep().habilidades, 'hab', S.habilidades) + campo('Outras habilidades, separadas por vírgula', 'outrasHab', { ph: 'Ex.: First aid, Photography' }));
    h += secao(11, 'Formação', dica('formacao') + S.formacao.map(function (x, i) {
      var b = 'formacao.' + i + '.';
      return '<fieldset class="item"><legend>Formação ' + (i + 1) + '</legend>' + campo('Anos', b + 'anos', { ph: 'Ex.: 2016 – 2019' }) + campo('Escola', b + 'escola') + campo('Curso', b + 'curso') + acoesItem('formacao', i, S.formacao.length) + '</fieldset>';
    }).join('') + '<button type="button" class="btn sec add" data-adicionar="formacao">+ Adicionar formação</button>');
    h += secao(12, 'Referências', dica('referencias') + marca('Escrever só "References available on request"', 'referenciasPedido') +
      (S.referenciasPedido ? '' : S.referencias.map(function (x, i) {
        var b = 'referencias.' + i + '.';
        return '<fieldset class="item"><legend>Referência ' + (i + 1) + '</legend>' + campo('Nome', b + 'nome', { ph: 'Ex.: Capt. Sam Taylor' }) +
          '<div class="dupla">' + campo('Cargo', b + 'cargo', { ph: 'Ex.: Captain' }) + campo('Yacht ou empresa', b + 'barco') + '</div>' + campo('Contato', b + 'contato', { opcional: true }) + acoesItem('referencias', i, S.referencias.length) + '</fieldset>';
      }).join('') + '<button type="button" class="btn sec add" data-adicionar="referencias">+ Adicionar referência</button>'));
    h += secao(13, 'Hobbies', dica('hobbies') + campo('Hobbies, um por linha', 'hobbies', { area: true, linhas: 3, opcional: true }));
    h += secao(14, 'Organizar o CV', dica('organizar') + '<p class="leve">Mude a ordem, esconda, troque o título e escolha se cada parte fica na coluna lateral.</p><ol class="secoes">' + S.ordem.map(function (id, i) {
      var oculta = S.ocultas.indexOf(id) >= 0, area = S.areas[id] || M.secoes[id].area, lay = achar(M.layouts, S.visual.layout);
      return '<li class="' + (oculta ? 'oculta' : '') + '"><div class="sec-topo"><b>' + M.secoes[id].nome + '</b><span class="sec-botoes">' +
        '<button type="button" class="mini-btn" data-ordem="' + i + ':-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="Subir ' + M.secoes[id].nome + '">↑</button>' +
        '<button type="button" class="mini-btn" data-ordem="' + i + ':1"' + (i === S.ordem.length - 1 ? ' disabled' : '') + ' aria-label="Descer ' + M.secoes[id].nome + '">↓</button></span></div>' +
        '<div class="sec-ops"><label class="marcar"><input type="checkbox" data-mostrar="' + id + '"' + (oculta ? '' : ' checked') + '> Mostrar</label>' +
        (lay.lado ? '<label class="marcar"><input type="checkbox" data-lado="' + id + '"' + (area === 'lado' ? ' checked' : '') + '> Na coluna lateral</label>' : '') +
        '<label class="tit-sec"><span>Título</span><input data-titulo="' + id + '" value="' + esc(S.titulos[id] || '') + '" placeholder="' + esc(M.secoes[id].titulo) + '"></label></div></li>';
    }).join('') + '</ol>');
    h += parteFinal();
    return h;
  }

  function conferir() {
    var f = [];
    if (S.exemplo) f.push('Ainda tem dados do exemplo (Sofia Almeida). Troque pelos seus.');
    if (!S.pessoal.nome) f.push('Falta o seu nome.');
    if (!S.contato.email && !S.contato.telefone) f.push('Falta um contato (WhatsApp ou e-mail).');
    if (!S.pessoal.foto && S.visual.foto !== 'nenhuma') f.push('<b>Falta a sua foto.</b> CV de Yacht tem foto. <a href="#bloco-foto">Colocar a foto</a> (na parte 3, Sobre você).');
    var c = S.certificados.map(function (x) { return x.nome.toLowerCase(); }).join(' ');
    if (c.indexOf('stcw') < 0) f.push('Não vi o STCW nos certificados. Se já tem, coloque.');
    if (c.indexOf('eng1') < 0 && c.indexOf('eng 1') < 0) f.push('Não vi o ENG1 nos certificados. Se já tem, coloque.');
    if (!S.iates.length && !S.trabalhos.length) f.push('Coloque pelo menos uma experiência.');
    if (!S.vistos.some(function (v) { return v.tipo === 'US B1/B2'; })) f.push('Os Yachts pedem o visto B1/B2. Se já tem, coloque.');
    return f;
  }
  function parteFinal() {
    var f = conferir();
    if (PAGO) return '<section class="parte final" id="parte-baixar"><h2>Baixar o meu CV</h2>' +
      (f.length ? '<div class="conferir"><b>Antes de baixar, confira:</b><ul>' + f.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="pagar"><button type="button" class="btn grande" id="baixar-pdf">Baixar o PDF</button>' +
      '<p class="leve">Na janela que abrir, escolha <b>Salvar como PDF</b> e deixe as margens em <b>Nenhuma</b>. Pode corrigir e baixar de novo pelo link do seu e-mail.</p></div>' +
      '<div class="proximo"><b>E agora?</b><p>CV pronto é o primeiro passo. Na mentoria eu te acompanho no resto: documentos, onde e como aplicar, entrevistas e o primeiro embarque.</p><a class="btn sec" href="' + RAIZ + 'mentoria/">Conhecer a mentoria</a></div></section>';
    return '<section class="parte final" id="parte-baixar"><h2>Conferir e baixar</h2>' +
      (f.length ? '<div class="conferir"><b>Antes de baixar, confira:</b><ul>' + f.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : '<div class="conferir ok"><b>Tudo certo!</b> O seu CV tem o que os capitães olham primeiro.</div>') +
      '<div class="pagar"><p class="preco">' + PRECO + '</p>' + (TESTE_GRATIS ? '<p><b>Versão de teste: de graça para você.</b> Depois me conta o que achou?</p>' : '') + '<p>Você recebe o PDF limpo, sem a marca de prévia, em alta qualidade, pronto para mandar para agências e capitães.</p>' +
      '<button type="button" class="btn grande" id="pagar">' + (TESTE_GRATIS ? 'Baixar o meu CV de graça' : 'Pagar e baixar o meu CV') + '</button>' +
      '<p class="leve">Prefere que a gente monte por você, com diagnóstico do seu perfil? Conheça a <a href="../curriculo/">Criação de Currículo</a>.</p></div>' +
      '<button type="button" class="mini-btn perigo recomecar" id="recomecar">Começar de novo</button></section>';
  }

  function blocoCVAntigo() {
    return '<section class="antigo" aria-labelledby="t-antigo"><h2 id="t-antigo">Já tem um CV?</h2>' +
      '<p>Mande o seu CV (PDF ou Word) que a gente preenche tudo para você, já em inglês e no padrão dos Yachts. Depois é só escolher o modelo e conferir.</p>' +
      '<label class="marcar"><input type="checkbox" id="aceite-ia"><span>Autorizo que a inteligência artificial (Anthropic) leia o meu CV só para preencher os campos. <a href="../privacidade/" target="_blank" rel="noopener">Privacidade</a></span></label>' +
      '<label class="marcar"><input type="checkbox" id="guardar-cv"><span>Opcional: pode guardar o meu CV para melhorar o montador. Se não marcar, o arquivo não fica guardado.</span></label>' +
      '<div class="antigo-acoes"><label class="btn" id="btn-antigo" for="arquivo-antigo">Enviar meu CV</label><input type="file" id="arquivo-antigo" class="sr" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain">' +
      '<span class="leve">ou arraste o arquivo aqui · PDF, DOCX, TXT</span></div>' +
      '<p class="antigo-status" id="antigo-status" role="status" aria-live="polite"></p></section>';
  }

  /* ================= Mostrar e atualizar ================= */
  var form = $('form');
  function montar() {
    var y = window.scrollY, foco = document.activeElement;
    var focoCaminho = foco && (foco.getAttribute('data-c') || foco.getAttribute('data-titulo') || foco.getAttribute('data-b'));
    form.innerHTML = (PAGO ? '' : blocoCVAntigo()) + partes();
    window.scrollTo(0, y);
    if (focoCaminho) { var el = form.querySelector('[data-c="' + focoCaminho + '"],[data-titulo="' + focoCaminho + '"],[data-b="' + focoCaminho + '"]'); if (el) el.focus(); }
    if (S.exemplo && !PAGO) form.insertAdjacentHTML('afterbegin', '<div class="aviso-exemplo">Os dados abaixo são de exemplo. <button type="button" class="mini-btn" id="limpar-exemplo">Apagar o exemplo e começar o meu</button></div>');
  }
  function mudou(remontar) { salvar(); if (remontar) montar(); desenhar(); }
  function atualizarFinal() { var f = $('parte-baixar'); if (f) f.outerHTML = parteFinal(); }

  document.addEventListener('input', function (e) {
    var t = e.target, c = t.getAttribute('data-c');
    if (c) {
      gravar(c, t.value);
      var cont = form.querySelector('[data-cont="' + c + '"]'); if (cont) cont.textContent = t.value.length + ' / ' + t.maxLength;
      salvar(); desenhar();
    } else if (t.hasAttribute('data-titulo')) { S.titulos[t.getAttribute('data-titulo')] = t.value; salvar(); desenhar(); }
    else if (t.id === 'cor-livre') { S.visual.destaque = t.value; salvar(); desenhar(); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target, a;
    if (t.tagName === 'SELECT' && t.getAttribute('data-c')) {
      var c = t.getAttribute('data-c');
      if (/\.tipo$|pessoal\.disp$/.test(c)) return mudou(true);
      return atualizarFinal();
    }
    if (t.tagName === 'INPUT' && t.getAttribute('data-c')) return atualizarFinal();
    if ((a = t.getAttribute('data-b'))) { gravar(a, t.checked); return mudou(true); }
    if ((a = t.getAttribute('data-raiz'))) { S[a] = t.checked; return mudou(true); }
    if ((a = t.getAttribute('data-v'))) { S.visual[a] = t.checked; return mudou(); }
    if ((a = t.getAttribute('data-mostrar'))) {
      S.ocultas = S.ocultas.filter(function (x) { return x !== a; }); if (!t.checked) S.ocultas.push(a);
      t.closest('li').classList.toggle('oculta', !t.checked); return mudou();
    }
    if ((a = t.getAttribute('data-lado'))) { S.areas[a] = t.checked ? 'lado' : 'principal'; return mudou(); }
    if (t.id === 'filtro-layout') { filtroLayout = t.value; return mudou(true); }
    if (t.id === 'cor-livre') return mudou(true);
    if (t.id === 'foto' && t.files[0]) return carregarFoto(t.files[0]);
    if (t.id === 'arquivo-antigo' && t.files[0]) return enviarAntigo(t.files[0]);
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var a;
    if ((a = b.getAttribute('data-modelo')) !== null) { var m = a.split('|'); S.visual.layout = m[0]; S.visual.fonte = m[1]; return mudou(true); }
    if ((a = b.getAttribute('data-filtro')) !== null) { filtroTipo = a; return mudou(true); }
    if ((a = b.getAttribute('data-paleta')) !== null) { S.visual.paleta = a; S.visual.escuro = false; S.visual.destaque = ''; return mudou(true); }
    if ((a = b.getAttribute('data-versao')) !== null) { S.visual.paleta = ''; S.visual.escuro = a === 'escuro'; S.visual.destaque = ''; return mudou(true); }
    if ((a = b.getAttribute('data-destaque')) !== null) { S.visual.destaque = a; return mudou(true); }
    if ((a = b.getAttribute('data-ajuste')) !== null) { var p = a.split(':'); S.visual[p[0]] = isNaN(+p[1]) ? p[1] : +p[1]; return mudou(true); }
    if ((a = b.getAttribute('data-dep')) !== null) { S.pessoal.departamento = a; return mudou(true); }
    if ((a = b.getAttribute('data-contrato')) !== null) { alternarTexto(S.procura.contratos, a); return mudou(true); }
    if ((a = b.getAttribute('data-hab')) !== null) { alternarTexto(S.habilidades, a); return mudou(true); }
    if ((a = b.getAttribute('data-cert')) !== null) {
      var i = S.certificados.map(function (x) { return x.nome; }).indexOf(a);
      if (i >= 0) S.certificados.splice(i, 1); else S.certificados.push({ nome: a, mes: '', ano: '' });
      return mudou(true);
    }
    if ((a = b.getAttribute('data-adicionar')) !== null) {
      S[a].push(clonar(NOVO[a])); mudou(true);
      var botao = form.querySelector('[data-adicionar="' + a + '"]'), item = botao && botao.previousElementSibling;
      if (item) { var c = item.querySelector('input:not([type=checkbox]),select,textarea'); if (c) c.focus(); }
      return;
    }
    if ((a = b.getAttribute('data-remover')) !== null) { var r = a.split(':'); S[r[0]].splice(+r[1], 1); return mudou(true); }
    if ((a = b.getAttribute('data-mover')) !== null) { var mv = a.split(':'); trocar(S[mv[0]], +mv[1], +mv[1] + +mv[2]); return mudou(true); }
    if ((a = b.getAttribute('data-ordem')) !== null) { var o = a.split(':'); trocar(S.ordem, +o[0], +o[0] + +o[1]); return mudou(true); }
    if ((a = b.getAttribute('data-vista')) !== null) { document.body.setAttribute('data-vista', a); document.querySelectorAll('[data-vista]').forEach(function (x) { if (x.tagName === 'BUTTON') x.setAttribute('aria-pressed', x.getAttribute('data-vista') === a); }); ajustarEscala(); window.scrollTo(0, $('vistas').offsetTop); return; }
    if (b.id === 'ver-todos') { verTodos = !verTodos; return mudou(true); }
    if (b.id === 'tirar-foto') { S.pessoal.foto = ''; return mudou(true); }
    if (b.id === 'limpar-exemplo') { var v = S.visual, d = S.pessoal.departamento, ft = S.pessoal.foto; S = novoEstado(false); S.visual = v; S.pessoal.departamento = d; S.pessoal.foto = ft; return mudou(true); }
    if (b.id === 'recomecar') { if (confirm('Apagar tudo o que você preencheu e começar de novo?')) { S = novoEstado(false); mudou(true); window.scrollTo(0, 0); } return; }
    if (b.id === 'baixar-topo') { if (PAGO) { baixarPDF(); return; } document.body.setAttribute('data-vista', 'editar'); $('parte-baixar').scrollIntoView({ behavior: 'smooth' }); return; }
    if (b.id === 'pagar') { abrirPagamento(); return; }
    if (b.id === 'seguir-sem-foto') { abrirPagamento(true); return; }
    if (b.id === 'ir-para-foto') { $('dialogo').close(); document.body.setAttribute('data-vista', 'editar'); $('bloco-foto').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('foto').focus(); return; }
    if (b.id === 'baixar-pdf') { baixarPDF(); return; }
    if (b.id === 'fechar-dialogo') { $('dialogo').close(); return; }
    if (b.id === 'copiar-pix') { copiarPix(b); return; }
  });
  function trocar(l, i, j) { if (j < 0 || j >= l.length) return; var t = l[i]; l[i] = l[j]; l[j] = t; }
  function alternarTexto(l, x) { var i = l.indexOf(x); if (i >= 0) l.splice(i, 1); else l.push(x); }

  // Foto: corta em quadrado e reduz para 500 px antes de guardar.
  function carregarFoto(arq) {
    var entrada = $('foto');
    function falhou(txt) { statusFoto(txt, 'erro'); if (entrada) entrada.value = ''; }
    if (arq.type && !/^image\//.test(arq.type)) return falhou('Esse arquivo não é uma foto. Escolha uma foto em JPG ou PNG.');
    if (arq.size > 25 * 1024 * 1024) return falhou('Essa foto é grande demais (mais de 25 MB). Mande uma versão menor ou tire um print dela.');
    statusFoto('Carregando a sua foto…', 'lendo');
    var leitor = new FileReader();
    leitor.onerror = function () { falhou('Não conseguimos abrir essa foto. Tente de novo ou escolha outra.'); };
    leitor.onload = function () {
      var img = new Image();
      img.onerror = function () {
        falhou(/heic|heif/i.test(arq.type + arq.name)
          ? 'Essa foto está no formato do iPhone (HEIC), que este navegador não abre. Envie a foto direto pelo celular, ou tire um print dela e envie o print.'
          : 'Não conseguimos abrir essa foto. Escolha uma foto em JPG ou PNG.');
      };
      img.onload = function () {
        var lado = Math.min(img.width, img.height), c = document.createElement('canvas');
        c.width = c.height = 500;
        c.getContext('2d').drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 500, 500);
        S.pessoal.foto = c.toDataURL('image/jpeg', 0.85);
        if (S.visual.foto === 'nenhuma') S.visual.foto = 'circulo'; // colocou foto: ela aparece no CV
        mudou(true);
        statusFoto('Pronto! A sua foto já está no CV. Confira na prévia.', 'ok');
        var b = $('btn-foto'); if (b) b.focus();
      };
      img.src = leitor.result;
    };
    leitor.readAsDataURL(arq);
  }

  /* ================= CV antigo: a IA preenche ================= */
  function status(txt, tipo) { var s = $('antigo-status'); if (s) { s.textContent = txt; s.className = 'antigo-status ' + (tipo || ''); } }
  function enviarAntigo(arq) {
    if (!$('aceite-ia').checked) { status('Marque a autorização acima para a gente poder ler o seu CV.', 'erro'); $('arquivo-antigo').value = ''; $('aceite-ia').focus(); return; }
    if (arq.size > 4 * 1024 * 1024) { status('O arquivo passa de 4 MB. Mande uma versão menor.', 'erro'); return; }
    if (!/\.(pdf|docx|txt)$/i.test(arq.name)) { status('Mande o CV em PDF, Word (.docx) ou TXT.', 'erro'); return; }
    status('Lendo o seu CV… isso leva uns 20 segundos.', 'lendo');
    var dados = new FormData();
    dados.append('arquivo', arq);
    dados.append('departamento', S.pessoal.departamento);
    if ($('guardar-cv') && $('guardar-cv').checked) dados.append('guardar', '1');
    fetch(CRM + '/api/cv-leitura', { method: 'POST', body: dados })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || !res.j.ok) throw nosso(res.j && res.j.erro);
        preencher(res.j.cv);
        status('Pronto! Preenchemos o que encontramos no seu CV. Confira cada parte antes de baixar.', 'ok');
        $('parte-1').scrollIntoView({ behavior: 'smooth' });
      })
      .catch(function (e) { status(e.nosso ? e.message : 'Não conseguimos ler o seu CV agora. Tente de novo em alguns minutos ou preencha abaixo.', 'erro'); })
      .then(function () { var a = $('arquivo-antigo'); if (a) a.value = ''; });
  }
  function preencher(cv) {
    var base = vazio(), foto = S.pessoal.foto;
    ['pessoal', 'procura', 'contato', 'dados'].forEach(function (k) { base[k] = Object.assign(base[k], cv[k] || {}); });
    ['vistos', 'idiomas', 'certificados', 'iates', 'trabalhos', 'habilidades', 'formacao', 'referencias'].forEach(function (k) { if (Array.isArray(cv[k])) base[k] = cv[k].map(function (x) { return typeof x === 'object' ? Object.assign(clonar(NOVO[k] || {}), x) : x; }); });
    base.hobbies = cv.hobbies || ''; base.outrasHab = cv.outrasHab || '';
    base.referenciasPedido = !base.referencias.length;
    base.pessoal.foto = foto; // a foto que a pessoa já colocou continua (o exemplo não tem foto)
    if (!base.pessoal.departamento || !M.departamentos[base.pessoal.departamento]) base.pessoal.departamento = S.pessoal.departamento;
    var visual = S.visual, ordem = S.ordem, ocultas = S.ocultas, titulos = S.titulos, areas = S.areas, juntar = S.juntar;
    S = base; S.exemplo = false; S.visual = visual; S.ordem = ordem; S.ocultas = ocultas; S.titulos = titulos; S.areas = areas; S.juntar = juntar;
    mudou(true);
  }
  // Arrastar o arquivo para o quadro
  document.addEventListener('dragover', function (e) { if (e.target.closest && e.target.closest('.antigo')) { e.preventDefault(); e.target.closest('.antigo').classList.add('arrastando'); } });
  document.addEventListener('dragleave', function (e) { var a = e.target.closest && e.target.closest('.antigo'); if (a) a.classList.remove('arrastando'); });
  document.addEventListener('drop', function (e) {
    var a = e.target.closest && e.target.closest('.antigo'); if (!a) return;
    e.preventDefault(); a.classList.remove('arrastando');
    if (e.dataTransfer.files[0]) enviarAntigo(e.dataTransfer.files[0]);
  });

  /* ================= Pagamento (R$ 67) ================= */
  // Teste fechado: o CV sai de graça (preço riscado). No lançamento: false aqui e TESTE_GRATIS = false no CRM (src/lib/montador.ts).
  var TESTE_GRATIS = true;
  var PRECO = TESTE_GRATIS ? '<s>R$ 67</s> R$ 0' : 'R$ 67';
  if (TESTE_GRATIS) document.querySelectorAll('[data-preco]').forEach(function (el) { el.innerHTML = el.getAttribute('data-preco') + PRECO; });
  var espera = null;
  function abrirPagamento(semFotoOk) {
    var d = $('dialogo'), p = S.pessoal, c = S.contato;
    if (S.exemplo) { d.innerHTML = '<h2>Falta o seu CV</h2><p>A prévia ainda está com os dados de exemplo. Apague o exemplo e preencha com os seus dados antes de pagar.</p><button type="button" class="btn" id="fechar-dialogo">Voltar</button>'; d.showModal(); return; }
    if (!p.foto && S.visual.foto !== 'nenhuma' && !semFotoOk) {
      d.innerHTML = '<h2>O seu CV está sem foto</h2><p>Nos Yachts, o capitão e a agência olham a foto primeiro. CV sem foto costuma ser deixado de lado.</p>' +
        '<p class="leve">Coloque uma foto de rosto, de frente e sorrindo, com fundo claro ou numa marina com barcos. Leva um minuto.</p>' +
        '<div class="dialogo-acoes"><button type="button" class="btn sec" id="seguir-sem-foto">Continuar sem foto</button><button type="button" class="btn" id="ir-para-foto">Colocar a minha foto</button></div>';
      if (d.open) d.close(); d.showModal(); $('ir-para-foto').focus(); return;
    }
    if (d.open) d.close();
    d.innerHTML = '<form id="form-pagar" novalidate><h2>' + (TESTE_GRATIS ? 'Baixar o meu CV · ' : 'Pagar e baixar · ') + PRECO + '</h2>' +
      '<p class="leve">' + (TESTE_GRATIS ? 'O seu CV abre na hora e o link para baixar também chega no seu e-mail.' : 'O link para baixar o PDF chega no seu e-mail assim que o pagamento for aprovado.') + ' Pode corrigir e baixar de novo durante 30 dias.</p>' +
      '<label class="campo"><span>Nome completo</span><input name="nome" autocomplete="name" required value="' + esc(p.nome) + '"></label>' +
      '<label class="campo"><span>E-mail (o link chega aqui)</span><input name="email" type="email" autocomplete="email" required value="' + esc(c.email) + '"></label>' +
      '<label class="campo"><span>WhatsApp com DDD</span><input name="whatsapp" type="tel" autocomplete="tel" required value="' + esc(c.telefone) + '"></label>' +
      '<label class="marcar"><input type="checkbox" name="aceite" required><span>Li a <a href="' + RAIZ + 'privacidade/" target="_blank" rel="noopener">Política de Privacidade</a> e autorizo receber o link e os avisos deste pedido por e-mail e WhatsApp.</span></label>' +
      '<p class="erro-pagar" id="erro-pagar" role="alert"></p>' +
      '<div class="dialogo-acoes"><button type="button" class="btn sec" id="fechar-dialogo">Voltar</button><button type="submit" class="btn">' + (TESTE_GRATIS ? 'Liberar o meu CV' : 'Ir para o pagamento') + '</button></div></form>';
    d.showModal();
  }
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'form-pagar') return;
    e.preventDefault();
    var f = e.target, erro = $('erro-pagar'), botao = f.querySelector('[type=submit]');
    var nome = f.nome.value.trim(), email = f.email.value.trim(), zap = f.whatsapp.value.trim();
    if (nome.length < 3) { erro.textContent = 'Coloque o seu nome completo.'; f.nome.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { erro.textContent = 'Confira o e-mail: é para ele que vai o link.'; f.email.focus(); return; }
    if (zap.replace(/\D/g, '').length < 10) { erro.textContent = 'Coloque o WhatsApp com DDD.'; f.whatsapp.focus(); return; }
    if (!f.aceite.checked) { erro.textContent = 'Marque a autorização para a gente poder mandar o link.'; f.aceite.focus(); return; }
    erro.textContent = ''; botao.disabled = true; botao.textContent = TESTE_GRATIS ? 'Liberando…' : 'Abrindo o pagamento…';
    chamar('pedido', { nome: nome, email: email, whatsapp: zap, aceite: true, cv: S }).then(function (r) {
      if (!r.ok) throw nosso(r.erro);
      telaPix(r, email);
    }).catch(function (e) {
      erro.textContent = e.nosso ? e.message : 'Não conseguimos abrir o pagamento agora. Tente de novo em alguns minutos.';
      botao.disabled = false; botao.textContent = TESTE_GRATIS ? 'Liberar o meu CV' : 'Ir para o pagamento';
    });
  });
  function telaPix(r, email) {
    var d = $('dialogo');
    if (r.pago) { location.href = 'baixar/?p=' + r.id + '&t=' + encodeURIComponent(r.token) + (params.get('crm') ? '&crm=' + encodeURIComponent(CRM) : ''); return; }
    var pix = r.pix ? '<div class="pix"><b>Pix · R$ 67</b><p class="leve">Copie o código e pague no app do seu banco. A confirmação é automática.</p>' +
      '<textarea readonly id="pix-codigo" aria-label="Código Pix copia e cola">' + esc(r.pix.copiaCola) + '</textarea>' +
      '<button type="button" class="btn" id="copiar-pix">Copiar código Pix</button>' + (r.pix.link ? ' <a class="leve" href="' + esc(r.pix.link) + '" target="_blank" rel="noopener">Ver o QR Code</a>' : '') + '</div>' : '';
    var cartao = r.cartao ? '<div class="pix"><b>Cartão de crédito</b><p class="leve">Abre a página segura do Mercado Pago.</p><a class="btn sec" href="' + esc(r.cartao) + '" target="_blank" rel="noopener">Pagar com cartão</a></div>' : '';
    if (!pix && !cartao) { d.innerHTML = '<h2>Pagamento indisponível</h2><p>O pagamento não abriu agora. Seu CV está salvo neste navegador: tente de novo daqui a pouco ou chame a gente no <a href="https://vidabordodeyachts.com.br/whatsapp" target="_blank" rel="noopener">WhatsApp</a>.</p><button type="button" class="btn" id="fechar-dialogo">Voltar</button>'; return; }
    d.innerHTML = '<h2>Falta só pagar</h2>' + pix + cartao +
      '<p class="esperando" role="status" aria-live="polite" id="esperando">Esperando a confirmação do pagamento… Assim que cair, o seu CV abre aqui e o link chega em <b>' + esc(email) + '</b>.</p>' +
      '<div class="dialogo-acoes"><button type="button" class="btn sec" id="fechar-dialogo">Fechar</button></div>';
    var link = 'baixar/?p=' + r.id + '&t=' + encodeURIComponent(r.token) + (params.get('crm') ? '&crm=' + encodeURIComponent(CRM) : '');
    clearInterval(espera);
    espera = setInterval(function () {
      if (!d.open) { clearInterval(espera); return; }
      chamar('situacao', { id: r.id, token: r.token }).then(function (s) {
        if (s.ok && s.pago) { clearInterval(espera); $('esperando').innerHTML = '<b>Pagamento aprovado!</b> Abrindo o seu CV…'; location.href = link; }
      }).catch(function () {});
    }, 5000);
  }
  function copiarPix(b) {
    var t = $('pix-codigo'); t.select();
    (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).catch(function () { document.execCommand('copy'); })
      .then(function () { b.textContent = 'Copiado!'; setTimeout(function () { b.textContent = 'Copiar código Pix'; }, 2500); });
  }

  /* ================= Página de baixar (depois de pago) ================= */
  function baixarPDF() {
    var b = $('baixar-pdf');
    function imprimir() { if (b) { b.disabled = false; b.textContent = 'Baixar o PDF'; } window.print(); }
    if (!podeEditar) { imprimir(); return; }
    if (b) { b.disabled = true; b.textContent = 'Preparando…'; }
    chamar('atualizar', { id: PEDIDO.id, token: PEDIDO.token, cv: S }).then(imprimir, imprimir);
  }
  function abrirPago() {
    var msg = $('msg-pago');
    function aviso(t) { msg.innerHTML = t; msg.hidden = false; }
    if (!PEDIDO.id || !PEDIDO.token) { aviso('Link incompleto. Abra o link que chegou no seu e-mail.'); return; }
    chamar('situacao', { id: PEDIDO.id, token: PEDIDO.token, cv: true }).then(function (r) {
      if (!r.ok) { aviso(esc(r.erro || 'Não encontramos este pedido.')); return; }
      if (!r.pago) { aviso('Estamos esperando a confirmação do pagamento. Esta página atualiza sozinha.'); setTimeout(abrirPago, 6000); return; }
      podeEditar = r.podeEditar;
      if (!S || !podeEditar) S = r.dados;
      if (!S) { aviso('O seu CV não está mais guardado. Chame a gente no <a href="https://vidabordodeyachts.com.br/whatsapp">WhatsApp</a>.'); return; }
      S.exemplo = false;
      salvar();
      msg.hidden = true;
      document.body.classList.add('liberado');
      if (!podeEditar) document.body.classList.add('sem-edicao');
      montar(); desenhar();
    }).catch(function () { aviso('Não conseguimos abrir o seu CV agora. Tente de novo em alguns minutos.'); });
  }

  // Prévia: sem botão direito e sem arrastar; impressão bloqueada no CSS.
  moldura.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  moldura.addEventListener('dragstart', function (e) { e.preventDefault(); });

  if (PAGO) abrirPago(); else { montar(); desenhar(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (S) desenhar(); });
})();
