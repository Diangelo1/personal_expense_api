const { Expense } = require('../models/expenseModel');

module.exports = {

  async findAll() {
    return Expense.findAll();
  },

  async findById(id) {
    return Expense.findByPk(id);
  },

  async save(expense) {
    return Expense.create(expense);
  },

  async update(id, updatedData) {

    const [rowsAffected] = await Expense.update(
      updatedData,
      {
        where: { id }
      }
    );

    if (!rowsAffected) {
      return null;
    }

    return Expense.findByPk(id);
  },

  async delete(id) {
    return Expense.destroy({
      where: { id }
    });
  }
};