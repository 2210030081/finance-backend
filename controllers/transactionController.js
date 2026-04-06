const Transaction = require('../models/Transaction');

const createTransaction = async (req, res) => {
  try {
    const { amount, type, category, date, note } = req.body;
    const createdBy = req.user?.id;

    const transaction = new Transaction({
      amount,
      type,
      category,
      date,
      note,
      createdBy,
    });

    const savedTransaction = await transaction.save();
    return res.status(201).json(savedTransaction);
  } catch (error) {
    console.error('createTransaction error:', error.message);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Server error while creating transaction' });
  }
};

const getTransactions = async (req, res) => {
  try {
    const { type, category } = req.query;
    const filter = {};

    if (type) filter.type = type;
    if (category) filter.category = category;

    const transactions = await Transaction.find(filter).sort({ date: -1 });
    return res.status(200).json(transactions);
  } catch (error) {
    console.error('getTransactions error:', error.message);
    return res.status(500).json({ message: 'Server error while fetching transactions' });
  }
};

const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedTransaction = await Transaction.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedTransaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    return res.status(200).json(updatedTransaction);
  } catch (error) {
    console.error('updateTransaction error:', error.message);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Server error while updating transaction' });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTransaction = await Transaction.findByIdAndDelete(id);

    if (!deletedTransaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    return res.status(200).json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('deleteTransaction error:', error.message);
    return res.status(500).json({ message: 'Server error while deleting transaction' });
  }
};

module.exports = {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
};
