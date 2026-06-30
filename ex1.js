{
  function exibirProduto(produto) {
    console.log("Produto: " + produto.nome);
    console.log("Categoria: " + produto.categoria);
    console.log("Preço: R$ " + produto.preco);

    if (produto.estoque < 10) {
      console.log("Estoque baixo");
    } else {
      console.log("Estoque adequado");
    }

    for (const chave in produto) {
      console.log(chave + ": " + produto[chave]);
    }

    for (const chave in produto) {
      console.log("Tipo de " + chave + ": " + typeof produto[chave]);
    }

    console.log(Object.keys(produto));
  }

  function cadastrarProduto(nome, categoria, preco, estoque) {
    const produto = {
      nome: nome,
      categoria: categoria,
      preco: Number(preco), 
      estoque: estoque,
    };

    if (Number.isNaN(produto.preco)) {
      console.log("Preço inválido");
      return;
    }

    exibirProduto(produto);
  }

  cadastrarProduto("Monitor", "Informática", "899.90", 5);

  cadastrarProduto("Cadeira", "Escritório", "450", 30);
}
