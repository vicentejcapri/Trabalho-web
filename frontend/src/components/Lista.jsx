import { useEffect, useState } from "react";
import { listarFuncionarios, deletarFuncionario } from "../api";

export default function Lista({ atualizar, onEditar }) {
  const [items, setItems] = useState([]);

  async function load() {
    const data = await listarFuncionarios();
    setItems(data);
  }

  async function handleDelete(id) {
    if (confirm("Deseja realmente excluir?")) {
      await deletarFuncionario(id);
      load();
    }
  }

  useEffect(() => {
    load();
  }, [atualizar]);

  return (
    <div>
      <h2 style={{ marginBottom: 10 }}>Funcionários</h2>
      <div style={styles.listContainer}>
        {items.map(f => (
          <div key={f.id} style={styles.card}>
            <div>
              <strong>{f.nome}</strong>
              <p>{f.cargo}</p>
              <p style={{ color:"#555" }}>{f.email}</p>
            </div>

            <div style={styles.btns}>
              <button style={styles.editBtn} onClick={() => onEditar(f)}>Editar</button>
              <button style={styles.deleteBtn} onClick={() => handleDelete(f.id)}>Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 12
  },
  card: {
    background: "#fafafa",
    color: "#000",
    padding: 15,
    borderRadius: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  btns: {
    display: "flex",
    gap: 10
  },
  editBtn: {
    background: "#1e90ff",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer"
  },
  deleteBtn: {
    background: "#ff4d4d",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer"
  }
};
