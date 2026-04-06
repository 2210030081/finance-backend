const Transaction = require('../models/Transaction');

const getSummary = async (req, res) => {
  try {
    const incomeResult = await Transaction.aggregate([
      { $match: { type: 'income' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const expenseResult = await Transaction.aggregate([
      { $match: { type: 'expense' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const totalIncome = incomeResult[0]?.total || 0;
    const totalExpense = expenseResult[0]?.total || 0;
    const netBalance = totalIncome - totalExpense;

    return res.status(200).json({
      totalIncome,
      totalExpense,
      netBalance,
    });
  } catch (error) {
    console.error('getSummary error:', error.message);
    return res.status(500).json({ message: 'Server error while fetching summary' });
  }
};

module.exports = { getSummary };
