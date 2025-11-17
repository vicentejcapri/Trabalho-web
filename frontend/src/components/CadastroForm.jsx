import { useState } from "react";
import { criarFuncionario } from "../api";

export default function CadastroForm({ onCriado }) {
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [email, setEmail] = useState("");
  const [emailErro, setEmailErro] = useState("");

  function validarEmail(valor) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // valida email profissional
    if (!regex.test(valor)) {
      setEmailErro("Digite um email válido, ex: nome@empresa.com");
    } else {
      setEmailErro("");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (emailErro) {
      alert("Corrija o email antes de enviar.");
      return;
    }

    await criarFuncionario({ nome, cargo, email });
    onCriado();

    setNome("");
    setCargo("");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Cadastrar Funcionário</h2>

      <input
        placeholder="Nome"
        value={nome}
        onChange={e => setNome(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Cargo"
        value={cargo}
        onChange={e => setCargo(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={e => {
          setEmail(e.target.value);
          validarEmail(e.target.value);
        }}
        style={{
          ...styles.input,
          border: emailErro ? "1px solid red" : "1px solid #ccc"
        }}
      />

      {emailErro && (
        <small style={{ color: "red", marginTop: -8, marginBottom: 10 }}>
          {emailErro}
        </small>
      )}

      <button style={styles.btn} disabled={emailErro !== ""}>
        Cadastrar
      </button>
    </form>
  );
}

const styles = {
  form: {
    background: "#fff",
    padding: 20,
    color: "#000",
    borderRadius: 10,
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    marginBottom: 25
  },
  input: {
    width: "97%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    border: "1px solid #ccc"
  },
  btn: {
    width: "100%",
    padding: 10,
    border: "none",
    background: "#28a745",
    color: "#fff",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer",
    opacity: 1
  }
};
