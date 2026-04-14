const fs = require("fs");
const path = require("path");

// CAMINHO DO ARQUIVO

const caminhoArquivo = path.join(
  __dirname,
  "../data/despesas.json"
);

// LER DESPESAS

function lerDespesas() {

  const dadosArquivo =
    fs.readFileSync(caminhoArquivo);

  return JSON.parse(dadosArquivo);

}

// SALVAR DESPESAS

function salvarDespesas(despesas) {

  const dadosJSON =
    JSON.stringify(
      despesas,
      null,
      2
    );

  fs.writeFileSync(
    caminhoArquivo,
    dadosJSON
  );

}

// GERAR ID SEQUENCIAL (SEU CÓDIGO)

function gerarIdSequencial(despesas) {

  if (despesas.length === 0) {

    return "desp_001";

  }

  const ultimoId =
    despesas[despesas.length - 1].id;

  const numero =
    parseInt(
      ultimoId.split("_")[1]
    );

  const novoNumero =
    numero + 1;

  return "desp_" +
    novoNumero
      .toString()
      .padStart(3, "0");

}

// CRIAR DESPESA (SEU CÓDIGO ADAPTADO)

function adicionarDespesa(dados) {

  const despesas =
    lerDespesas();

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

  despesas.push(
    novaDespesa
  );

  salvarDespesas(
    despesas
  );

  return novaDespesa;

}

// BUSCAR POR ID

function buscarPorId(id) {

  const despesas =
    lerDespesas();

  return despesas.find(
    d => d.id === id
  );

}

// ATUALIZAR

function atualizarDespesa(
  id,
  dados
) {

  const despesas =
    lerDespesas();

  const indice =
    despesas.findIndex(
      d => d.id === id
    );

  if (indice === -1)
    return null;

  despesas[indice] = {

    ...despesas[indice],
    ...dados

  };

  salvarDespesas(
    despesas
  );

  return despesas[indice];

}

// REMOVER

function removerDespesa(id) {

  const despesas =
    lerDespesas();

  const novas =
    despesas.filter(
      d => d.id !== id
    );

  salvarDespesas(novas);

}

// TOTAL

function totalDespesas() {

  const despesas =
    lerDespesas();

  return despesas.reduce(
    (soma, d) =>
      soma + d.valor,
    0
  );

}

// POR CATEGORIA

function totalPorCategoria() {

  const despesas =
    lerDespesas();

  const resumo = {};

  despesas.forEach(d => {

    if (!resumo[d.categoria]) {

      resumo[d.categoria] = 0;

    }

    resumo[d.categoria] +=
      d.valor;

  });

  return resumo;

}

module.exports = {

  lerDespesas,
  adicionarDespesa,
  buscarPorId,
  atualizarDespesa,
  removerDespesa,
  totalDespesas,
  totalPorCategoria

};