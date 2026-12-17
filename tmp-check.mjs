import { deltaData } from './src/data/deltaData.js';
const m = (id) => deltaData.maquinas.find((x) => x.id === id);
for (const id of ['395-xr', '495-xr', 'gmax-7900']) {
  console.log(id, JSON.stringify(m(id)));
}
console.log('equiposEspeciales:', JSON.stringify(deltaData.equiposEspeciales.map((e) => e.nombre)));
