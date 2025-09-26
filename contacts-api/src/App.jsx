import React from "react";
import useFetch from "./hooks/useFetch";
import ContactForm from "./components/ContactForm";
import ContactTable from "./components/ContactTable";

export default function App() {
  const { data: contacts, setData, loading, error } = useFetch("contacts");

  function handleAdd(newItem) {
    setData(prev => [newItem, ...prev]);
  }

  function handleRemove(id) {
    setData(prev => prev.filter(i => i.id !== id));
  }

  return (
    <div style={{ maxWidth: 800, margin: "20px auto", padding: 20 }}>
      <h1>Contacts — Collection</h1>
      <ContactForm onAdd={handleAdd} />
      {loading && <p>Carregando contatos...</p>}
      {error && <p style={{ color: "red" }}>Erro: {error}</p>}
      {!loading && <ContactTable contacts={contacts} onRemove={handleRemove} />}
    </div>
  );
}
