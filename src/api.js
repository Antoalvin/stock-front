const API_BASE = "http://localhost:5000";

export async function getProducts() {
  const res = await fetch(`${API_BASE}/api/products`);
  return res.json();
}

export async function createProduct(payload) {
  const res = await fetch(`${API_BASE}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function stockIn(payload) {
  const res = await fetch(`${API_BASE}/api/stock/in`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function stockOut(payload) {
  const res = await fetch(`${API_BASE}/api/stock/out`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getCurrentStockReport() {
  const res = await fetch(`${API_BASE}/api/reports/current-stock`);
  return res.json();
}
