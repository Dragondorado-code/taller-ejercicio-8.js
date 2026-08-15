const boxeadores = [
  { nombre: "Floyd Mayweather", victorias: 50, derrotas: 0, kos: 27 },
  { nombre: "Mike Tyson", victorias: 50, derrotas: 6, kos: 44 },
  { nombre: "Muhammad Ali", victorias: 56, derrotas: 5, kos: 37 },
  { nombre: "Gennadiy Golovkin", victorias: 42, derrotas: 2, kos: 37 }
];

let masVictorias = boxeadores[0];
let masKOs = boxeadores[0];

console.log("=== ESTADÍSTICAS DE BOXEADORES ===");

for (let i = 0; i < boxeadores.length; i++) {
  const peleasTotales = boxeadores[i].victorias + boxeadores[i].derrotas;
  const porcentajeVictorias = (boxeadores[i].victorias / peleasTotales) * 100;
  const porcentajeKO = (boxeadores[i].kos / peleasTotales) * 100;

  console.log(boxeadores[i].nombre);
  console.log("Peleas:", peleasTotales, `(${boxeadores[i].victorias}V - ${boxeadores[i].derrotas}D)`);
  console.log("% de victorias:", porcentajeVictorias.toFixed(1) + "%");
  console.log("% de KO:", porcentajeKO.toFixed(1) + "%");

  if (boxeadores[i].victorias > masVictorias.victorias) {
    masVictorias = boxeadores[i];
  }
  if (boxeadores[i].kos > masKOs.kos) {
    masKOs = boxeadores[i];
  }
}

console.log("--- RESUMEN ---");
console.log("Boxeador con más victorias:", masVictorias.nombre, `(${masVictorias.victorias} victorias)`);
console.log("Boxeador con más KOs:", masKOs.nombre, `(${masKOs.kos} KOs)`);
