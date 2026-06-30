{
  const limiteDeGastos = 2000;

  function calcularTotalDeGastos(gastos) {
    let total = 0;

    for (let i = 0; i < gastos.length; i++) {
      const valor = Number(gastos[i]); 

      if (Number.isNaN(valor)) {
        continue;
      }

      total += valor; 
    }

    return total;
  }

  function controlarFinancas(gastos) {
    const total = calcularTotalDeGastos(gastos);

    console.log("Total: R$ " + total);

    if (total > limiteDeGastos) {
      console.log("Limite ultrapassado");
    } else {
      console.log("Gastos dentro do limite");
    }
  }

  controlarFinancas(["500", "350.50", "1000"]);

  controlarFinancas(["800", "900", "700"]);
}
