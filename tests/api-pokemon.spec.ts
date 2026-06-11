import { test, expect } from '@playwright/test';

test('Prueba de Pokemon - Ejercicio 2', async ({ request }) => {

  // 1. Preguntarle al internet por los datos de Squirtle
  const respuesta1 = await request.get('https://pokeapi.co/api/v2/pokemon/squirtle');
  expect(respuesta1.status()).toBe(200); 
  
  const datosSquirtle = await respuesta1.json();
  const pesoSquirtle = datosSquirtle.weight;
  const urlEspecie = datosSquirtle.species.url;

  // 2. Usar el enlace de la especie para buscar la cadena de evolución
  const respuesta2 = await request.get(urlEspecie);
  expect(respuesta2.status()).toBe(200);
  
  const datosEspecie = await respuesta2.json();
  const urlCadena = datosEspecie.evolution_chain.url;

  // 3. Entrar a la cadena de evolución 
  const respuesta3 = await request.get(urlCadena);
  expect(respuesta3.status()).toBe(200);
  
  const datosCadena = await respuesta3.json();
  
  const nombre1 = datosCadena.chain.species.name; 
  const nombre2 = datosCadena.chain.evolves_to[0].species.name; 
  const nombre3 = datosCadena.chain.evolves_to[0].evolves_to[0].species.name; 

  // 4. Buscar el peso de Wartortle 
  const respuesta4 = await request.get('https://pokeapi.co/api/v2/pokemon/wartortle');
  expect(respuesta4.status()).toBe(200);
  const datosWartortle = await respuesta4.json();
  const pesoWartortle = datosWartortle.weight;

  // 5. Buscar el peso de Blastoise
  const respuesta5 = await request.get('https://pokeapi.co/api/v2/pokemon/blastoise');
  expect(respuesta5.status()).toBe(200);
  const datosBlastoise = await respuesta5.json();
  const pesoBlastoise = datosBlastoise.weight;

  // 6. Guardar los tres pokemones en una lista sencilla
  let lista = [
    { nombre: nombre1, peso: pesoSquirtle },
    { nombre: nombre2, peso: pesoWartortle },
    { nombre: nombre3, peso: pesoBlastoise }
  ];

  // 7. ORDENAR A MANO
  // Comparamos el primero con el segundo, el segundo con el tercero... y si están desordenados los cambiamos de puesto.
  
  // Vuelta 1 de revisión
  if (lista[0].nombre > lista[1].nombre) {
    let aux = lista[0];
    lista[0] = lista[1];
    lista[1] = aux;
  }
  if (lista[1].nombre > lista[2].nombre) {
    let aux = lista[1];
    lista[1] = lista[2];
    lista[2] = aux;
  }
  // Vuelta 2 de revisión (para asegurar que el que quedó atrás suba si es necesario)
  if (lista[0].nombre > lista[1].nombre) {
    let aux = lista[0];
    lista[0] = lista[1];
    lista[1] = aux;
  }

  // 8. Imprimir el resultado final en la pantalla
  console.log('--- LISTA ORDENADA POR NOMBRE ---');
  console.log('Pokemon:', lista[0].nombre, 'Costará un peso de:', lista[0].peso);
  console.log('Pokemon:', lista[1].nombre, 'Costará un peso de:', lista[1].peso);
  console.log('Pokemon:', lista[2].nombre, 'Costará un peso de:', lista[2].peso);
});