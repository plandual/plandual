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
  function qrImg(texto, px) {
    var q = qrcode(0, 'M'); q.addData(texto); q.make();
    var n = q.getModuleCount(), cell = Math.max(2, Math.floor(px / (n + 4)));
    return '<img class="cq" alt="Código QR de validación" src="' + q.createDataURL(cell, cell * 2) + '">';
  }
  function logoEmpresa(emp) {
    var f = window.PD_EMPRESA_LOGO ? PD_EMPRESA_LOGO(emp) : '';
    return f ? '<img class="cemp-logo" alt="' + esc(emp) + '" src="' + BASE + esc(f) + '">' : '';
  }
  function perfil(d) { return (window.PD_PERFIL && PD_PERFIL(d.especialidad)) || null; }

  var CSS = '' +
    '.cert{position:relative;width:1123px;height:794px;overflow:hidden;background:#fff;color:#2b2b2b;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.cert .fondo{position:absolute;left:0;top:0;width:1123px;height:794px;display:block}' +
    '.cert .nom{position:absolute;left:226px;top:306px;width:670px;height:104px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:"PD Cormorant","Cormorant Garamond",Garamond,Georgia,serif;font-weight:500;text-transform:uppercase;color:#111;line-height:1.05;letter-spacing:1px}' +
    '.cert .txt{position:absolute;left:98px;top:441px;width:923px;font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-weight:380;font-size:15.8px;line-height:22.1px;text-align:justify;color:#3a3a3a}' +
    '.cert .txt p{margin:0}' +
    '.cert .emp{position:absolute;left:312px;top:684px;width:164px;height:54px;display:flex;align-items:center;justify-content:center;text-align:center}' +
    '.cert .emp img{max-width:164px;max-height:52px;object-fit:contain}' +
    '.cert .emp.multi{left:150px;width:326px;gap:10px;justify-content:flex-end}' +
    '.cert .emp.multi img{max-width:150px;max-height:46px}' +
    '.cert .emp.n3 img{max-width:98px;max-height:42px}.cert .emp.n4 img{max-width:72px;max-height:38px}' +
    '.cert .emp.multi b{max-width:100px}' +
    '.cert .emp b{font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-size:10px;line-height:1.1;font-weight:800;color:#2b2b2b;text-transform:uppercase}' +
    '.cert .cq{position:absolute;left:868px;top:222px;width:82px;height:82px;image-rendering:pixelated}' +
    '.cert .cod{position:absolute;left:840px;top:306px;width:138px;text-align:center;font-family:"Open Sans",Arial,sans-serif;font-size:8px;letter-spacing:.6px;color:#555}';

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
  function tamNombre(n) { var l = String(n || '').length; return l <= 22 ? 44 : l <= 30 ? 38 : l <= 38 ? 32 : 27; }

  function empresas(d) { return String(d.empresa || '').split(/\s*;\s*/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function listaY(l) { return l.length < 2 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1]; }
  function frente(d) {
    var emps = empresas(d);
    var logos = emps.map(function (e) { return logoEmpresa(e) || '<b>' + esc(e) + '</b>'; });
    var multi = emps.length > 1;
    var nombre = String(d.estudiante || '').replace(/\s*,\s*/g, ' ');
    return '<div class="cert"><img class="fondo" src="' + BASE + 'assets/cert_frente.jpg?v=2" alt="">' +
      '<div class="nom" style="font-size:' + tamNombre(nombre) + 'px">' + esc(nombre) + '</div>' +
      '<div class="txt"><p>Estudiante de 7.° año de la escuela ' + esc(d.institucion) + ', DNI N.° ' + esc(dniFmt(d.dni)) + ', ha participado durante el ciclo lectivo 2026 de la Formación Dual, realizando sus Prácticas en ' + (multi ? 'las empresas ' : 'la empresa ') + esc(listaY(emps)) + (/\.$/.test(listaY(emps)) ? '' : '.') + '</p>' +
      '<p>Se extiende el presente certificado en reconocimiento a su participación y compromiso con esta experiencia formativa, que promueve la articulación entre la educación técnica y el sector productivo.</p></div>' +
      '<div class="emp' + (multi ? ' multi n' + Math.min(emps.length, 4) : '') + '">' + logos.slice(0, 4).join('') + '</div>' +
      '</div>';
  }

  function dorso(d) {
    var url = urlValidar(d.codigo);
    return '<div class="cert"><img class="fondo" src="' + BASE + 'assets/cert_dorso.jpg?v=2" alt="">' +
      qrImg(url, 160) + '<div class="cod">' + esc(d.codigo) + '</div></div>';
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
  window.PDCert = { vista: vista, ajustar: ajustar, paraImprimir: paraImprimir, perfil: perfil, frente: frente, dorso: dorso, pdf: pdf, urlValidar: urlValidar, titulo: titulo, dniFmt: dniFmt, RESOLUCION: RESOLUCION };
})();
