import { useEffect, useMemo, useState } from "react"; 
import { Link } from "react-router-dom";            

export default function Accounts() {
  const storageKey = "accounts";
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id: null, nome: "", moeda: "BRL", saldo: 0 });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (saved.length === 0) {
      const seed = [
        { id: 1, nome: "Conta Corrente", moeda: "BRL", saldo: 1200.5 },
        { id: 2, nome: "Poupança", moeda: "BRL", saldo: 9000 },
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

    const saldoNumber = parseFloat(form.saldo || 0);

    if (isEditing) {
      const next = items.map((i) =>
        i.id === form.id ? { ...form, saldo: saldoNumber } : i
      );
      save(next);
    } else {
      const nextId = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1;
      const next = [...items, { ...form, id: nextId, saldo: saldoNumber }];
      save(next);
    }

    setForm({ id: null, nome: "", moeda: "BRL", saldo: 0 });
  };

  const edit = (it) => setForm(it);
  const del = (id) => save(items.filter((i) => i.id !== id));

  return (
    <section className="container" style={{ padding: 24 }}>
      <Link to="/dashboard" className="back-button" role="button">
        ← Voltar ao Dashboard
      </Link>

      <h2 className="section-title" style={{ textAlign: "left" }}>Contas</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: 12, maxWidth: 460, marginBottom: 24 }}
      >
        <input
          placeholder="Nome da conta"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
        />

        <select
          value={form.moeda}
          onChange={(e) => setForm({ ...form, moeda: e.target.value })}
        >
          <option value="BRL">BRL</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>

        <input
          type="number"
          step="0.01"
          placeholder="Saldo"
          value={form.saldo}
          onChange={(e) => setForm({ ...form, saldo: e.target.value })}
        />

        <button className="cta-button" type="submit">
          {isEditing ? "Salvar alterações" : "Adicionar conta"}
        </button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">ID</th>
            <th align="left">Nome</th>
            <th>Moeda</th>
            <th align="right">Saldo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id} style={{ borderTop: "1px solid #eee", height: 48 }}>
              <td>{i.id}</td>
              <td>{i.nome}</td>
              <td style={{ textAlign: "center" }}>{i.moeda}</td>
              <td style={{ textAlign: "right" }}>
                {Number(i.saldo).toFixed(2)}
              </td>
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
