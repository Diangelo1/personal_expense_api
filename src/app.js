// Importa o framework Express
const express = require("express");
// Importa módulo para trabalhar com arquivos
const fs = require("fs");
// Importa módulo para trabalhar com caminhos
const path = require("path");
// Importa função do model
const {
  criarDespesa
} = require("./models/expense");

// CONFIGURAÇÃO DO SERVIDOR

// Cria aplicação Express
const app = express();
// Permite receber JSON
app.use(express.json());

// DEFININDO CAMINHO DO JSON

// Caminho até o arquivo despesas.json
const caminhoArquivo = path.join(
  __dirname,
  "data",
  "despesas.json"
);

// FUNÇÃO PARA LER DESPESAS

function lerDespesas() {
  const dadosArquivo =
    fs.readFileSync(caminhoArquivo);
  const despesas =
    JSON.parse(dadosArquivo);
  return despesas;
}

// FUNÇÃO PARA SALVAR DESPESAS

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

// LISTAR TODAS AS DESPESAS

app.get("/despesas", (req, res) => {
  const despesas =
    lerDespesas();
  res.json(despesas);
  console.log(
    "Listou despesas corretamente."
  );
});

// CRIAR NOVA DESPESA

app.post("/despesas", (req, res) => {
  try {
    const despesas =
      lerDespesas();
    // Usa o MODEL
    const novaDespesa =
      criarDespesa(
        req.body,
        despesas
      );
    despesas.push(
      novaDespesa
    );
    salvarDespesas(
      despesas
    );
    res
      .status(201)
      .json(novaDespesa);
    console.log(
      "Criou despesa com sucesso."
    );
  }
  catch (erro) {
    res.status(400).json({
      erro: erro.message
    });
  }
});

// BUSCAR DESPESA POR ID

app.get("/despesas/:id", (req, res) => {
  const despesas =
    lerDespesas();

  const despesa =
    despesas.find(
      d =>
        d.id === req.params.id
    );
  if (!despesa) {
    return res
      .status(404)
      .json({
        erro:
          "Despesa não encontrada"
      });
  }
  res.json(despesa);
  console.log(
    "Buscou despesa pelo ID."
  );
});

// ATUALIZAR DESPESA

app.put("/despesas/:id", (req, res) => {
  const despesas =
    lerDespesas();

  const indice =
    despesas.findIndex(
      d =>
        d.id === req.params.id
    );
  if (indice === -1) {
    return res
      .status(404)
      .json({
        erro:
          "Despesa não encontrada"
      });
  }
  despesas[indice] = {
    ...despesas[indice],
    ...req.body
  };
  salvarDespesas(
    despesas
  );
  res.json(
    despesas[indice]
  );
  console.log(
    "Atualizou despesa."
  );
});

// REMOVER DESPESA

app.delete("/despesas/:id", (req, res) => {
  const despesas =
    lerDespesas();

  const novasDespesas =
    despesas.filter(
      d =>
        d.id !== req.params.id
    );
  salvarDespesas(
    novasDespesas
  );
  res.json({
    mensagem:
      "Despesa removida"
  });
});

// RESUMO TOTAL

app.get(
  "/despesas/resumo/total",
  (req, res) => {
    const despesas =
      lerDespesas();

    const total =
      despesas.reduce(
        (soma, d) =>
          soma + d.valor,
        0
      );
    res.json({
      total: total
    });
    console.log(
      "Retornou total das despesas."
    );
  }
);

// RESUMO POR CATEGORIA

app.get(
  "/despesas/resumo/categoria",
  (req, res) => {
    const despesas =
      lerDespesas();

    const resumo = {};

    despesas.forEach(
      d => {
        if (
          !resumo[d.categoria]
        ) {
          resumo[d.categoria] = 0;
        }
        resumo[d.categoria] +=
          d.valor;
      }
    );
    res.json(resumo);
  }
);

// INICIAR SERVIDOR

app.listen(3000, () => {
  console.log(
    "Servidor rodando na porta 3000"
  );
});