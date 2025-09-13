const express = require('express');
const db = require('../db');
const router = express.Router();

// Simple categorization function
function categorizeExpense(description) {
  const lowerDesc = description.toLowerCase();
  if (lowerDesc.includes('food') || lowerDesc.includes('restaurant') || lowerDesc.includes('grocery')) {
    return 'Food';
  } else if (lowerDesc.includes('transport') || lowerDesc.includes('bus') || lowerDesc.includes('taxi')) {
    return 'Transportation';
  } else if (lowerDesc.includes('book') || lowerDesc.includes('course') || lowerDesc.includes('education')) {
    return 'Education';
  } else if (lowerDesc.includes('entertainment') || lowerDesc.includes('movie') || lowerDesc.includes('game')) {
    return 'Entertainment';
  } else {
    return 'Other';
  }
}

// GET all expenses
router.get('/', (req, res) => {
  db.all('SELECT * FROM expenses', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ expenses: rows });
  });
});

// POST new expense
router.post('/', (req, res) => {
  const { description, amount, date } = req.body;
  const category = categorizeExpense(description);
  db.run('INSERT INTO expenses (description, amount, category, date) VALUES (?, ?, ?, ?)', [description, amount, category, date], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, description, amount, category, date });
  });
});

// PUT update expense
router.put('/:id', (req, res) => {
  const { description, amount, category, date } = req.body;
  db.run('UPDATE expenses SET description = ?, amount = ?, category = ?, date = ? WHERE id = ?', [description, amount, category, date, req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});

// DELETE expense
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM expenses WHERE id = ?', req.params.id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});

module.exports = router;
