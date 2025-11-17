const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3333';

export async function listarFuncionarios() {
  const res = await fetch(`${API_BASE}/funcionarios`);
  return res.json();
}

export async function criarFuncionario(data) {
  const res = await fetch(`${API_BASE}/funcionarios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function atualizarFuncionario(id, data) {
  const res = await fetch(`${API_BASE}/funcionarios/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deletarFuncionario(id) {
  await fetch(`${API_BASE}/funcionarios/${id}`, {
    method: 'DELETE'
  });
}
