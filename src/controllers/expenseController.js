const Model =
  require("../models/expenseModel");
const View =
  require("../views/expenseView");

// LISTAR

function listar(req, res) {
  const despesas =
    Model.lerDespesas();
  View.sucesso(
    res,
    despesas
  );
}

// CRIAR

function criar(req, res) {
  try {
    const nova =
      Model.adicionarDespesa(
        req.body
      );

    View.sucesso(
      res,
      nova,
      201
    );
  }
  catch (erro) {
    View.erro(
      res,
      erro.message,
      400
    );
  }
}

// BUSCAR

function buscar(req, res) {
  const despesa =
    Model.buscarPorId(
      req.params.id
    );
  if (!despesa) {
    return View.erro(
      res,
      "Despesa não encontrada",
      404
    );
  }
  View.sucesso(
    res,
    despesa
  );
}

// ATUALIZAR

function atualizar(req, res) {
  const atualizada =
    Model.atualizarDespesa(
      req.params.id,
      req.body
    );
  if (!atualizada) {
    return View.erro(
      res,
      "Despesa não encontrada",
      404
    );
  }
  View.sucesso(
    res,
    atualizada
  );
}

// REMOVER

function remover(req, res) {
  Model.removerDespesa(
    req.params.id
  );
  View.sucesso(
    res,
    {
      mensagem:
        "Despesa removida"
    }
  );
}

// TOTAL

function total(req, res) {
  const total =
    Model.totalDespesas();
  View.sucesso(
    res,
    { total }
  );
}

// POR CATEGORIA

function porCategoria(req,res) {

  const resumo =
    Model.totalPorCategoria();
  View.sucesso(
    res,
    resumo
  );
}

module.exports = {
  listar,
  criar,
  buscar,
  atualizar,
  remover,
  total,
  porCategoria
};