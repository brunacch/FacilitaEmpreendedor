import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Transactions() {
  const storageKey = "transactions";
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    id: null,
    tipo: "DEBIT",
    valor: "",
    descricao: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (saved.length === 0) {
      const seed = [
        { id: 2, tipo: "CREDIT", valor: 3500, descricao: "Pagamento" },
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
    if (!form.descricao || form.valor === "") return;
    const valorNumber = parseFloat(form.valor);

    if (isEditing) {
      const next = items.map((i) =>
        i.id === form.id ? { ...form, valor: valorNumber } : i
      );
      save(next);
    } else {
      const nextId = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1;
      const next = [...items, { ...form, id: nextId, valor: valorNumber }];
      save(next);
    }
    setForm({ id: null, tipo: "DEBIT", valor: "", descricao: "" });
  };

  const edit = (it) => setForm({ ...it, valor: String(it.valor) });
  const del = (id) => save(items.filter((i) => i.id !== id));

  return (
    <section className="container" style={{ padding: 24 }}>
      <Link to="/dashboard" className="back-button" role="button">
        ← Voltar ao Dashboard
      </Link>

      <h2 className="section-title" style={{ textAlign: "left" }}>Transações</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: 12, maxWidth: 460, marginBottom: 24 }}
      >
        <select
          value={form.tipo}
          onChange={(e) => setForm({ ...form, tipo: e.target.value })}
        >
          <option value="DEBIT">DEBIT (Despesa)</option>
          <option value="CREDIT">CREDIT (Receita)</option>
        </select>

        <input
          type="number"
          step="0.01"
          placeholder="Valor"
          value={form.valor}
          onChange={(e) => setForm({ ...form, valor: e.target.value })}
        />

        <input
          placeholder="Descrição"
          value={form.descricao}
          onChange={(e) => setForm({ ...form, descricao: e.target.value })}
        />

        <button className="cta-button" type="submit">
          {isEditing ? "Salvar alterações" : "Adicionar transação"}
        </button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">ID</th>
            <th align="center">Tipo</th>
            <th align="right">Valor (R$)</th>
            <th align="left">Descrição</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id} style={{ borderTop: "1px solid #eee", height: 48 }}>
              <td>{i.id}</td>
              <td style={{ textAlign: "center" }}>{i.tipo}</td>
              <td style={{ textAlign: "right" }}>{Number(i.valor).toFixed(2)}</td>
              <td>{i.descricao}</td>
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
