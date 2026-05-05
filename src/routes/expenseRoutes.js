const express = require('express');
const controller = require('../controllers/expenseController');

const router = express.Router();

router.post('/expenses', controller.create);
router.get('/expenses', controller.getAll);
router.get('/expenses/summary/total', controller.getTotal);
router.get('/expenses/summary/category', controller.getByCategory);
router.get('/expenses/:id', controller.getById);
router.put('/expenses/:id', controller.update);
router.delete('/expenses/:id', controller.delete);

module.exports = router;