import React, { useState } from "react";
import { api } from "../services/api";

export default function ContactForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = { name, email, phone };
      const res = await api.post("/contacts", payload);
      onAdd(res.data);
      setName(""); setEmail(""); setPhone("");
    } catch (err) {
      setError(err.message || "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
      <h3>Adicionar contato</h3>
      <div>
        <input required placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div>
        <input required placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <div>
        <input required placeholder="Telefone" value={phone} onChange={e => setPhone(e.target.value)} />
      </div>
      <div style={{ marginTop: 8 }}>
        <button type="submit" disabled={saving}>{saving ? "Salvando..." : "Adicionar"}</button>
      </div>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
