const express = require('express');
const db = require('../db');
const router = express.Router();

// GET all alerts
router.get('/', (req, res) => {
  db.all('SELECT * FROM alerts', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ alerts: rows });
  });
});

// POST new alert (manually or triggered)
router.post('/', (req, res) => {
  const { message, type, date } = req.body;
  db.run('INSERT INTO alerts (message, type, date) VALUES (?, ?, ?)', [message, type, date], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, message, type, date });
  });
});

// DELETE alert
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM alerts WHERE id = ?', req.params.id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});

module.exports = router;
