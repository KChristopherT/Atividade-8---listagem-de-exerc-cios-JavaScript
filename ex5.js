{
  function exibirEvento(evento) {
    console.log("Evento: " + evento.nome);

    const possuiLocal = evento.hasOwnProperty("local");

    if (possuiLocal) {
      console.log("Local: " + evento.local);
    }

    console.log(evento.data.toLocaleDateString("pt-BR"));

    console.log("Participantes: " + evento.participantes.length);

    if (evento.participantes.length > 0) {
      console.log("Pelo menos um participante cadastrado");
    } else {
      console.log("Nenhum participante cadastrado");
    }

    console.log("Local cadastrado: " + possuiLocal);

    for (const chave in evento) {
      console.log(chave + ": " + evento[chave]);
    }

    for (const chave in evento) {
      console.log("Tipo de " + chave + ": " + typeof evento[chave]);
    }
  }

  exibirEvento({
    nome: "Semana da Tecnologia",
    local: "Auditório",
    data: new Date("2026-08-20"),
    participantes: ["Ana", "Carlos", "Marcos"],
  });

  exibirEvento({
    nome: "Workshop Angular",
    local: "Laboratório 5",
    data: new Date("2026-09-10"),
    participantes: [],
  });
}
