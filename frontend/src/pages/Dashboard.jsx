import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

export default function Dashboard() {
  const [data, setData] = useState({ income: 0, expense: 0, balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    amount: "",
    type: "expense",
    category: "",
    note: "",
  });
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const loadSummary = async () => {
    setLoading(true);
    try {
      const res = await api.get("/dashboard/summary");
      setData(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load summary");
    } finally {
      setLoading(false);
    }
  };

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const res = await api.get("/transactions");
      setTransactions(Array.isArray(res.data.data) ? res.data.data : res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
    loadTransactions();
  }, []);

  const clearForm = () =>
    setForm({ amount: "", type: "expense", category: "", note: "" });

  const saveTransaction = async () => {
    if (!form.amount || !form.category) {
      setError("Amount and category are required");
      return;
    }

    try {
      setLoading(true);
      if (editingId) {
        await api.put(`/transactions/${editingId}`, {
          amount: Number(form.amount),
          type: form.type,
          category: form.category,
          note: form.note,
          date: new Date(),
        });
        setEditingId(null);
      } else {
        await api.post("/transactions", {
          amount: Number(form.amount),
          type: form.type,
          category: form.category,
          note: form.note,
          date: new Date(),
        });
      }
      clearForm();
      await loadSummary();
      await loadTransactions();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save transaction");
    } finally {
      setLoading(false);
    }
  };

  const editTransaction = (tx) => {
    setEditingId(tx._id);
    setForm({
      amount: tx.amount,
      type: tx.type,
      category: tx.category,
      note: tx.note,
    });
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      await loadSummary();
      await loadTransactions();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete transaction");
    }
  };

  return (
    <div className="container" style={{ paddingTop: 22 }}>
      {loading && <Loader />}

      <div className="card" style={{ textAlign: "center" }}>
        <h1>Finance Dashboard</h1>
        <p>Track income & expenses with ease.</p>
        <button className="button" onClick={logout} style={{ marginTop: 8 }}>
          Logout
        </button>
      </div>

      {error && (
        <div className="card" style={{ color: "white", background: "#dc3545" }}>
          {error}
        </div>
      )}

      <div
        className="card"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 10,
        }}
      >
        <div>
          <h3>Income</h3>
          <p style={{ color: "green", fontSize: 22 }}>{data.income}</p>
        </div>
        <div>
          <h3>Expense</h3>
          <p style={{ color: "red", fontSize: 22 }}>{data.expense}</p>
        </div>
        <div>
          <h3>Balance</h3>
          <p style={{ fontSize: 22 }}>{data.balance}</p>
        </div>
      </div>

      <div className="card">
        <h3>{editingId ? "Edit Transaction" : "Create Transaction"}</h3>
        <div style={{ display: "grid", gap: 10 }}>
          <input
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            type="number"
            placeholder="Amount"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <input
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            placeholder="Category"
          />
          <input
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="Note"
          />
          <div style={{ display: "flex", gap: 8 }}>
            <button className="button" onClick={saveTransaction}>
              {editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button
                className="button"
                style={{ background: "#6c757d" }}
                onClick={() => {
                  clearForm();
                  setEditingId(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Transactions</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f1f5f9" }}>
              <th>Amount</th>
              <th>Type</th>
              <th>Category</th>
              <th>Note</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx._id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td>{tx.amount}</td>
                <td>{tx.type}</td>
                <td>{tx.category}</td>
                <td>{tx.note}</td>
                <td>{new Date(tx.date).toLocaleString()}</td>
                <td>
                  <button
                    className="button"
                    style={{ marginRight: 6, background: "#17a2b8" }}
                    onClick={() => editTransaction(tx)}
                  >
                    Edit
                  </button>
                  <button
                    className="button"
                    style={{ background: "#dc3545" }}
                    onClick={() => deleteTransaction(tx._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: 12 }}>
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
