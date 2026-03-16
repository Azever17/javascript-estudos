
/* Desafio: Faça um programa para calcular o valor de uma viagem.
Você terá 3 variáveis: Preço, Gasto médio e Distância.
*/

const precoCombustivel = 6.19;
const kmPorLitros = 8.0;
const distanciaEmKm = 100;

const litrosConsumidos = distanciaEmKm / kmPorLitros;
const valorGasto = litrosConsumidos * precoCombustivel;
console.log(valorGasto.toFixed(2));