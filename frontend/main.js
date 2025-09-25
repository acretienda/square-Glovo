const API_URL = '/orders';

async function loadOrders() {
  const res = await fetch(API_URL);
  const orders = await res.json();
  const table = document.getElementById('ordersTable');
  table.innerHTML = '';
  orders.forEach(o => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${o.id}</td>
      <td>${o.customer_name}</td>
      <td>${o.address}</td>
      <td>${o.items}</td>
      <td>${o.status}</td>
      <td>${o.status === 'new' ? `<button onclick="acceptOrder(${o.id})">Aceptar</button>` : ''}</td>
    `;
    table.appendChild(tr);
  });
}

async function acceptOrder(id) {
  await fetch(`/orders/${id}/accept`, { method: 'POST' });
  loadOrders();
}

loadOrders();
setInterval(loadOrders, 5000);