import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Categories() {
  const storageKey = "categories";
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id: null, nome: "", tipo: "DEBIT" });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (saved.length === 0) {
      const seed = [
        { id: 1, nome: "Insumos", tipo: "DEBIT" },
        { id: 2, nome: "Salário", tipo: "CREDIT" },
      ];
      localStorage.setItem(storageKey, JSON.stringify(seed));
      setItems(seed);
    } else {
      setItems(saved);
    }
  }, []);

  const save = (next) => {
    setItems(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const isEditing = useMemo(() => form.id != null, [form.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome) return;

    if (isEditing) {
      const next = items.map((i) => (i.id === form.id ? { ...form } : i));
      save(next);
    } else {
      const nextId = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1;
      const next = [...items, { ...form, id: nextId }];
      save(next);
    }
    setForm({ id: null, nome: "", tipo: "DEBIT" });
  };

  const edit = (it) => setForm(it);
  const del = (id) => save(items.filter((i) => i.id !== id));

  return (
    <section className="container" style={{ padding: 24 }}>
      <Link to="/dashboard" className="back-button" role="button">
        ← Voltar ao Dashboard
      </Link>

      <h2 className="section-title" style={{ textAlign: "left" }}>Categorias</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: 12, maxWidth: 460, marginBottom: 24 }}
      >
        <input
          placeholder="Nome da categoria"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
        />
        <select
          value={form.tipo}
          onChange={(e) => setForm({ ...form, tipo: e.target.value })}
        >
          <option value="DEBIT">DEBIT (Despesa)</option>
          <option value="CREDIT">CREDIT (Receita)</option>
        </select>
        <button className="cta-button" type="submit">
          {isEditing ? "Salvar alterações" : "Adicionar categoria"}
        </button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">ID</th>
            <th align="left">Nome</th>
            <th align="center">Tipo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id} style={{ borderTop: "1px solid #eee", height: 48 }}>
              <td>{i.id}</td>
              <td>{i.nome}</td>
              <td style={{ textAlign: "center" }}>{i.tipo}</td>
              <td>
                <button
                  type="button"
                  className="cta-button"
                  style={{ padding: "6px 12px", marginRight: 8 }}
                  onClick={() => edit(i)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="cta-button"
                  style={{ padding: "6px 12px", background: "#ef4444" }}
                  onClick={() => del(i.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
