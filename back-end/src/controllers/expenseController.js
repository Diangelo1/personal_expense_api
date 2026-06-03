const service = require('../services/expenseService');

function getStatusCode(error) {

  if (error.message === 'Expense not found') {
    return 404;
  }

  return 400;
}

function handleError(res, error) {

  return res
    .status(getStatusCode(error))
    .json({
      error: error.message
    });
}

module.exports = {

  async create(req, res) {

    try {

      const expense = await service.create(req.body);

      return res.status(201).json(expense);

    } catch (error) {

      return handleError(res, error);
    }
  },

  async getAll(req, res) {

    try {

      const expenses = await service.getAll(req.query);

      return res.status(200).json(expenses);

    } catch (error) {

      return res.status(500).json({
        error: error.message
      });
    }
  },

  async getById(req, res) {

    try {

      const expense = await service.getById(req.params.id);

      return res.status(200).json(expense);

    } catch (error) {

      return handleError(res, error);
    }
  },

  async update(req, res) {

    try {

      const expense = await service.update(
        req.params.id,
        req.body
      );

      return res.status(200).json(expense);

    } catch (error) {

      return handleError(res, error);
    }
  },

  async delete(req, res) {

    try {

      await service.delete(req.params.id);

      return res.status(204).send();

    } catch (error) {

      return handleError(res, error);
    }
  },

  async getTotal(req, res) {

    try {

      const total = await service.getTotal();

      return res.status(200).json({
        total
      });

    } catch (error) {

      return res.status(500).json({
        error: error.message
      });
    }
  },

  async getTotalByCategory(req, res) {

    try {

      const result =
        await service.getTotalByCategory();

      return res.status(200).json(result);

    } catch (error) {

      return res.status(500).json({
        error: error.message
      });
    }
  }
};