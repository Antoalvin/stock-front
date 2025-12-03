const API_BASE = "http://localhost:5000"; // change to 5001 if backend port change pannina

async function safeFetch(url, options = {}) {
  try {
    const res = await fetch(url, options);
    return await res.json();
  } catch (err) {
    console.error("API error:", err);
    return { ok: false, error: "Network error" };
  }
}

export async function getProducts() {
  return safeFetch(`${API_BASE}/api/products`);
}

export async function createProduct(payload) {
  return safeFetch(`${API_BASE}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function updateProduct(id, payload) {
  return safeFetch(`${API_BASE}/api/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function stockIn(payload) {
  return safeFetch(`${API_BASE}/api/stock/in`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function stockOut(payload) {
  return safeFetch(`${API_BASE}/api/stock/out`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function getCurrentStockReport() {
  return safeFetch(`${API_BASE}/api/reports/current-stock`);
}
