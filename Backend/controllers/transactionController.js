const Transaction = require("../models/Transaction");

exports.addTransactions = async (req, res) => {
  try {
    const { type, amount, category, description } = req.body;
    const transaction = new Transaction({
      user: req.user.id,
      type,
      amount,
      category,
      description,
    });
    await transaction.save();
    res.json(transaction);
  } catch (err) {
    console.error("Transaction Error:", err);
    res.status(400).json({ message: err.message, error: err });
  }
};
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({
      date: -1,
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.deleteTransactions = async (req, res) => {
  try {
    const deleted = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!deleted)
      return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json({ message: "Transaction Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.updateTransactions = async (req, res) => {
  try {
    const updated = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!updated)
      return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
