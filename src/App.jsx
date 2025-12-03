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

  // message: { type: "success" | "error", text: string } | null
  const [msg, setMsg] = useState(null);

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
    try {
      const data = await getProducts();
      console.log("getProducts response:", data);
      if (data.ok) {
        setProducts(data.products || []);
      } else {
        setMsg({
          type: "error",
          text: data.error || "Failed to load products",
        });
      }
    } catch (err) {
      console.error("getProducts error:", err);
      setMsg({
        type: "error",
        text: "Server connect agala (products). Backend run pannirukkiya?",
      });
    }
  }

  async function loadReport() {
    try {
      const data = await getCurrentStockReport();
      console.log("getCurrentStockReport response:", data);
      if (data.ok) {
        setReport(data.summary || null);
      } else {
        setMsg({ type: "error", text: data.error || "Failed to load report" });
      }
    } catch (err) {
      console.error("getCurrentStockReport error:", err);
      setMsg({
        type: "error",
        text: "Server connect agala (report). Backend run pannirukkiya?",
      });
    }
  }

  // -------- ADD PRODUCT --------
  async function addProduct(e) {
    e.preventDefault();

    // basic validation
    if (!pName || !pSku || !pCategory || !pPrice) {
      setMsg({ type: "error", text: "⚠️ All product fields required." });
      return;
    }

    try {
      const payload = {
        name: pName,
        sku: pSku,
        category: pCategory,
        unitPrice: Number(pPrice),
      };

      console.log("createProduct payload:", payload);

      const res = await createProduct(payload);
      console.log("createProduct response:", res);

      if (res.ok) {
        setMsg({ type: "success", text: "🎉 Product added!" });
        setPName("");
        setPSku("");
        setPCategory("");
        setPPrice("");
        await loadProducts();
        await loadReport();
      } else {
        setMsg({
          type: "error",
          text: res.error || "❌ Failed to create product.",
        });
      }
    } catch (err) {
      console.error("createProduct error:", err);
      setMsg({
        type: "error",
        text: "❌ Product create panna mudiyala. Backend / API_BASE check pannunga.",
      });
    }
  }

  // -------- STOCK IN --------
  async function addStock(e) {
    e.preventDefault();

    if (!productId) {
      setMsg({ type: "error", text: "⚠️ Select a product first." });
      return;
    }
    if (!qtyIn || Number(qtyIn) <= 0) {
      setMsg({ type: "error", text: "⚠️ Qty In must be > 0." });
      return;
    }

    try {
      const payload = {
        productId,
        quantity: Number(qtyIn),
      };
      console.log("stockIn payload:", payload);

      const res = await stockIn(payload);
      console.log("stockIn response:", res);

      if (res.ok) {
        setMsg({ type: "success", text: "🔼 Stock added!" });
        setQtyIn("");
        await loadProducts();
        await loadReport();
      } else {
        setMsg({
          type: "error",
          text: res.error || "❌ Failed to add stock.",
        });
      }
    } catch (err) {
      console.error("stockIn error:", err);
      setMsg({
        type: "error",
        text: "❌ Stock add panna mudiyala. Backend check pannunga.",
      });
    }
  }

  // -------- STOCK OUT --------
  async function removeStock(e) {
    e.preventDefault();

    if (!productId) {
      setMsg({ type: "error", text: "⚠️ Select a product first." });
      return;
    }
    if (!qtyOut || Number(qtyOut) <= 0) {
      setMsg({ type: "error", text: "⚠️ Qty Out must be > 0." });
      return;
    }

    try {
      const payload = {
        productId,
        quantity: Number(qtyOut),
      };
      console.log("stockOut payload:", payload);

      const res = await stockOut(payload);
      console.log("stockOut response:", res);

      if (res.ok) {
        setMsg({ type: "success", text: "🔽 Stock removed!" });
        setQtyOut("");
        await loadProducts();
        await loadReport();
      } else {
        setMsg({
          type: "error",
          text: res.error || "❌ Failed to remove stock.",
        });
      }
    } catch (err) {
      console.error("stockOut error:", err);
      setMsg({
        type: "error",
        text: "❌ Stock remove panna mudiyala. Backend check pannunga.",
      });
    }
  }

  return (
    <div className="container">
      <h1> 🛍️Stock Inventory </h1>
      <p style={{ color: "#fff", marginBottom: 20 }}>
        Add products, control stock, and view colorful analytics!
      </p>

      {msg && <div className={`message ${msg.type}`}>{msg.text}</div>}

      {/* Add Product */}
      <div className="card">
        <h2>➕ Add Product</h2>
        <form onSubmit={addProduct}>
          <div className="form-row">
            <input
              placeholder="Product Name"
              value={pName}
              onChange={(e) => setPName(e.target.value)}
            />
            <input
              placeholder="SKU"
              value={pSku}
              onChange={(e) => setPSku(e.target.value)}
            />
            <input
              placeholder="Category"
              value={pCategory}
              onChange={(e) => setPCategory(e.target.value)}
            />
            <input
              type="number"
              placeholder="Unit Price"
              value={pPrice}
              onChange={(e) => setPPrice(e.target.value)}
            />
          </div>
          <button className="btn btn-primary">✨ Create Product</button>
        </form>
      </div>

      {/* Stock */}
      <div className="card">
        <h2>📦 Stock Management</h2>
        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          style={{ marginBottom: 20, width: "100%" }}
        >
          <option value="">-- Select Product --</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} ({p.sku})
            </option>
          ))}
        </select>

        <div className="form-row">
          <form onSubmit={addStock}>
            <input
              type="number"
              placeholder="Qty In"
              value={qtyIn}
              onChange={(e) => setQtyIn(e.target.value)}
            />
            <button className="btn btn-success" disabled={!productId}>
              🔼 Add
            </button>
          </form>

          <form onSubmit={removeStock}>
            <input
              type="number"
              placeholder="Qty Out"
              value={qtyOut}
              onChange={(e) => setQtyOut(e.target.value)}
            />
            <button className="btn btn-danger" disabled={!productId}>
              🔽 Remove
            </button>
          </form>
        </div>
      </div>

      {/* Products */}
      <div className="card">
        <h2>📋 Products</h2>
        {products.length === 0 ? (
          <p>No products yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>{p.name}</td>
                    <td>{p.sku}</td>
                    <td>{p.category}</td>
                    <td>₹{p.unitPrice}</td>
                    <td>{p.currentStock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Report */}
      <div className="card">
        <h2>📊 Stock Summary</h2>
        {report ? (
          <p>
            <strong>Total Products:</strong> {report.totalProducts} |{" "}
            <strong>Qty:</strong> {report.totalQuantity} |{" "}
            <strong>Value:</strong> ₹{report.totalValue}
          </p>
        ) : (
          <p>No data.</p>
        )}
      </div>
    </div>
  );
}
