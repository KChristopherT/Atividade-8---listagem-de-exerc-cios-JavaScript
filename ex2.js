{
  function controlarMatricula(disciplinas) {

    for (let i = 0; i < disciplinas.length; i++) {
      console.log(disciplinas[i]);
    }

    console.log("Total: " + disciplinas.length);

    if (disciplinas.includes("JavaScript")) {
      console.log("Aluno cursa JavaScript");
    } else {
      console.log("Aluno não cursa JavaScript");
    }

    disciplinas.push("Projeto Integrador");

    for (let i = 0; i < disciplinas.length; i++) {
      if (disciplinas[i] === "") {
        continue;
      }

      if (disciplinas[i] === "TCC") {
        console.log(disciplinas[i]);
        console.log("Laço interrompido");
        break;
      }

      console.log(disciplinas[i]);
    }
  }

  controlarMatricula(["HTML", "CSS", "JavaScript"]);

  controlarMatricula(["Banco de Dados", "", "TCC", "Redes"]);
}
