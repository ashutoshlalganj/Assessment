const Transaction = require("../models/Transaction");

// Main summary
exports.summary = async (req, res) => {
  try {
    const filter = {};
    if (req.user.role !== "admin") {
      filter.userId = req.user.id;
    }

    const data = await Transaction.find(filter);

    let income = 0;
    let expense = 0;
    const categoryMap = {};

    data.forEach((t) => {
      if (t.type === "income") income += t.amount;
      else expense += t.amount;

      const key = `${t.type}:${t.category}`;
      categoryMap[key] = (categoryMap[key] || 0) + t.amount;
    });

    // Format category totals
    const categoryTotals = Object.entries(categoryMap).map(([key, total]) => {
      const [type, category] = key.split(":");
      return { type, category, total };
    });

    // Recent 5 transactions
    const recent = await Transaction.find(filter)
      .sort({ date: -1 })
      .limit(5)
      .populate("userId", "name");

    // Monthly trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyFilter = { ...filter, date: { $gte: sixMonthsAgo } };
    const monthlyData = await Transaction.find(monthlyFilter);

    const monthlyMap = {};
    monthlyData.forEach((t) => {
      const key = `${t.date.getFullYear()}-${String(t.date.getMonth() + 1).padStart(2, "0")}`;
      if (!monthlyMap[key]) monthlyMap[key] = { income: 0, expense: 0 };
      if (t.type === "income") monthlyMap[key].income += t.amount;
      else monthlyMap[key].expense += t.amount;
    });

    const monthlyTrends = Object.entries(monthlyMap)
      .map(([month, vals]) => ({ month, ...vals }))
      .sort((a, b) => a.month.localeCompare(b.month));

    res.json({
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense,
      categoryTotals,
      recentTransactions: recent,
      monthlyTrends,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
