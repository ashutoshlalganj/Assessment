// Service layer — helper functions for data seeding or reusable logic

const User = require("../models/User");
const Transaction = require("../models/Transaction");
const bcrypt = require("bcryptjs");

/**
 * Seeds the database with a default admin user and sample transactions
 * Run once for development/demo purposes
 */
exports.seedData = async () => {
  try {
    const adminExists = await User.findOne({ email: "admin@finance.com" });
    if (adminExists) return console.log("Seed: Admin already exists, skipping.");

    const hash = await bcrypt.hash("admin123", 10);

    const admin = await User.create({
      name: "Admin User",
      email: "admin@finance.com",
      password: hash,
      role: "admin",
    });

    const sampleTransactions = [
      { amount: 5000, type: "income", category: "Salary", date: new Date("2026-01-15"), note: "January salary", userId: admin._id },
      { amount: 1200, type: "expense", category: "Rent", date: new Date("2026-01-20"), note: "Monthly rent", userId: admin._id },
      { amount: 300, type: "expense", category: "Groceries", date: new Date("2026-02-05"), note: "Weekly groceries", userId: admin._id },
      { amount: 5000, type: "income", category: "Salary", date: new Date("2026-02-15"), note: "February salary", userId: admin._id },
      { amount: 150, type: "expense", category: "Utilities", date: new Date("2026-02-20"), note: "Electricity bill", userId: admin._id },
      { amount: 800, type: "income", category: "Freelance", date: new Date("2026-03-01"), note: "Side project", userId: admin._id },
      { amount: 5000, type: "income", category: "Salary", date: new Date("2026-03-15"), note: "March salary", userId: admin._id },
      { amount: 1200, type: "expense", category: "Rent", date: new Date("2026-03-20"), note: "Monthly rent", userId: admin._id },
      { amount: 200, type: "expense", category: "Entertainment", date: new Date("2026-03-25"), note: "Movie & dining", userId: admin._id },
      { amount: 5000, type: "income", category: "Salary", date: new Date("2026-04-01"), note: "April salary", userId: admin._id },
    ];

    await Transaction.insertMany(sampleTransactions);
    console.log("Seed: Default admin + sample data created.");
  } catch (err) {
    console.error("Seed error:", err.message);
  }
};
