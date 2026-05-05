const service = require('../services/expenseService');

module.exports = {
  create(req, res) {
    try {
      const expense = service.create(req.body);
      res.status(201).json(expense);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  getAll(req, res) {
    const expenses = service.getAll(req.query);
    res.json(expenses);
  },

  getById(req, res) {
    try {
      const expense = service.getById(req.params.id);
      res.json(expense);
    } catch {
      res.status(404).json({ error: 'Expense not found' });
    }
  },

  update(req, res) {
    try {
      const expense = service.update(req.params.id, req.body);
      res.json(expense);
    } catch {
      res.status(404).json({ error: 'Expense not found' });
    }
  },

  delete(req, res) {
    try {
      service.delete(req.params.id);
      res.status(204).send();
    } catch {
      res.status(404).json({ error: 'Expense not found' });
    }
  },

  getTotal(req, res) {
    res.json({ total: service.getTotal() });
  },

  getByCategory(req, res) {
    res.json(service.getTotalByCategory());
  }
};