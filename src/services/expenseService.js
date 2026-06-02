const repository = require('../repositories/expenseRepository');

function validate(expense) {

  if (!expense.title || expense.title.trim() === '') {
    throw new Error('Title is required');
  }

  if (
    expense.amount === undefined ||
    isNaN(expense.amount) ||
    Number(expense.amount) <= 0
  ) {
    throw new Error('Amount must be greater than zero');
  }

  const date = new Date(expense.date);

  if (isNaN(date.getTime())) {
    throw new Error('Invalid date');
  }

  if (date > new Date()) {
    throw new Error('Date cannot be in the future');
  }

  if (!expense.category) {
    throw new Error('Category is required');
  }
}

module.exports = {

  async create(data) {

    validate(data);

    return repository.save({
      ...data,
      createdAt: new Date()
    });
  },

  async getAll(filters = {}) {

    let expenses = await repository.findAll();

    if (filters.category) {
      expenses = expenses.filter(
        expense => expense.category === filters.category
      );
    }

    if (filters.date) {
      expenses = expenses.filter(
        expense => expense.date === filters.date
      );
    }

    return expenses;
  },

  async getById(id) {

    const expense = await repository.findById(id);

    if (!expense) {
      throw new Error('Expense not found');
    }

    return expense;
  },

  async update(id, data) {

    const existing = await repository.findById(id);

    if (!existing) {
      throw new Error('Expense not found');
    }

    validate({
      ...existing.dataValues,
      ...data
    });

    return repository.update(id, data);
  },

  async delete(id) {

    const existing = await repository.findById(id);

    if (!existing) {
      throw new Error('Expense not found');
    }

    return repository.delete(id);
  },

  async getTotal() {

    const expenses = await repository.findAll();

    return expenses.reduce(
      (total, expense) => total + Number(expense.amount),
      0
    );
  },

  async getTotalByCategory() {

    const expenses = await repository.findAll();

    return expenses.reduce((accumulator, expense) => {

      accumulator[expense.category] =
        (accumulator[expense.category] || 0)
        + Number(expense.amount);

      return accumulator;

    }, {});
  }
};