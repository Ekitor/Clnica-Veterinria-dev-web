const modalEl = document.getElementById('modalTutor');
const modal = new bootstrap.Modal(modalEl);
const form = document.getElementById('formTutor');
const erroModal = document.getElementById('erroModal');

async function carregar() {
  try {
    const tutores = await api('/api/tutores');
    const tabela = document.getElementById('tabela');

    if (tutores.length === 0) {
      tabela.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Nenhum tutor cadastrado.</td></tr>';
      return;
    }

    tabela.innerHTML = tutores.map(function (t) {
      return '<tr>' +
        '<td>' + esc(t.nome) + '</td>' +
        '<td>' + esc(t.cpf) + '</td>' +
        '<td>' + esc(t.telefone) + '</td>' +
        '<td>' + esc(t.email) + '</td>' +
        '<td class="text-end">' +
          '<button class="btn btn-sm btn-outline-primary me-1" onclick="abrirModalEditar(' + t.id + ')">Editar</button>' +
          '<button class="btn btn-sm btn-outline-danger" onclick="excluir(' + t.id + ')">Excluir</button>' +
        '</td></tr>';
    }).join('');
  } catch (err) {
    mostrarAlerta(err.message, 'danger');
  }
}

function abrirModalNovo() {
  form.reset();
  document.getElementById('tutorId').value = '';
  document.getElementById('tituloModal').textContent = 'Novo tutor';
  erroModal.textContent = '';
  modal.show();
}

async function abrirModalEditar(id) {
  try {
    const t = await api('/api/tutores/' + id);
    document.getElementById('tutorId').value = t.id;
    document.getElementById('nome').value = t.nome || '';
    document.getElementById('cpf').value = t.cpf || '';
    document.getElementById('telefone').value = t.telefone || '';
    document.getElementById('email').value = t.email || '';
    document.getElementById('endereco').value = t.endereco || '';
    document.getElementById('tituloModal').textContent = 'Editar tutor';
    erroModal.textContent = '';
    modal.show();
  } catch (err) {
    mostrarAlerta(err.message, 'danger');
  }
}

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  const id = document.getElementById('tutorId').value;
  const dados = {
    nome: document.getElementById('nome').value.trim(),
    cpf: document.getElementById('cpf').value.trim(),
    telefone: document.getElementById('telefone').value.trim(),
    email: document.getElementById('email').value.trim() || null,
    endereco: document.getElementById('endereco').value.trim() || null
  };

  try {
    await api(id ? '/api/tutores/' + id : '/api/tutores', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(dados)
    });
    modal.hide();
    mostrarAlerta(id ? 'Tutor atualizado com sucesso!' : 'Tutor cadastrado com sucesso!');
    carregar();
  } catch (err) {
    erroModal.textContent = err.message;
  }
});

async function excluir(id) {
  if (!confirm('Deseja realmente excluir este tutor?')) return;
  try {
    await api('/api/tutores/' + id, { method: 'DELETE' });
    mostrarAlerta('Tutor excluído com sucesso!');
    carregar();
  } catch (err) {
    mostrarAlerta(err.message, 'danger');
  }
}

carregar();
