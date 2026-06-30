{
  function gerarFichaDeLeitura(titulo, autor) {

    return `O livro "${titulo}" foi escrito por ${autor}.`;
  }

  function controlarBiblioteca(textoAutores, autorBuscado, titulo) {

    const autores = textoAutores.split(",");

    for (let i = 0; i < autores.length; i++) {
      console.log(autores[i]);
    }

    if (autores.includes(autorBuscado)) {
      console.log("Autor encontrado");
    } else {
      console.log("Autor não encontrado");
    }

    console.log(gerarFichaDeLeitura(titulo, autores[0]));

    console.log(autores.join(", "));
  }

  controlarBiblioteca(
    "Machado de Assis,Clarice Lispector,Monteiro Lobato",
    "Machado de Assis",
    "Dom Casmurro",
  );

  controlarBiblioteca(
    "J. K. Rowling,J. R. R. Tolkien",
    "George Orwell",
    "Harry Potter",
  );
}