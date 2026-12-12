/* Plan Dual · diseño del certificado (frente y dorso), QR y descarga en PDF.
   Lo usan certificado.html (estudiantes), certificados.html (impresión DGETyFP) y validar.html.
   Requiere: assets/perfiles.js y la librería qrcode-generator. */
(function () {
  /* ===== EDITAR ACÁ ===== */
  var FECHA_EMISION = 'Córdoba, diciembre de 2026';
  var RESOLUCION = 'Resolución Ministerial N.° 28/2026';
  // Firmas: completar «nombre» cuando estén confirmados (vacío = solo la línea y el cargo)
  var FIRMAS = [
    { cargo: 'Director/a de la escuela', nombre: '' },
    { cargo: 'Representante de la empresa', nombre: '' },
    { cargo: 'Director General de Educación Técnica y Formación Profesional', nombre: '' },
    { cargo: 'Ministro de Educación de la Provincia de Córdoba', nombre: '' }
  ];
  // Logos de empresas: palabra clave del nombre (en mayúsculas) → archivo en assets/empresas/
  // Ej.: 'FUMISCOR': 'assets/empresas/fumiscor.png'
  // Logos de empresas: ver assets/empresas.js
  /* ====================== */

  var BASE = location.href.replace(/[^/]*([?#].*)?$/, '');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function titulo(s) {
    return String(s || '').toLowerCase().replace(/(^|[\s\-'.])([a-záéíóúñü])/g, function (m, a, b) { return a + b.toUpperCase(); })
      .replace(/\b(De|Del|La|Las|Los|Y|E)\b/g, function (w) { return w.toLowerCase(); }).replace(/^./, function (c) { return c.toUpperCase(); });
  }
  function dniFmt(d) { d = String(d || ''); return /^\d{7,9}$/.test(d) ? d.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : d; }
  function urlValidar(codigo) { return BASE + 'validar.html?c=' + encodeURIComponent(codigo); }
  function urlSaberes(codigo) { return BASE + 'saberes.html?c=' + encodeURIComponent(codigo); }
  function qrImg(texto, px, cls, alt) {
    var q = qrcode(0, 'M'); q.addData(texto); q.make();
    var n = q.getModuleCount(), cell = Math.max(2, Math.floor(px / (n + 4)));
    return '<img class="cq ' + (cls || '') + '" alt="' + (alt || 'Código QR') + '" src="' + q.createDataURL(cell, cell * 2) + '">';
  }
  function logoEmpresa(emp) {
    var f = window.PD_EMPRESA_LOGO ? PD_EMPRESA_LOGO(emp) : '';
    return f ? '<img class="cemp-logo" alt="' + esc(emp) + '" src="' + BASE + esc(f) + '">' : '';
  }
  function perfil(d) { return (window.PD_PERFIL && PD_PERFIL(d.especialidad)) || null; }

  var CSS = '' +
    '.cert{position:relative;width:1123px;height:794px;overflow:hidden;background:#fff;color:#2b2b2b;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.cert *{box-sizing:border-box}' +
    '.cert .fondo{position:absolute;left:0;top:0;width:1123px;height:794px;display:block}' +
    '.cert .nom{position:absolute;left:243px;top:333px;width:646px;height:62px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:"PD Cormorant","Cormorant Garamond",Garamond,Georgia,serif;font-weight:500;text-transform:uppercase;color:#111;line-height:1.05;letter-spacing:1px;white-space:nowrap}' +
    '.cert .txt{position:absolute;left:100px;top:413px;width:918px;font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-weight:380;text-align:justify;color:#3a3a3a}' +
    '.cert .txt p{margin:0}' +
    '.cert .emp{position:absolute;left:312px;top:684px;width:164px;height:54px;display:flex;align-items:center;justify-content:center;text-align:center}' +
    '.cert .emp img{max-width:164px;max-height:52px;object-fit:contain}' +
    '.cert .emp.multi{left:150px;width:326px;gap:10px;justify-content:flex-end}' +
    '.cert .emp.multi img{max-width:150px;max-height:46px}' +
    '.cert .emp.n3 img{max-width:98px;max-height:42px}.cert .emp.n4 img{max-width:72px;max-height:38px}' +
    '.cert .emp.multi b{max-width:100px}' +
    '.cert .emp b{font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-size:10px;line-height:1.1;font-weight:800;color:#2b2b2b;text-transform:uppercase}' +
    '.cert .bul{position:absolute;left:96px;top:295px;width:860px;font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-weight:380;color:#3a3a3a;margin:0;padding:0;list-style:none}' +
    '.cert .bul li{position:relative;padding-left:11px}' +
    '.cert .bul li:before{content:"•";position:absolute;left:1px}' +
    '.cert .bul li.c{max-width:800px}' +
    '.cert .cq{position:absolute;width:77px;height:77px;image-rendering:pixelated}' +
    '.cert .cq1{left:923px;top:352px}.cert .cq2{left:923px;top:474px}' +
    '.cert .qcap{position:absolute;width:150px;text-align:center;font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-size:7.5px;letter-spacing:.3px;color:#555;line-height:1.25}' +
    '.cert .qc1{left:887px;top:431px}.cert .qc2{left:887px;top:553px}';

  function estilos() {
    if (document.getElementById('pdCertCss')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Open+Sans:wght@300;400;600;800&display=swap';
    document.head.appendChild(l);
    var F = BASE + 'assets/fonts/';
    var FACES = '@font-face{font-family:"PD Open Sans";font-weight:300 800;font-style:normal;font-display:block;src:url(' + F + 'open-sans-latin-wght-normal.woff2?v=2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}' +
      '@font-face{font-family:"PD Open Sans";font-weight:300 800;font-style:normal;font-display:block;src:url(' + F + 'open-sans-latin-ext-wght-normal.woff2?v=2) format("woff2");unicode-range:U+0100-024F,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}' +
      '@font-face{font-family:"PD Cormorant";font-weight:500;font-style:normal;font-display:block;src:url(' + F + 'cormorant-garamond-latin-500-normal.woff2) format("woff2")}';
    var s = document.createElement('style'); s.id = 'pdCertCss'; s.textContent = FACES + CSS; document.head.appendChild(s);
  }
  function tamNombre(n) { var l = String(n || '').length; return l <= 26 ? 36 : l <= 34 ? 32 : l <= 40 ? 28 : l <= 48 ? 24 : 21; }
  var PUNTOS = '……';
  function partes(v) { return String(v || '').split(/\s*;\s*/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function empresas(d) { return partes(d.empresa); }
  function listaY(l) { return l.length < 2 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1]; }
  function inst(t) {
    return String(t || '').replace(/^(IPEMyT|IPETyM|IPEM|IPET|IPEA|IPEAyT)\s*(N\.?\s*[°º]?\s*)?(\d+)/i, function (m, a, b, n) { return a + ' N.° ' + n; })
      .replace(/"([^"]+)"/g, '“$1”');
  }
  function natural(n) {
    var t = String(n || '').trim(), i = t.indexOf(',');
    return i > 0 ? titulo(t.slice(i + 1).trim()) + ' ' + titulo(t.slice(0, i).trim()) : titulo(t);
  }
  function horasTxt(d) { return d.horas ? esc(d.horas) : PUNTOS; }
  function datosEmp(d) {
    var emps = empresas(d), cuits = partes(d.cuit);
    return emps.map(function (e, i) { return { nombre: e, cuit: cuits[i] || (emps.length === 1 ? cuits[0] : '') }; });
  }
  function planPdf(d) { return (window.PD_PLAN_PDF && PD_PLAN_PDF(d.especialidad)) || 'https://www.igualdadycalidadcba.gov.ar/SIPEC-CBA/publicaciones/EducacionSecundaria/SecundariaTecnica.php'; }

  function frente(d) {
    var ed = datosEmp(d), multi = ed.length > 1;
    var logos = ed.map(function (e) { return logoEmpresa(e.nombre) || '<b>' + esc(e.nombre) + '</b>'; });
    var nombre = String(d.estudiante || '').replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').trim();
    var empTxt = listaY(ed.map(function (e) { return esc(e.nombre.replace(/\.$/, '')) + (/\.$/.test(e.nombre) ? '.' : '') + ' (CUIT N.° ' + (e.cuit ? esc(e.cuit) : PUNTOS) + ')'; }));
    var txt = 'DNI N.° ' + esc(dniFmt(d.dni)) + ', estudiante de ' + esc(d.especialidad) + ' (Resolución Plan de Estudio N.° ' + esc(d.resolucion || '565/11') + '), de la institución educativa ' + esc(inst(d.institucion)) +
      ', CUE N.° ' + (d.cue ? esc(d.cue) : PUNTOS) + '; por haber cumplimentado y aprobado el trayecto de Formación Dual en articulación con ' + empTxt +
      ' con una carga horaria total de ' + horasTxt(d) + ' horas reloj, ciclo lectivo 2026, en el marco del régimen de Formación Dual vigente en la Provincia de Córdoba (Resoluciones Ministeriales N.° 28/2026, 209/2026 y normas complementarias).';
    var largo = txt.replace(/<[^>]+>/g, '').length, fs = largo <= 560 ? 17.2 : largo <= 640 ? 16 : 14.8;
    return '<div class="cert"><img class="fondo" src="' + BASE + 'assets/cert2_frente.jpg?v=3" alt="">' +
      '<div class="nom" style="font-size:' + tamNombre(nombre) + 'px">' + esc(nombre) + '</div>' +
      '<div class="txt" style="font-size:' + fs + 'px;line-height:' + (fs * 1.4).toFixed(1) + 'px"><p>' + txt + '</p></div>' +
      '<div class="emp' + (multi ? ' multi n' + Math.min(ed.length, 4) : '') + '">' + logos.slice(0, 4).join('') + '</div>' +
      '</div>';
  }

  function dorso(d) {
    var ed = datosEmp(d);
    var emp = ed.map(function (e) { return esc(e.nombre) + ' - CUIT N.º ' + (e.cuit ? esc(e.cuit) : PUNTOS); }).join('; ');
    var lis = [
      ['', 'Estudiante: ' + esc(natural(d.estudiante)) + ' — DNI N.º: ' + esc(dniFmt(d.dni))],
      ['', 'Especialidad: ' + esc(d.especialidad) + ' — Resolución de Plan de Estudio N.º ' + esc(d.resolucion || '565/11')],
      ['', 'Institución Educativa: ' + esc(inst(d.institucion)) + ' — CUE N.º ' + (d.cue ? esc(d.cue) : PUNTOS)],
      ['c', (ed.length > 1 ? 'Empresas Formadoras: ' : 'Empresa Formadora: ') + emp],
      ['c', 'Carga Horaria Acreditada: ' + horasTxt(d) + ' horas reloj — Ciclo Lectivo: 2026'],
      ['c', 'Código de Verificación: ' + esc(d.codigo)]
    ];
    var fs = 13.05;
    return '<div class="cert"><img class="fondo" src="' + BASE + 'assets/cert2_dorso.jpg?v=1" alt="">' +
      '<ul class="bul" style="font-size:' + fs + 'px;line-height:18.05px">' + lis.map(function (l) { return '<li class="' + l[0] + '">' + l[1] + '</li>'; }).join('') + '</ul>' +
      qrImg(urlSaberes(d.codigo), 160, 'cq1', 'Código QR de saberes complementarios') + '<div class="qcap qc1">Saberes complementarios (Formación Dual)</div>' +
      qrImg(urlValidar(d.codigo), 160, 'cq2', 'Código QR de validación') + '<div class="qcap qc2">Validación y alcance del perfil</div>' +
      '</div>';
  }

  /* Genera un PDF A4 apaisado con frente y dorso de cada certificado */
  function pdf(lista, nombre, progreso) {
    var host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-20000px;top:0;width:1123px';
    document.body.appendChild(host);
    var doc = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true });
    var i = 0, primera = true;
    var paginas = [];
    lista.forEach(function (d) { paginas.push(frente(d), dorso(d)); });
    function sig() {
      if (i >= paginas.length) { document.body.removeChild(host); doc.save(nombre); return Promise.resolve(); }
      host.innerHTML = paginas[i];
      return esperar(host).then(function () {
        return html2canvas(host.firstChild, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });
      }).then(function (c) {
        if (!primera) doc.addPage(); primera = false;
        doc.addImage(c.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, 297, 210);
        i++; if (progreso) progreso(i, paginas.length);
        return sig();
      });
    }
    return fuentes().then(sig);
  }
  function fuentes() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(['380 16px "PD Open Sans"', '500 40px "PD Cormorant"'].map(function (f) { return document.fonts.load(f).catch(function () {}); }))
      .then(function () { return document.fonts.ready; });
  }
  function esperar(el) {
    var imgs = [].slice.call(el.querySelectorAll('img'));
    return Promise.all(imgs.map(function (im) { return im.complete ? 0 : new Promise(function (r) { im.onload = im.onerror = r; }); }));
  }

  /* Vista previa en pantalla: cada hoja se escala al ancho disponible */
  function ajustar() {
    [].forEach.call(document.querySelectorAll('.hoja'), function (h) {
      var c = h.firstChild; if (c) c.style.transform = 'scale(' + (h.clientWidth / 1123) + ')';
    });
  }
  function vista(cont, d) {
    cont.innerHTML = '<div class="prev"><h3>Frente</h3><div class="hoja">' + frente(d) + '</div><h3>Dorso</h3><div class="hoja">' + dorso(d) + '</div></div>';
    ajustar();
  }
  /* Arma el bloque #imp para imprimir (frente y dorso de cada uno) */
  function paraImprimir(lista, conDorso) {
    var imp = document.getElementById('imp');
    if (!imp) { imp = document.createElement('div'); imp.id = 'imp'; document.body.appendChild(imp); }
    imp.innerHTML = lista.map(function (d) { return frente(d) + (conDorso === false ? '' : dorso(d)); }).join('');
    return esperar(imp).then(fuentes);
  }
  window.addEventListener('resize', ajustar);

  estilos();
  window.PDCert = { inst: inst, natural: natural, planPdf: planPdf, vista: vista, ajustar: ajustar, paraImprimir: paraImprimir, perfil: perfil, frente: frente, dorso: dorso, pdf: pdf, urlValidar: urlValidar, urlSaberes: urlSaberes, titulo: titulo, dniFmt: dniFmt, RESOLUCION: RESOLUCION };
})();
