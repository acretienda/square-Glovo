const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/webhook', (req, res) => {
  const order = req.body;
  const items = JSON.stringify(order.items);
  db.run(
    `INSERT INTO orders (glovo_id, customer_name, address, items, status) VALUES (?, ?, ?, ?, ?)`,
    [order.order_id, order.customer.name, order.customer.address, items, 'new'],
    function(err) {
      if (err) return res.status(500).send(err.message);
      res.status(200).send({ message: 'Pedido recibido' });
    }
  );
});

router.get('/', (req, res) => {
  db.all(`SELECT * FROM orders ORDER BY id DESC`, [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

router.post('/:id/accept', (req, res) => {
  const id = req.params.id;
  db.run(`UPDATE orders SET status = 'accepted' WHERE id = ?`, [id], function(err) {
    if (err) return res.status(500).send(err.message);
    res.json({ message: 'Pedido aceptado' });
  });
});

module.exports = router;