const express = require('express');
const controller = require('../controllers/expenseController');

const router = express.Router();

// CRUD
router.post('/expenses', controller.create);
router.get('/expenses', controller.getAll);
router.get('/expenses/:id', controller.getById);
router.put('/expenses/:id', controller.update);
router.delete('/expenses/:id', controller.delete);

// Relatórios
router.get('/expenses/summary/total', controller.getTotal);
router.get('/expenses/summary/category', controller.getTotalByCategory);

module.exports = router;