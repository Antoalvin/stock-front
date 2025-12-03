// src/api.js (or wherever this file is)
const API_BASE = "http://localhost:5000";

async function request(path, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    const data = await res.json().catch(() => ({}));

    // debug – you can remove later
    console.log("API:", path, "status:", res.status, "data:", data);

    return { ok: res.ok, status: res.status, ...data };
  } catch (err) {
    console.error("API error:", path, err);
    return { ok: false, status: 0, error: err.message };
  }
}

export async function getProducts() {
  const res = await request("/api/products");
  // App expects { ok, products }
  return {
    ok: res.ok,
    products: res.products ?? res.data ?? [],
  };
}

export async function createProduct(payload) {
  return request("/api/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function stockIn(payload) {
  return request("/api/stock/in", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function stockOut(payload) {
  return request("/api/stock/out", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getCurrentStockReport() {
  const res = await request("/api/reports/current-stock");
  return {
    ok: res.ok,
    summary: res.summary ?? res.data ?? null,
  };
}
