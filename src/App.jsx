import { useEffect, useState } from "react";
import {
  getProducts,
  createProduct,
  stockIn,
  stockOut,
  getCurrentStockReport,
} from "./api";

export default function App() {
  const [products, setProducts] = useState([]);
  const [report, setReport] = useState(null);

  // ✅ message should be an object (fix crash)
  const [msg, setMsg] = useState({ text: "", type: "" });

  // form state
  const [pName, setPName] = useState("");
  const [pSku, setPSku] = useState("");
  const [pCategory, setPCategory] = useState("");
  const [pPrice, setPPrice] = useState("");

  const [productId, setProductId] = useState("");
  const [qtyIn, setQtyIn] = useState("");
  const [qtyOut, setQtyOut] = useState("");

  useEffect(() => {
    loadProducts();
    loadReport();
  }, []);

  async function loadProducts() {
    const data = await getProducts();
    if (data.ok) setProducts(data.products);
  }

  async function loadReport() {
    const data = await getCurrentStockReport();
    if (data.ok) setReport(data.summary);
  }

  async function addProduct(e) {
    e.preventDefault();

    const res = await createProduct({
      name: pName,
      sku: pSku,
      category: pCategory,
      unitPrice: Number(pPrice),
    });

    if (res.ok) {
      setMsg({ type: "success", text: "🎉 Product added!" });
      setPName("");
      setPSku("");
      setPCategory("");
      setPPrice("");
      loadProducts();
      loadReport();
    } else {
      setMsg({ type: "error", text: "❌ Failed to add product!" });
    }
  }

  async function addStock(e) {
    e.preventDefault();
    if (!productId || !qtyIn) return;

    const res = await stockIn({
      productId,
      quantity: Number(qtyIn),
    });
    if (res.ok) {
      setMsg({ type: "success", text: "🔼 Stock added!" });
      setQtyIn("");
      loadProducts();
      loadReport();
    } else {
      setMsg({ type: "error", text: "❌ Failed to add stock!" });
    }
  }

  async function removeStock(e) {
    e.preventDefault();
    if (!productId || !qtyOut) return;

    const res = await stockOut({
      productId,
      quantity: Number(qtyOut),
    });
    if (res.ok) {
      setMsg({ type: "success", text: "🔽 Stock removed!" });
      setQtyOut("");
      loadProducts();
      loadReport();
    } else {
      setMsg({ type: "error", text: "❌ Failed to remove stock!" });
    }
  }

  return (
    <div className="app-root">
      {/* Top hero / header */}
      <header className="app-header">
        <div className="app-header-left">
          <div className="app-logo-circle">IM</div>
          <div>
            <h1 className="app-title">Inventory Manager</h1>
            <p className="app-subtitle">
              Simple, colorful dashboard to manage products & stock.
            </p>
          </div>
        </div>

        {report && (
          <div className="app-header-stats">
            <div className="pill pill-blue">
              <span className="pill-label">Products</span>
              <span className="pill-value">{report.totalProducts}</span>
            </div>
            <div className="pill pill-green">
              <span className="pill-label">Total Qty</span>
              <span className="pill-value">{report.totalQuantity}</span>
            </div>
            <div className="pill pill-purple">
              <span className="pill-label">Stock Value</span>
              <span className="pill-value">₹{report.totalValue}</span>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="app-main">
        {msg.text && (
          <div
            className={`toast ${
              msg.type === "success" ? "toast-ok" : "toast-error"
            }`}
          >
            {msg.text}
          </div>
        )}

        {/* Row 1: Add product + Stock Management */}
        <section className="grid-2">
          {/* Add Product */}
          <div className="card">
            <div className="card-header-row">
              <div>
                <h2 className="card-title">➕ Add Product</h2>
                <p className="card-subtitle">
                  Create a new item with SKU, category & price.
                </p>
              </div>
              <span className="card-badge">Step 1</span>
            </div>

            <form onSubmit={addProduct} className="form">
              <div className="form-row">
                <div className="field">
                  <label>Product Name</label>
                  <input
                    placeholder="e.g. Parle G Biscuits"
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>SKU</label>
                  <input
                    placeholder="e.g. PRL-001"
                    value={pSku}
                    onChange={(e) => setPSku(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label>Category</label>
                  <input
                    placeholder="e.g. Snacks / Grocery"
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Unit Price (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 25"
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                  />
                </div>
              </div>

              <button className="btn btn-primary">✨ Create Product</button>
            </form>
          </div>

          {/* Stock Management */}
          <div className="card">
            <div className="card-header-row">
              <div>
                <h2 className="card-title">📦 Stock Management</h2>
                <p className="card-subtitle">
                  Select a product and adjust stock in / out.
                </p>
              </div>
              <span className="card-badge badge-secondary">Step 2</span>
            </div>

            <div className="field">
              <label>Choose Product</label>
              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              >
                <option value="">-- Select Product --</option>
                {products.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name} ({p.sku})
                  </option>
                ))}
              </select>
            </div>

            <div className="stock-actions">
              <form className="stock-form" onSubmit={addStock}>
                <label>Stock In</label>
                <div className="inline-input">
                  <input
                    type="number"
                    placeholder="Qty In"
                    value={qtyIn}
                    onChange={(e) => setQtyIn(e.target.value)}
                  />
                  <button className="btn btn-success" disabled={!productId}>
                    🔼 Add
                  </button>
                </div>
              </form>

              <form className="stock-form" onSubmit={removeStock}>
                <label>Stock Out</label>
                <div className="inline-input">
                  <input
                    type="number"
                    placeholder="Qty Out"
                    value={qtyOut}
                    onChange={(e) => setQtyOut(e.target.value)}
                  />
                  <button className="btn btn-danger" disabled={!productId}>
                    🔽 Remove
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Row 2: Products table + Summary */}
        <section className="grid-2">
          {/* Products */}
          <div className="card">
            <div className="card-header-row">
              <div>
                <h2 className="card-title">📋 Products</h2>
                <p className="card-subtitle">
                  List of all items with current stock.
                </p>
              </div>
            </div>

            {products.length === 0 ? (
              <p>No products yet. Start by adding one above.</p>
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>SKU</th>
                      <th>Category</th>
                      <th>Price (₹)</th>
                      <th>Stock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p._id}>
                        <td>{p.name}</td>
                        <td>{p.sku}</td>
                        <td>{p.category}</td>
                        <td>{p.unitPrice}</td>
                        <td>{p.currentStock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="card">
            <div className="card-header-row">
              <div>
                <h2 className="card-title">📊 Stock Summary</h2>
                <p className="card-subtitle">
                  Quick overview of total products, quantity and value.
                </p>
              </div>
            </div>

            {report ? (
              <div className="summary-grid">
                <div className="summary-card">
                  <span className="summary-label">Total Products</span>
                  <span className="summary-value">{report.totalProducts}</span>
                </div>
                <div className="summary-card">
                  <span className="summary-label">Total Quantity</span>
                  <span className="summary-value">{report.totalQuantity}</span>
                </div>
                <div className="summary-card">
                  <span className="summary-label">Total Value</span>
                  <span className="summary-value">₹{report.totalValue}</span>
                </div>
              </div>
            ) : (
              <p>No summary data yet.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
