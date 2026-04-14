const express =
  require("express");

const Controller =
  require("./controllers/expenseController");

const app = express();

app.use(express.json());

// ROTAS

app.get(
  "/despesas",
  Controller.listar
);

app.post(
  "/despesas",
  Controller.criar
);

app.get(
  "/despesas/:id",
  Controller.buscar
);

app.put(
  "/despesas/:id",
  Controller.atualizar
);

app.delete(
  "/despesas/:id",
  Controller.remover
);

app.get(
  "/despesas/resumo/total",
  Controller.total
);

app.get(
  "/despesas/resumo/categoria",
  Controller.porCategoria
);

app.listen(3000, () => {

  console.log(
    "Servidor rodando na porta 3000"
  );

});