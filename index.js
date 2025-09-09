const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let expenses = [];

// Get all expenses
app.get("/expenses", (req, res) => {
  res.json(expenses);
});

// Add new expense
app.post("/expenses", (req, res) => {
  const { title, amount, category, date } = req.body;
  const expense = { id: Date.now(), title, amount, category, date };
  expenses.push(expense);
  res.json(expense);
});

// Delete expense
app.delete("/expenses/:id", (req, res) => {
  const id = parseInt(req.params.id);
  expenses = expenses.filter(exp => exp.id !== id);
  res.json({ success: true });
});

app.listen(3000, () => console.log("✅ Server running at http://localhost:3000"));
