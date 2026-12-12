/* Reconocimiento a tutores de empresas y sobres por escuela (para el archivo de imprenta) */
(function () {
  var BASE = location.href.replace(/[^/]*([?#].*)?$/, '');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function norm(t) { return ' ' + String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ') + ' '; }
  function empEntry(n) {
    var k = norm(n);
    for (var i = 0; i < PD_EMPRESAS.length; i++)
      for (var j = 0; j < PD_EMPRESAS[i].claves.length; j++)
        if (k.indexOf(' ' + PD_EMPRESAS[i].claves[j] + ' ') > -1) return PD_EMPRESAS[i];
    return null;
  }
  function tit(s) {
    return String(s).toLowerCase().replace(/(^|[\s\-'.(])([a-záéíóúñü])/g, function (m, a, b) { return a + b.toUpperCase(); })
      .replace(/\b(De|Del|La|Las|Los|Y|E|En)\b/g, function (w) { return w.toLowerCase(); })
      .replace(/\bS\.?a\.?\b/g, 'S.A.').replace(/\bSrl\b/g, 'S.R.L.');
  }
  function empNombre(n) {
    var e = empEntry(n); if (e) return e.nombre;
    var t = String(n).trim().replace(/Coopetativa/i, 'Cooperativa');
    return /[a-z]/.test(t) ? t : tit(t);
  }
  window.PDX = { empEntry: empEntry, empNombre: empNombre, tit: tit };

  var CSS = '@font-face{font-family:"PD Cinzel";font-weight:700;src:url(' + BASE + 'assets/fonts/cinzel-latin-700-normal.woff2) format("woff2")}' +
    '.tcert{position:relative;width:1123px;height:794px;overflow:hidden;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.tcert .fondo{position:absolute;left:0;top:0;width:1123px;height:794px}' +
    '.tcert .tt{position:absolute;left:250px;top:189px;width:700px;text-align:center;font-family:"PD Cinzel",Georgia,serif;font-weight:700;font-size:35px;line-height:44px;letter-spacing:.5px;' +
      'background:linear-gradient(180deg,#e9cf8a 0%,#c89a45 45%,#9c7128 70%,#d8b46a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 1px 0 rgba(90,60,10,.25))}' +
    '.tcert .ts{position:absolute;left:150px;top:289px;width:832px;text-align:center;font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-weight:380;font-size:18px;color:#2f2f2f;white-space:nowrap}' +
    '.tcert .nom{position:absolute;left:243px;top:333px;width:646px;height:62px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:"PD Cormorant","Cormorant Garamond",Georgia,serif;font-weight:500;text-transform:uppercase;color:#111;letter-spacing:1px;line-height:1.05;padding:0 18px}' +
    '.tcert .txt{position:absolute;left:100px;top:413px;width:918px;font-family:"PD Open Sans","Open Sans",Arial,sans-serif;font-weight:380;font-size:16.6px;line-height:23.6px;text-align:justify;color:#3a3a3a}' +
    '.tcert .emp{position:absolute;left:312px;top:684px;width:164px;height:54px;display:flex;align-items:center;justify-content:center}' +
    '.tcert .emp img{max-width:164px;max-height:52px;object-fit:contain}' +
    '.blank{width:1123px;height:794px;background:#fff}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function listaY(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]; }
  /* t: {institucion, localidad, empresa (cruda), especialidades:[]} */
  function tutor(t) {
    var nombre = empNombre(t.empresa), e = empEntry(t.empresa);
    var fs = nombre.length <= 26 ? 34 : nombre.length <= 36 ? 28 : nombre.length <= 48 ? 23 : 19;
    var espTxt = listaY(t.especialidades.map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1).toLowerCase(); }));
    var txt = 'tutor/a de la Formación Dual en <b style="font-weight:650;color:#222">' + esc(nombre) + '</b>, por su compromiso y dedicación en el acompañamiento formativo de las y los estudiantes de ' +
      (t.especialidades.length > 1 ? 'las especialidades ' : 'la especialidad ') + esc(espTxt) + ' de la institución educativa ' + esc(PDCert.inst(t.institucion)) +
      ', durante el trayecto de Formación Dual en entorno real de trabajo del ciclo lectivo 2026, en el marco del régimen de Formación Dual vigente en la Provincia de Córdoba (Resoluciones Ministeriales N.° 28/2026 y 209/2026). Su aporte fortalece la Educación Técnico Profesional y el vínculo entre la escuela y el mundo del trabajo.';
    return '<div class="tcert"><img class="fondo" src="' + BASE + 'assets/cert_tutor.jpg?v=1" alt="">' +
      '<div class="tt">Reconocimiento a la Tutoría<br>en Formación Dual</div>' +
      '<div class="ts">El Ministerio de Educación de la Provincia de Córdoba otorga el presente reconocimiento a:</div>' +
      '<div class="nom"></div>' +
      '<div class="txt"><p style="margin:0">' + txt + '</p></div>' +
      '<div class="emp">' + (e ? '<img src="' + BASE + e.logo + '" alt="">' : '') + '</div></div>';
  }
  window.PDX.tutor = tutor;
})();
/* Sobre / etiqueta por escuela (A4 apaisado = 1123×794 px) */
(function () {
  var BASE = location.href.replace(/[^/]*([?#].*)?$/, '');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CSS = '.sobre{position:relative;width:1123px;height:794px;overflow:hidden;background:#fff;font-family:"PD Open Sans","Open Sans",Arial,sans-serif;color:#1d2a4d;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.sobre .bd{position:absolute;inset:22px;border:2px solid #C9A646;border-radius:6px}' +
    '.sobre .bd2{position:absolute;inset:28px;border:1px solid #e8d9a8;border-radius:4px}' +
    '.sobre .cint{position:absolute;left:0;top:0;width:100%;height:12px;background:linear-gradient(90deg,#6FA8DC 0 70%,#C9A646 70% 85%,#B5203B 85%)}' +
    '.sobre .rem{position:absolute;left:58px;top:54px;display:flex;gap:16px;align-items:center}' +
    '.sobre .rem img.pd{width:74px;height:74px}' +
    '.sobre .rem small{display:block;font-size:10.5px;letter-spacing:1.6px;color:#8a6d22;font-weight:700}' +
    '.sobre .rem b{display:block;font-size:15px;color:#1B2E5E;line-height:1.3}' +
    '.sobre .rem span{display:block;font-size:12px;color:#4a5679;line-height:1.35}' +
    '.sobre .of{position:absolute;right:58px;top:66px;height:40px}' +
    '.sobre .tag{position:absolute;right:58px;top:122px;background:#1B2E5E;color:#fff;font-weight:800;font-size:13px;letter-spacing:2px;padding:7px 16px;border-radius:4px}' +
    '.sobre .dest{position:absolute;left:58px;right:58px;top:170px;border-left:6px solid #C9A646;background:#FBF7EA;padding:16px 24px;border-radius:0 8px 8px 0}' +
    '.sobre .dest small{font-size:11px;letter-spacing:2px;color:#8a6d22;font-weight:800}' +
    '.sobre .dest h1{margin:4px 0 2px;font-family:"PD Cormorant",Georgia,serif;font-weight:500;font-size:40px;line-height:1.1;color:#111;text-transform:uppercase;letter-spacing:.5px}' +
    '.sobre .dest p{margin:4px 0 0;font-size:15px;color:#2a3760}' +
    '.sobre .cont{position:absolute;left:58px;right:58px;top:340px;display:flex;gap:26px}' +
    '.sobre .res{flex:0 0 285px;display:flex;flex-direction:column;gap:10px}' +
    '.sobre .k{border:1px solid #E3E8F2;border-radius:8px;padding:10px 14px;background:#F6F8FC}' +
    '.sobre .k b{font-size:34px;color:#1B2E5E;line-height:1;font-variant-numeric:tabular-nums}' +
    '.sobre .k span{display:block;font-size:12.5px;color:#4a5679;margin-top:3px;line-height:1.35}' +
    '.sobre .lis{flex:1;min-width:0}' +
    '.sobre .lis h3{margin:0 0 6px;font-size:12px;letter-spacing:1.6px;color:#8a6d22}' +
    '.sobre .lis ol{margin:0;padding:0;list-style:none;columns:3;column-gap:18px;font-size:11px;line-height:1.55;color:#222}' +
    '.sobre .lis li{break-inside:avoid;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.sobre .lis li:before{content:"";display:inline-block;width:8px;height:8px;border:1px solid #8a93ad;margin-right:6px;vertical-align:-1px}' +
    '.sobre .firma{position:absolute;left:58px;right:58px;bottom:44px;display:flex;gap:30px;font-size:11.5px;color:#4a5679}' +
    '.sobre .firma div{flex:1;border-top:1px solid #8a93ad;padding-top:5px;text-align:center}' +
    '.sobre .firma .rc{flex:0 0 auto;border:none;font-weight:800;color:#1B2E5E;letter-spacing:1px;padding-top:0}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  /* s: {institucion, localidad, departamento, cue, estudiantes:[nombres], empresas:[nombres]} */
  window.PDX.sobre = function (s) {
    var n = s.estudiantes.length, f = n > 42 ? 10 : 11;
    return '<div class="sobre"><div class="cint"></div><div class="bd"></div><div class="bd2"></div>' +
      '<div class="rem"><img class="pd" src="' + BASE + 'assets/logo-plan-dual.svg" alt=""><div><small>REMITE</small><b>Ministerio de Educación de la Provincia de Córdoba</b><span>Dirección General de Educación Técnica y Formación Profesional<br>Plan Dual · Educación + Empresa</span></div></div>' +
      '<img class="of" src="' + BASE + 'assets/logos_oficiales.png" alt="">' +
      '<div class="tag">FORMACIÓN DUAL 2026 · CERTIFICADOS</div>' +
      '<div class="dest"><small>DESTINATARIO · DIRECCIÓN DE LA INSTITUCIÓN EDUCATIVA</small><h1 style="font-size:' + (PDCert.inst(s.institucion).length > 34 ? 30 : 40) + 'px">' + esc(PDCert.inst(s.institucion)) + '</h1>' +
      '<p>' + esc(PDX.tit(s.localidad)) + (s.departamento ? ' · Departamento ' + esc(s.departamento) : '') + (s.cue ? ' · CUE N.° ' + esc(s.cue) : '') + '</p></div>' +
      '<div class="cont"><div class="res">' +
        '<div class="k"><b>' + n + '</b><span>Certificados de Formación Dual en Entorno Socio-Productivo (estudiantes)</span></div>' +
        '<div class="k"><b>' + (s.recon || s.empresas.length) + '</b><span>Reconocimientos a la Tutoría en Formación Dual (2 por empresa): ' + esc(s.empresas.join(' · ')) + '</span></div>' +
      '</div><div class="lis"><h3>ESTUDIANTES (CONTROL DE ENTREGA)</h3><ol style="font-size:' + f + 'px">' +
        s.estudiantes.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ol></div></div>' +
      '<div class="firma"><div class="rc">RECIBÍ CONFORME</div><div>Firma</div><div>Aclaración y cargo</div><div>Fecha</div></div></div>';
  };
})();

(function(){
  var BASE = location.href.replace(/[^/]*([?#].*)?$/, '');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var st=document.createElement('style');st.textContent=
   '.sf{position:relative;width:1123px;height:794px;overflow:hidden;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}.sf .fondo{position:absolute;left:0;top:0;width:1123px;height:794px}'+
   '.sf .tt{position:absolute;left:250px;top:182px;width:700px;text-align:center;font-family:"PD Cinzel",Georgia,serif;font-weight:700;font-size:40px;line-height:48px;background:linear-gradient(180deg,#e9cf8a 0%,#c89a45 45%,#9c7128 70%,#d8b46a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 1px 0 rgba(90,60,10,.25))}'+
   '.sf .ts{position:absolute;left:250px;top:288px;width:700px;text-align:center;font-family:"PD Open Sans",Arial,sans-serif;font-size:15px;letter-spacing:2.5px;color:#5a4a1e;font-weight:600}'+
   '.sf .nom{position:absolute;left:243px;top:333px;width:646px;height:62px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:"PD Cormorant",Georgia,serif;font-weight:500;text-transform:uppercase;color:#111;letter-spacing:1px;line-height:1.05;padding:0 20px}'+
   '.sf .loc{position:absolute;left:243px;top:408px;width:646px;text-align:center;font-family:"PD Open Sans",Arial,sans-serif;font-size:17px;color:#2f2f2f}'+
   '.sf .cnt{position:absolute;left:300px;top:470px;width:532px;display:flex;justify-content:center;gap:36px;font-family:"PD Open Sans",Arial,sans-serif;color:#1B2E5E}'+
   '.sf .cnt div{text-align:center}.sf .cnt b{display:block;font-family:"PD Cinzel",Georgia,serif;font-size:34px;color:#9c7128}.sf .cnt span{font-size:13px;line-height:1.3;display:block;max-width:220px}';
  document.head.appendChild(st);
  window.PDX.sobreFrente=function(s){var n=PDCert.inst(s.institucion),fs=n.length<=30?30:n.length<=42?25:21;
   return '<div class="sf"><img class="fondo" src="'+BASE+'assets/sobre_frente.jpg?v=1" alt="">'+
    '<div class="tt">Certificados de<br>Formación Dual</div><div class="ts">CICLO LECTIVO 2026 · DESTINATARIO</div>'+
    '<div class="nom" style="font-size:'+fs+'px">'+esc(n)+'</div>'+
    '<div class="loc">'+esc(PDX.tit(s.localidad))+(s.departamento?' · Departamento '+esc(s.departamento):'')+(s.cue?' · CUE N.° '+esc(s.cue):'')+'</div>'+
    '<div class="cnt"><div><b>'+s.estudiantes.length+'</b><span>certificados de estudiantes</span></div><div><b>'+(s.recon||s.empresas.length)+'</b><span>reconocimientos a la tutoría</span></div></div></div>';};
})();
