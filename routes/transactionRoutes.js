const express = require('express');
const router = express.Router();
const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/transactionController');
const { authenticate } = require('../middleware/authenticate');
const { authorize } = require('../middleware/authorize');

router.post('/transactions', authenticate, authorize(['admin']), createTransaction);
router.get('/transactions', authenticate, authorize(['admin', 'analyst', 'viewer']), getTransactions);
router.put('/transactions/:id', authenticate, authorize(['admin']), updateTransaction);
router.delete('/transactions/:id', authenticate, authorize(['admin']), deleteTransaction);

module.exports = router;
