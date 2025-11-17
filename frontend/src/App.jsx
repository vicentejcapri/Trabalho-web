import { useState } from "react";
import CadastroForm from "./components/CadastroForm";
import Lista from "./components/Lista";
import EditarModal from "./components/EditarModal";

export default function App() {
  const [reload, setReload] = useState(0);
  const [editando, setEditando] = useState(null);

  return (
    <div className="app-container" style={styles.container}>
      <h1>Cadastro de Funcionários</h1>

      <CadastroForm onCriado={() => setReload(r => r + 1)} />

      <Lista 
        atualizar={reload}
        onEditar={f => setEditando(f)}
      />

      {editando && (
        <EditarModal 
          funcionario={editando}
          onClose={() => setEditando(null)}
          onUpdated={() => setReload(r => r + 1)}
        />
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 700,
    margin: "0 auto",
    padding: 20,
    fontFamily: "'Poppins', sans-serif",
    }
};

