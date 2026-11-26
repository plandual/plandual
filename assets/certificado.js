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
  var LOGOS_EMPRESAS = {};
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
    var k = String(emp || '').toUpperCase();
    for (var clave in LOGOS_EMPRESAS) if (k.indexOf(clave) > -1) return '<img class="cemp-logo" alt="' + esc(emp) + '" src="' + esc(LOGOS_EMPRESAS[clave]) + '">';
    return '';
  }
  function perfil(d) { return (window.PD_PERFIL && PD_PERFIL(d.especialidad)) || null; }

  var CSS = '' +
    '.cert{position:relative;width:1123px;height:794px;box-sizing:border-box;background:#FFFDF6;color:#1B2E5E;font-family:Lato,Arial,sans-serif;overflow:hidden;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.cert *{box-sizing:border-box}' +
    '.cert .marco{position:absolute;inset:18px;border:10px solid #C9A646;outline:2px solid #C9A646;outline-offset:6px}' +
    '.cert .marco:after{content:"";position:absolute;inset:8px;border:1.5px solid #1B2E5E}' +
    '.cert .esq{position:absolute;width:54px;height:54px;border:3px solid #C55A11}' +
    '.cert .e1{top:44px;left:44px;border-right:0;border-bottom:0}.cert .e2{top:44px;right:44px;border-left:0;border-bottom:0}' +
    '.cert .e3{bottom:44px;left:44px;border-right:0;border-top:0}.cert .e4{bottom:44px;right:44px;border-left:0;border-top:0}' +
    '.cert .in{position:absolute;inset:62px 74px 56px;display:flex;flex-direction:column;align-items:center;text-align:center}' +
    '.cert .top{width:100%;display:flex;align-items:center;justify-content:space-between;gap:20px}' +
    '.cert .pd{display:flex;align-items:center;gap:10px;text-align:left;min-width:220px}' +
    '.cert .pd img{width:64px;height:64px;border-radius:50%}' +
    '.cert .pd b{display:block;font-family:Lora,Georgia,serif;font-size:22px;line-height:1}' +
    '.cert .pd small{font-size:10px;letter-spacing:2px;color:#C55A11;font-weight:900}' +
    '.cert .gob{font-size:11.5px;letter-spacing:1.6px;line-height:1.55;text-transform:uppercase;color:#33416a}' +
    '.cert .gob b{display:block;font-size:13px;color:#1B2E5E;letter-spacing:2px}' +
    '.cert .emp{min-width:220px;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;text-align:right}' +
    '.cert .emp small{font-size:9.5px;letter-spacing:2px;color:#7a6a3a;font-weight:900}' +
    '.cert .emp b{font-size:17px;font-weight:900;max-width:240px;line-height:1.15}' +
    '.cert .cemp-logo{max-width:200px;max-height:64px;object-fit:contain}' +
    '.cert h1{font-family:Cinzel,"Trajan Pro",Georgia,serif;font-weight:700;font-size:58px;letter-spacing:9px;margin:22px 0 0;line-height:1;color:#1B2E5E}' +
    '.cert .sub{font-family:Cinzel,Georgia,serif;font-size:19px;letter-spacing:10px;color:#C55A11;margin-top:8px;font-weight:700}' +
    '.cert .orn{width:300px;height:2px;margin:14px auto 0;background:linear-gradient(90deg,transparent,#C9A646,transparent)}' +
    '.cert .txt{font-size:16px;line-height:1.6;max-width:880px;margin:16px 0 0;color:#2a3760}' +
    '.cert .nom{font-family:Lora,Georgia,serif;font-style:italic;font-weight:600;font-size:40px;line-height:1.15;margin:6px 0 2px;color:#1B2E5E;border-bottom:1.5px solid #C9A646;padding:0 30px 6px}' +
    '.cert .txt b{color:#1B2E5E}' +
    '.cert .fecha{font-size:14px;color:#5A6685;margin-top:10px}' +
    '.cert .firmas{margin-top:auto;width:100%;display:grid;grid-template-columns:repeat(4,1fr);gap:26px;align-items:end}' +
    '.cert .firma{border-top:1.2px solid #1B2E5E;padding-top:6px;font-size:11px;line-height:1.3;color:#33416a;min-height:44px}' +
    '.cert .firma b{display:block;font-size:12px;color:#1B2E5E}' +
    '.cert .sello{position:absolute;left:84px;bottom:118px;width:96px;height:96px;border-radius:50%;border:3px double #C9A646;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Cinzel,Georgia,serif;color:#9c7c22;transform:rotate(-12deg)}' +
    '.cert .sello b{font-size:24px;line-height:1}.cert .sello small{font-size:9px;letter-spacing:1.5px}' +
    '.cert .cod{position:absolute;right:86px;bottom:122px;font-size:10px;letter-spacing:1px;color:#7a6a3a;text-align:right}' +
    '.cert .cod b{font-family:ui-monospace,Consolas,monospace;font-size:12px;color:#1B2E5E;letter-spacing:1.5px}' +
    /* dorso */
    '.cert .dor{position:absolute;inset:70px 86px 64px;display:grid;grid-template-columns:330px 1fr;gap:40px;align-items:center}' +
    '.cert .qrbox{display:flex;flex-direction:column;align-items:center;gap:10px;background:#fff;border:2px solid #C9A646;border-radius:12px;padding:20px}' +
    '.cert .cq{width:270px;height:270px;image-rendering:pixelated;display:block}' +
    '.cert .qrbox b{font-family:ui-monospace,Consolas,monospace;font-size:16px;letter-spacing:2px}' +
    '.cert .qrbox small{font-size:10.5px;color:#5A6685;text-align:center;word-break:break-all}' +
    '.cert .dt{text-align:left}' +
    '.cert .dt h2{font-family:Cinzel,Georgia,serif;font-size:30px;letter-spacing:5px;margin:0;line-height:1.1}' +
    '.cert .dt .sub{font-size:14px;letter-spacing:6px;margin:6px 0 0}' +
    '.cert .dt p{font-size:16px;line-height:1.6;color:#2a3760;margin:18px 0 0}' +
    '.cert .dt dl{margin:20px 0 0;display:grid;grid-template-columns:auto 1fr;gap:6px 16px;font-size:14px}' +
    '.cert .dt dt{font-size:10.5px;letter-spacing:1.6px;font-weight:900;color:#7a6a3a;text-transform:uppercase;padding-top:3px}' +
    '.cert .dt dd{margin:0;font-weight:700}' +
    '.cert .pie{position:absolute;left:0;right:0;bottom:66px;text-align:center;font-size:10.5px;letter-spacing:1.4px;color:#5A6685;text-transform:uppercase}';

  function estilos() {
    if (document.getElementById('pdCertCss')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Lato:wght@400;700;900&family=Lora:ital,wght@0,600;1,600&display=swap';
    document.head.appendChild(l);
    var s = document.createElement('style'); s.id = 'pdCertCss'; s.textContent = CSS; document.head.appendChild(s);
  }
  function marco() { return '<div class="marco"></div><div class="esq e1"></div><div class="esq e2"></div><div class="esq e3"></div><div class="esq e4"></div>'; }

  function frente(d) {
    var p = perfil(d), esp = p ? p.titulo : d.especialidad;
    var logo = logoEmpresa(d.empresa);
    return '<div class="cert">' + marco() + '<div class="in">' +
      '<div class="top">' +
        '<div class="pd"><img src="' + BASE + 'assets/logo-plan-dual.svg" alt=""><div><b>Plan Dual</b><small>ESCUELA · EMPRESA</small></div></div>' +
        '<div class="gob"><b>Gobierno de la Provincia de Córdoba</b>Ministerio de Educación<br>Dirección General de Educación Técnica<br>y Formación Profesional</div>' +
        '<div class="emp">' + (logo || '<small>EMPRESA FORMADORA</small><b>' + esc(d.empresa || '') + '</b>') + '</div>' +
      '</div>' +
      '<h1>CERTIFICADO</h1><div class="sub">DE PLAN DUAL</div><div class="orn"></div>' +
      '<p class="txt">El Ministerio de Educación de la Provincia de Córdoba, a través de la Dirección General de Educación Técnica y Formación Profesional, certifica que</p>' +
      '<div class="nom">' + esc(titulo(d.estudiante)) + '</div>' +
      '<p class="txt" style="margin-top:10px">DNI N.° <b>' + esc(dniFmt(d.dni)) + '</b>, estudiante de 7.° año de la especialidad <b>' + esc(esp) + '</b> de la institución <b>' + esc(d.institucion) + '</b> (' + esc(titulo(d.localidad)) + ', Dpto. ' + esc(d.departamento) + '), ' +
      'cursó y aprobó la formación en ambientes de trabajo del <b>Plan Dual</b> en la empresa <b>' + esc(d.empresa) + '</b>, en el marco de la ' + RESOLUCION + '.</p>' +
      '<div class="fecha">' + esc(FECHA_EMISION) + '</div>' +
      '<div class="firmas">' + FIRMAS.map(function (f) { return '<div class="firma">' + (f.nombre ? '<b>' + esc(f.nombre) + '</b>' : '') + esc(f.cargo) + '</div>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="sello"><small>PLAN DUAL</small><b>2026</b><small>CÓRDOBA</small></div>' +
      '<div class="cod">Código de validación<br><b>' + esc(d.codigo) + '</b><br>QR al dorso</div>' +
      '</div>';
  }

  function dorso(d) {
    var p = perfil(d), url = urlValidar(d.codigo);
    return '<div class="cert">' + marco() + '<div class="dor">' +
      '<div class="qrbox">' + qrImg(url, 300) + '<b>' + esc(d.codigo) + '</b><small>' + esc(url.replace(/^https?:\/\//, '')) + '</small></div>' +
      '<div class="dt"><h2>SABERES ACREDITADOS</h2><div class="sub" style="color:#C55A11;font-family:Cinzel,Georgia,serif;font-weight:700">PLAN DUAL 2026</div>' +
      '<p>El siguiente código QR contiene el detalle de los saberes acreditados, además de las competencias y capacidades que el/la estudiante desarrolló en la formación en ambientes de trabajo del Plan Dual, conforme a la ' + RESOLUCION + '. Escanealo para verificar la autenticidad de este certificado.</p>' +
      '<dl><dt>Estudiante</dt><dd>' + esc(titulo(d.estudiante)) + '</dd>' +
      '<dt>Perfil</dt><dd>' + esc(p ? p.titulo : d.especialidad) + '</dd>' +
      '<dt>Institución</dt><dd>' + esc(d.institucion) + '</dd>' +
      '<dt>Empresa</dt><dd>' + esc(d.empresa) + '</dd></dl></div>' +
      '</div><div class="pie">Ministerio de Educación · Provincia de Córdoba · DGETyFP</div></div>';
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
        return html2canvas(host.firstChild, { scale: 2, backgroundColor: '#FFFDF6', useCORS: true, logging: false });
      }).then(function (c) {
        if (!primera) doc.addPage(); primera = false;
        doc.addImage(c.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, 297, 210);
        i++; if (progreso) progreso(i, paginas.length);
        return sig();
      });
    }
    return (document.fonts ? document.fonts.ready : Promise.resolve()).then(sig);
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
    return esperar(imp).then(function () { return document.fonts ? document.fonts.ready : 0; });
  }
  window.addEventListener('resize', ajustar);

  estilos();
  window.PDCert = { vista: vista, ajustar: ajustar, paraImprimir: paraImprimir, perfil: perfil, frente: frente, dorso: dorso, pdf: pdf, urlValidar: urlValidar, titulo: titulo, dniFmt: dniFmt, RESOLUCION: RESOLUCION };
})();
