function sucesso(
  res,
  dados,
  status = 200
) {

  res
    .status(status)
    .json(dados);

}

function erro(
  res,
  mensagem,
  status = 500
) {

  res
    .status(status)
    .json({
      erro: mensagem
    });

}

module.exports = {

  sucesso,
  erro

};