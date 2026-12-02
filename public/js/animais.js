const modalEl = document.getElementById('modalAnimal');
const modal = new bootstrap.Modal(modalEl);
const form = document.getElementById('formAnimal');
const erroModal = document.getElementById('erroModal');

async function carregarTutores() {
  try {
    const tutores = await api('/api/tutores');
    const select = document.getElementById('tutorId');
    select.innerHTML = '<option value="">Selecione</option>' + tutores.map(function (t) {
      return '<option value="' + t.id + '">' + esc(t.nome) + '</option>';
    }).join('');
  } catch (err) {
    mostrarAlerta(err.message, 'danger');
  }
}

async function carregar() {
  try {
    const animais = await api('/api/animais');
    const tabela = document.getElementById('tabela');

    if (animais.length === 0) {
      tabela.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">Nenhum animal cadastrado.</td></tr>';
      return;
    }

    tabela.innerHTML = animais.map(function (a) {
      return '<tr>' +
        '<td>' + esc(a.nome) + '</td>' +
        '<td>' + esc(a.especie) + '</td>' +
        '<td>' + esc(a.raca) + '</td>' +
        '<td>' + (a.sexo === 'macho' ? 'Macho' : 'Fêmea') + '</td>' +
        '<td>' + esc(a.peso) + '</td>' +
        '<td>' + esc(a.tutor ? a.tutor.nome : '') + '</td>' +
        '<td class="text-end">' +
          '<button class="btn btn-sm btn-outline-primary me-1" onclick="abrirModalEditar(' + a.id + ')">Editar</button>' +
          '<button class="btn btn-sm btn-outline-danger" onclick="excluir(' + a.id + ')">Excluir</button>' +
        '</td></tr>';
    }).join('');
  } catch (err) {
    mostrarAlerta(err.message, 'danger');
  }
}

function abrirModalNovo() {
  form.reset();
  document.getElementById('animalId').value = '';
  document.getElementById('tituloModal').textContent = 'Novo animal';
  erroModal.textContent = '';
  modal.show();
}

async function abrirModalEditar(id) {
  try {
    const a = await api('/api/animais/' + id);
    document.getElementById('animalId').value = a.id;
    document.getElementById('nome').value = a.nome || '';
    document.getElementById('especie').value = a.especie || '';
    document.getElementById('raca').value = a.raca || '';
    document.getElementById('sexo').value = a.sexo || '';
    document.getElementById('dataNascimento').value = a.dataNascimento || '';
    document.getElementById('peso').value = a.peso || '';
    document.getElementById('tutorId').value = a.tutorId;
    document.getElementById('tituloModal').textContent = 'Editar animal';
    erroModal.textContent = '';
    modal.show();
  } catch (err) {
    mostrarAlerta(err.message, 'danger');
  }
}

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  const id = document.getElementById('animalId').value;
  const dados = {
    nome: document.getElementById('nome').value.trim(),
    especie: document.getElementById('especie').value.trim(),
    raca: document.getElementById('raca').value.trim(),
    sexo: document.getElementById('sexo').value,
    dataNascimento: document.getElementById('dataNascimento').value,
    peso: document.getElementById('peso').value,
    tutorId: document.getElementById('tutorId').value
  };

  try {
    await api(id ? '/api/animais/' + id : '/api/animais', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(dados)
    });
    modal.hide();
    mostrarAlerta(id ? 'Animal atualizado com sucesso!' : 'Animal cadastrado com sucesso!');
    carregar();
  } catch (err) {
    erroModal.textContent = err.message;
  }
});

async function excluir(id) {
  if (!confirm('Deseja realmente excluir este animal?')) return;
  try {
    await api('/api/animais/' + id, { method: 'DELETE' });
    mostrarAlerta('Animal excluído com sucesso!');
    carregar();
  } catch (err) {
    mostrarAlerta(err.message, 'danger');
  }
}

carregarTutores();
carregar();
