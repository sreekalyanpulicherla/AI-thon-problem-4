const express = require('express');
const db = require('../db');
const router = express.Router();

// GET all goals
router.get('/', (req, res) => {
  db.all('SELECT * FROM goals', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ goals: rows });
  });
});

// POST new goal
router.post('/', (req, res) => {
  const { name, target_amount, current_amount, deadline } = req.body;
  db.run('INSERT INTO goals (name, target_amount, current_amount, deadline) VALUES (?, ?, ?, ?)', [name, target_amount, current_amount || 0, deadline], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, name, target_amount, current_amount: current_amount || 0, deadline });
  });
});

// PUT update goal
router.put('/:id', (req, res) => {
  const { name, target_amount, current_amount, deadline } = req.body;
  db.run('UPDATE goals SET name = ?, target_amount = ?, current_amount = ?, deadline = ? WHERE id = ?', [name, target_amount, current_amount, deadline, req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});

// DELETE goal
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM goals WHERE id = ?', req.params.id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});

module.exports = router;
