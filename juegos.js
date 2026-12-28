// ============================================================
//  FICHAS DE PARCHES HIRU
//  Cambia solo lo que está entre comillas '...' y los números.
//  No borres las comas del final de cada línea.
//  Si un texto lleva apóstrofo, escríbelo así: \'
//  Si dejas un dato vacío (''), esa fila no aparece en la ficha.
//
//  estado:   'Completado', 'En progreso' o 'Abandonado'
//  tipo:     'Traducción' o 'Mod HD'
//  avance:   número de 0 a 100, sin comillas
//  version:  '0.5.0' al publicar, 0.5.1 y 0.6.0 al corregir, 1.0.0 sin errores conocidos
//  descarga: enlace del ZIP. Vacío lleva a la página de versiones en GitHub
//  portada:  imagen propia, por ejemplo 'arte/mi-juego.jpg'
//  dibujo:   se usa si no hay portada: 'live', 'huerta', 'noir' o 'faro'
//  id:       nombre corto del enlace (parcheshiru.github.io/#limelight)
// ============================================================

const JUEGOS = [

  {
    id: 'limelight',
    nombre: 'Limelight Lemonade Jam',
    tipo: 'Traducción',
    estado: 'Completado',
    avance: 100,
    plataforma: 'PC',
    genero: 'Novela visual',
    descripcion: 'Parche al español de la ruta común, la de Anju y la de Ririko. Juego para mayores de 18.',
    requisitos: 'Copia original de PC',
    version: '0.5.0',
    revision: 'Texto verificado. Se corrige con cada reporte hasta llegar a la 1.0.0',
    original: 'Yuzusoft',
    traduccion: 'Parches Hiru',
    textoBase: 'Versión en inglés de otro equipo',
    descarga: '',
    portada: '',
    dibujo: 'live',
  },

  {
    id: 'rune-factory-5',
    nombre: 'Rune Factory 5',
    tipo: 'Traducción',
    estado: 'Completado',
    avance: 100,
    plataforma: 'PC',
    genero: 'Rol y granja',
    descripcion: 'Parche al español para un juego que no trae nuestro idioma. Cultiva, explora y haz amistades en el pueblo de Rigbarth.',
    requisitos: 'Copia original de PC',
    version: '0.5.0',
    revision: 'Texto verificado. Se corrige con cada reporte hasta llegar a la 1.0.0',
    original: 'Marvelous y XSEED Games',
    traduccion: 'Parches Hiru',
    textoBase: '',
    descarga: '',
    portada: '',
    dibujo: 'huerta',
  },

  {
    id: 'meteor-world-actor',
    nombre: 'Meteor World Actor',
    tipo: 'Traducción',
    estado: 'En progreso',
    avance: 0,
    plataforma: 'PC',
    genero: 'Novela visual',
    descripcion: 'Historia policial con poderes sobrenaturales en la Séptima República. Son tres novelas y se traducirán en orden.',
    requisitos: 'Copia original de cada novela',
    version: '',
    revision: '',
    original: 'Heliodor',
    traduccion: 'Parches Hiru',
    textoBase: '',
    descarga: '',
    portada: '',
    dibujo: 'noir',
    // Solo para sagas: nombre de cada parte y su avance de 0 a 100
    partes: [
      ['Meteor World Actor', 0],
      ['Badge & Dagger', 0],
      ['Gaslight Bullet', 0],
    ],
  },

  // Para sumar un juego: copia un bloque completo, desde { hasta },
  // pégalo aquí y cambia los datos. El id no se puede repetir.

];

const ENLACES = {
  kofi: 'https://ko-fi.com/parcheshiru',
  github: 'https://github.com/ParchesHiru',
  nexus: '',
};
