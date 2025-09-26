import React, { useState } from "react";
import { api } from "../services/api";

export default function ContactTable({ contacts, onRemove }) {
  const [removingId, setRemovingId] = useState(null);
  async function handleDelete(id) {
    if (!confirm("Confirmar exclusão do contato?")) return;
    setRemovingId(id);
    try {
      await api.delete(`/contacts/${id}`);
      onRemove(id);
    } catch (err) {
      alert("Erro ao excluir: " + (err.message || ""));
    } finally {
      setRemovingId(null);
    }
  }

  if (!contacts.length) return <p>Não há contatos disponíveis.</p>;

  return (
    <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Nome</th>
          <th>E-mail</th>
          <th>Telefone</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {contacts.map(c => (
          <tr key={c.id}>
            <td>{c.name}</td>
            <td>{c.email}</td>
            <td>{c.phone}</td>
            <td>
              <button onClick={() => handleDelete(c.id)} disabled={removingId === c.id}>
                {removingId === c.id ? "Removendo..." : "Excluir"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
