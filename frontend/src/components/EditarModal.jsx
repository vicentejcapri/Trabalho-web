import { useState, useEffect } from "react";
import { atualizarFuncionario } from "../api";

export default function EditarModal({ funcionario, onClose, onUpdated }) {
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [email, setEmail] = useState("");
  const [emailErro, setEmailErro] = useState("");

  function validarEmail(valor) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(valor)) {
      setEmailErro("Digite um email válido, ex: nome@empresa.com");
    } else {
      setEmailErro("");
    }
  }

  useEffect(() => {
    if (funcionario) {
      setNome(funcionario.nome);
      setCargo(funcionario.cargo);
      setEmail(funcionario.email);
      validarEmail(funcionario.email); // já valida ao abrir o modal
    }
  }, [funcionario]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (emailErro) {
      alert("Corrija o email antes de salvar.");
      return;
    }

    await atualizarFuncionario(funcionario.id, { nome, cargo, email });
    onUpdated();
    onClose();
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>Editar Funcionário</h2>

        <form style={styles.form} onSubmit={handleSubmit}>
          <label>Nome</label>
          <input
            style={styles.input}
            value={nome}
            onChange={e => setNome(e.target.value)}
          />

          <label>Cargo</label>
          <input
            style={styles.input}
            value={cargo}
            onChange={e => setCargo(e.target.value)}
          />

          <label>Email</label>
          <input
            style={{
              ...styles.input,
              border: emailErro ? "1px solid red" : "1px solid #ccc"
            }}
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              validarEmail(e.target.value);
            }}
          />

          {emailErro && (
            <small style={{ color: "red", marginTop: -5 }}>
              {emailErro}
            </small>
          )}

          <div style={styles.actions}>
            <button
              style={{
                ...styles.saveBtn,
                opacity: emailErro ? 0.5 : 1,
                cursor: emailErro ? "not-allowed" : "pointer"
              }}
              type="submit"
              disabled={emailErro !== ""}
            >
              Salvar
            </button>

            <button style={styles.cancelBtn} type="button" onClick={onClose}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0,
    width: "100%", height: "100%",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modal: {
    background: "#fff",
    padding: 20,
    color: "#000",
    width: 350,
    borderRadius: 10,
    boxShadow: "0 0 10px rgba(0,0,0,0.3)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12
  },
  input: {
    padding: 10,
    fontSize: 15,
    borderRadius: 6,
    border: "1px solid #ccc"
  },
  actions: {
    marginTop: 10,
    display: "flex",
    justifyContent: "space-between"
  },
  saveBtn: {
    padding: "8px 12px",
    background: "#1e90ff",
    border: "none",
    color: "#fff",
    borderRadius: 6,
    cursor: "pointer"
  },
  cancelBtn: {
    padding: "8px 12px",
    background: "#aaa",
    border: "none",
    color: "#fff",
    borderRadius: 6,
    cursor: "pointer"
  }
};
