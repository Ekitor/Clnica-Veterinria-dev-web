
async function api(url, opcoes) {
  const config = Object.assign({ headers: { 'Content-Type': 'application/json' } }, opcoes);
  const resposta = await fetch(url, config);
  if (resposta.status === 204) return null;

  let dados = {};
  try {
    dados = await resposta.json();
  } catch (e) {
    dados = {};
  }
  if (!resposta.ok) throw new Error(dados.erro || 'Erro ao comunicar com o servidor.');
  return dados;
}

function esc(texto) {
  if (texto === null || texto === undefined) return '';
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function mostrarAlerta(mensagem, tipo) {
  const area = document.getElementById('alerta');
  area.innerHTML =
    '<div class="alert alert-' + (tipo || 'success') + ' alert-dismissible fade show" role="alert">' +
    esc(mensagem) +
    '<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>';
  setTimeout(function () { area.innerHTML = ''; }, 5000);
}
