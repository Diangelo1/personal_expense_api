const { v4: uuidv4 } = require('uuid');
const repository = require('../repositories/expenseRepository');

function validate(expense) {
  if (!expense.title) throw new Error('Title is required');
  if (expense.amount <= 0) throw new Error('Amount must be greater than zero');

  const date = new Date(expense.date);
  if (date > new Date()) throw new Error('Date cannot be in the future');
}

module.exports = {
  create(data) {
    validate(data);

    const newExpense = {
      id: 'exp_' + uuidv4(),
      ...data,
      createdAt: new Date()
    };

    return repository.save(newExpense);
  },

  getAll(filters) {
    let expenses = repository.findAll();

    if (filters.category) {
      expenses = expenses.filter(e => e.category === filters.category);
    }

    if (filters.date) {
      expenses = expenses.filter(e => e.date === filters.date);
    }

    return expenses;
  },

  getById(id) {
    const expense = repository.findById(id);
    if (!expense) throw new Error('Expense not found');
    return expense;
  },

  update(id, data) {
    const existing = repository.findById(id);
    if (!existing) throw new Error('Expense not found');

    validate({ ...existing, ...data });

    return repository.update(id, data);
  },

  delete(id) {
    const existing = repository.findById(id);
    if (!existing) throw new Error('Expense not found');

    repository.delete(id);
  },

  getTotal() {
    const expenses = repository.findAll();
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  },

  getTotalByCategory() {
    const expenses = repository.findAll();

    return expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});
  }
};