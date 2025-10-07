// src/pages/AddBank.jsx
import React, { useEffect, useState } from "react";
import { getBankAccounts, addBankAccount, updateBankAccount } from "../api/userApi";

export default function AddBank() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [amount, setAmount] = useState("");
  const [gateway, setGateway] = useState("");
  const [gateway_order_id, setGatewayOrderId] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await getBankAccounts();
      console.log("Fetched records:", data);
      setAccounts(Array.isArray(data.data) ? data.data : data?.data?.records || []);
      //  setAccounts(data?.data?.records || []);
    } catch (err) {
      setError(err.message || "Failed to load records");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!amount || !gateway || !gateway_order_id) return setError("All fields required");

    const payload = { amount, gateway, gateway_order_id };

    try {
      if (editingId) {
        const res = await updateBankAccount(editingId, payload);
        setAccounts((s) => s.map((a) => (a.id === editingId || a._id === editingId ? res : a)));
        setEditingId(null);
      } else {
        const res = await addBankAccount(payload);
        setAccounts((s) => [...s, res]);
      }
      setAmount("");
      setGateway("");
      setGatewayOrderId("");
    } catch (err) {
      setError(err.message || "Failed to save account");
    }
  }

  function startEdit(a) {
    setEditingId(a.id || a._id);
    setAmount(a.amount || "");
    setGateway(a.gateway || "");
    setGatewayOrderId(a.gateway_order_id || "");
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Add / Edit Bank Account</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
        <input placeholder="amount" value={amount} onChange={(e) => setAmount(e.target.value)} style={{ marginRight: 8 }} />
        <input placeholder="gateway" value={gateway} onChange={(e) => setGateway(e.target.value)} style={{ marginRight: 8 }} />
        <input placeholder="gateway_order_id" value={gateway_order_id} onChange={(e) => setGatewayOrderId(e.target.value)} style={{ marginRight: 8 }} />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setAmount(""); setGateway(""); setGatewayOrderId(""); }} style={{ marginLeft: 8 }}>
            Cancel
          </button>
        )}
      </form>

      <div style={{ marginBottom: 12 }}>
        <button onClick={load} disabled={loading}>Refresh</button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID </th>
            <th>user Id</th>
            <th>Account</th>
            <th>Gateway Order ID</th>
             <th>Gateway Payment ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {accounts.length === 0 ? (
            <tr>
              <td colSpan="5">No accounts found</td>
            </tr>
          ) : (
            accounts.map((a) => (
              <tr key={a.id || a.id}>
                <td>{a.id || a.id}</td>
                <td>{a.user_id}</td>
                <td>{a.amount}</td>
                <td>{a.gateway_order_id}</td>
                <td>{a.gateway_payment_id}</td>
                <td>
                  <button onClick={() => startEdit(a)} style={{ marginRight: 8 }}>Edit</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
