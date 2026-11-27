/* Repositorio de logos de empresas del Plan Dual (con autorización de uso de nombre y logo).
   Para sumar una empresa: guardar el logo en assets/empresas/ y agregar una línea acá.
   «claves»: palabras que aparecen en el nombre de la empresa cargado por las escuelas (sin tildes). */
window.PD_EMPRESAS = [
  { nombre: 'Fumiscor S.A.', logo: 'assets/empresas/fumiscor.png', autorizacion: '1KsLKu-7rK_-4_EsIgAw2XXD8DTSJlVJL', claves: ['FUMISCOR'] },
  { nombre: 'Porta Hnos.', logo: 'assets/empresas/porta.png', autorizacion: '1MsUc92QtA-iSGrZCNZyqKxoWN9VwFVd9', claves: ['PORTA'] },
  { nombre: 'JCL S.A.', logo: 'assets/empresas/jcl.png', autorizacion: '1BYF-CowHp5w4_lrDABa40q67o8tMBjKM', claves: ['JCL'] },
  { nombre: 'Axion Lift', logo: 'assets/empresas/axionlift.png', autorizacion: '1rLkGLBzfqbhtwF_7ItFzj0avrSQO0biS', claves: ['AXION'] },
  { nombre: 'WEG Equipamientos Eléctricos', logo: 'assets/empresas/weg.png', autorizacion: '1aR99kJfWPp6eOsR4D4t8dXINnbJjlAIm', claves: ['WEG'] },
  { nombre: 'AMSI · Arcari Héctor', logo: 'assets/empresas/amsi.png', autorizacion: '1LA9gc6yoDX6RatzpFcFGw-Vo09GWgTq6', claves: ['AMSI', 'ARCARI'] },
  { nombre: 'Computrol S.R.L.', logo: 'assets/empresas/computrol.png', autorizacion: '1_Us47CosIXclkLWxGi5aj5rig5RdRyxl', claves: ['COMPUTROL'] },
  { nombre: 'MSF Tech S.A.', logo: 'assets/empresas/msftech.png', autorizacion: '1Y8Po-2t4HWBn3WAYXCf1jBWbqrmzCxWx', claves: ['MSF'] },
  { nombre: 'Electrosur S.R.L.', logo: 'assets/empresas/electrosur.png', autorizacion: '1n8IspR-z5cCokMqNcY_vMmKKEz0OQLo8', claves: ['ELECTROSUR'] },
  { nombre: 'Direcciones Asistidas Cravero', logo: 'assets/empresas/cravero.png', autorizacion: '1stEKdnMa_zIpYnAPOJXMzwc2muMw-dJ4', claves: ['CRAVERO'] },
  { nombre: 'Rubén Costantini S.A.', logo: 'assets/empresas/costantini.png', autorizacion: '1866M5SBc3PfmLYTVWQnFAyDq7bfJYuhs', claves: ['COSTANTINI', 'CONSTANTINI'] },
  { nombre: 'CAPYC Coop. Agropecuaria', logo: 'assets/empresas/capyc.png', autorizacion: '1wNQCRkgTstEv73F7WRmPhWC1DoyaH2yv', claves: ['CAPYC', 'AGROPECUARIA PRODUCTORES Y CONSUMIDORES'] },
  { nombre: 'Prodismo', logo: 'assets/empresas/prodismo.png', autorizacion: '1oMm8Q-mHjh4LbPN3ULtuuULPK1nii23O', claves: ['PRODISMO'] },
  { nombre: 'Macías Cereales S.A.', logo: 'assets/empresas/macias.png', autorizacion: '1qtIt_C6RsrAtMIL9k7dV94-khn8Yncu4', claves: ['MACIAS'] }
];
// Carpeta de Drive con todas las autorizaciones firmadas (acceso restringido al equipo técnico)
window.PD_AUTORIZACIONES_CARPETA = 'https://drive.google.com/drive/folders/1PcljZxawnltU7GsDSMWpdG590UmZ-iIx';
window.PD_EMPRESA_LOGO = function (nombre) {
  var k = ' ' + String(nombre || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ') + ' ';
  for (var i = 0; i < PD_EMPRESAS.length; i++)
    for (var j = 0; j < PD_EMPRESAS[i].claves.length; j++)
      if (k.indexOf(' ' + PD_EMPRESAS[i].claves[j] + ' ') > -1) return PD_EMPRESAS[i].logo;
  return '';
};
