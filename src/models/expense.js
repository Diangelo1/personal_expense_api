// GERAR ID SEQUENCIAL

function gerarIdSequencial(despesas) {

  // Se não houver despesas
  if (despesas.length === 0) {
    return "desp_001";
  }

  // Pega último ID
  const ultimoId =
    despesas[despesas.length - 1].id;

  // Extrai número
  const numero =
    parseInt(
      ultimoId.split("_")[1]
    );

  // Incrementa número
  const novoNumero =
    numero + 1;

  // Formata com zeros
  return "desp_" +
    novoNumero
      .toString()
      .padStart(3, "0");
}

// CRIAR NOVA DESPESA

function criarDespesa(dados, despesas) {

  // VALIDAÇÕES

  if (!dados.titulo) {
    throw new Error(
      "Título é obrigatório"
    );
  }
  if (dados.valor === undefined) {
    throw new Error(
      "Valor é obrigatório"
    );
  }

  // Converte valor
  const valorNumero =
    Number(dados.valor);
  if (isNaN(valorNumero)) {
    throw new Error(
      "Valor deve ser numérico"
    );
  }
  if (valorNumero <= 0) {
    throw new Error(
      "Valor deve ser maior que zero"
    );
  }

  // CRIAR OBJETO

  const novaDespesa = {
    id:
      gerarIdSequencial(
        despesas
      ),
    titulo:
      dados.titulo,
    valor:
      valorNumero,
    categoria:
      dados.categoria ||
      "Outros",
    data:
      dados.data,
    descricao:
      dados.descricao ||
      "",
    dataCriacao:
      new Date()
  };
  return novaDespesa;
}

// EXPORTAÇÃO

module.exports = {
  criarDespesa
};