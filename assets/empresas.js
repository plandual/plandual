/* Repositorio de logos de empresas del Plan Dual (con autorización de uso de nombre y logo).
   Para sumar una empresa: guardar el logo en assets/empresas/ y agregar una línea acá.
   «claves»: palabras que aparecen en el nombre de la empresa cargado por las escuelas (sin tildes). */
window.PD_EMPRESAS = [
  { nombre: 'Fumiscor S.A.', logo: 'assets/empresas/fumiscor.png', claves: ['FUMISCOR'] },
  { nombre: 'Porta Hnos.', logo: 'assets/empresas/porta.png', claves: ['PORTA'] },
  { nombre: 'JCL S.A.', logo: 'assets/empresas/jcl.png', claves: ['JCL'] },
  { nombre: 'Axion Lift', logo: 'assets/empresas/axionlift.png', claves: ['AXION'] },
  { nombre: 'WEG Equipamientos Eléctricos', logo: 'assets/empresas/weg.png', claves: ['WEG'] },
  { nombre: 'AMSI · Arcari Héctor', logo: 'assets/empresas/amsi.png', claves: ['AMSI', 'ARCARI'] },
  { nombre: 'Computrol S.R.L.', logo: 'assets/empresas/computrol.png', claves: ['COMPUTROL'] },
  { nombre: 'MSF Tech S.A.', logo: 'assets/empresas/msftech.png', claves: ['MSF'] },
  { nombre: 'Electrosur S.R.L.', logo: 'assets/empresas/electrosur.png', claves: ['ELECTROSUR'] },
  { nombre: 'Direcciones Asistidas Cravero', logo: 'assets/empresas/cravero.png', claves: ['CRAVERO'] },
  { nombre: 'Rubén Costantini S.A.', logo: 'assets/empresas/costantini.png', claves: ['COSTANTINI', 'CONSTANTINI'] },
  { nombre: 'CAPYC Coop. Agropecuaria', logo: 'assets/empresas/capyc.png', claves: ['CAPYC', 'AGROPECUARIA PRODUCTORES Y CONSUMIDORES'] },
  { nombre: 'Prodismo', logo: 'assets/empresas/prodismo.png', claves: ['PRODISMO'] },
  { nombre: 'Macías Cereales S.A.', logo: 'assets/empresas/macias.png', claves: ['MACIAS'] }
];
window.PD_EMPRESA_LOGO = function (nombre) {
  var k = ' ' + String(nombre || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ') + ' ';
  for (var i = 0; i < PD_EMPRESAS.length; i++)
    for (var j = 0; j < PD_EMPRESAS[i].claves.length; j++)
      if (k.indexOf(' ' + PD_EMPRESAS[i].claves[j] + ' ') > -1) return PD_EMPRESAS[i].logo;
  return '';
};
