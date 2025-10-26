const args = process.argv.slice(2);

if (args.length < 3) {
  console.log("Uso correto: node conversor.js <valor> <origem> <destino>");
  process.exit(1);
}

const valor = parseFloat(args[0]);
const origem = args[1].toLowerCase();
const destino = args[2].toLowerCase();

// Validação do valor
if (isNaN(valor)) {
  console.log("Erro: O valor deve ser um número válido.");
  process.exit(1);
}

function converter(valor, origem, destino) {
  // Distância
  if (origem === "km" && destino === "milhas") return valor * 0.621371;
  if (origem === "milhas" && destino === "km") return valor / 0.621371;

  // Temperatura
  if (origem === "celsius" && destino === "fahrenheit") return (valor * 9 / 5) + 32;
  if (origem === "fahrenheit" && destino === "celsius") return (valor - 32) * 5 / 9;

  // Se chegou aqui, conversão não suportada
  return null;
}

const resultado = converter(valor, origem, destino);

// Verifica se a conversão foi bem-sucedida
if (resultado === null) {
  console.log(`Conversão de "${origem}" para "${destino}" não suportada.`);
  process.exit(1);
}

// Exibe a resposta formatada
let mensagem = "";

if (origem === "km" && destino === "milhas") {
  mensagem = `${valor} quilômetros é igual a ${resultado.toFixed(2)} milhas.`;
} else if (origem === "milhas" && destino === "km") {
  mensagem = `${valor} milhas é igual a ${resultado.toFixed(2)} quilômetros.`;
} else if (origem === "celsius" && destino === "fahrenheit") {
  mensagem = `${valor}°C equivalem a ${resultado.toFixed(2)}°F.`;
} else if (origem === "fahrenheit" && destino === "celsius") {
  mensagem = `${valor}°F equivalem a ${resultado.toFixed(2)}°C.`;
}

console.log(mensagem);