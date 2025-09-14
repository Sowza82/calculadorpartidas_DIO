function calcularRankeadas(vitorias, derrotas) {
  // Calcula o saldo
  let saldoVitorias = vitorias - derrotas;
  let nivel = "";

  // Estrutura de decisão para definir o nível
  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
    nivel = "Lendário";
  } else if (vitorias >= 101) {
    nivel = "Imortal";
  }

  // Retorna a mensagem final
  return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

// 🔹 Exemplos de teste
console.log(calcularRankeadas(5, 3));
console.log(calcularRankeadas(15, 2));
console.log(calcularRankeadas(35, 10));
