const { Animal, Tutor } = require('../models');
const { tratarErro } = require('../utils/erros');

const CAMPOS = ['nome', 'especie', 'raca', 'sexo', 'dataNascimento', 'peso', 'tutorId'];

function limparBody(body) {
  const dados = Object.assign({}, body);
  ['raca', 'dataNascimento', 'peso'].forEach(function (c) {
    if (dados[c] === '' || dados[c] === undefined) dados[c] = null;
  });
  return dados;
}

const incluirTutor = [{ model: Tutor, as: 'tutor', attributes: ['id', 'nome'] }];

exports.listar = async (req, res) => {
  try {
    const animais = await Animal.findAll({ include: incluirTutor, order: [['nome', 'ASC']] });
    res.json(animais);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const animal = await Animal.findByPk(req.params.id, { include: incluirTutor });
    if (!animal) return res.status(404).json({ erro: 'Animal não encontrado.' });
    res.json(animal);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.criar = async (req, res) => {
  try {
    const dados = limparBody(req.body);
    const tutor = await Tutor.findByPk(dados.tutorId);
    if (!tutor) return res.status(400).json({ erro: 'Selecione um tutor válido.' });
    const animal = await Animal.create(dados, { fields: CAMPOS });
    res.status(201).json(animal);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.atualizar = async (req, res) => {
  try {
    const animal = await Animal.findByPk(req.params.id);
    if (!animal) return res.status(404).json({ erro: 'Animal não encontrado.' });
    const dados = limparBody(req.body);
    const tutor = await Tutor.findByPk(dados.tutorId);
    if (!tutor) return res.status(400).json({ erro: 'Selecione um tutor válido.' });
    await animal.update(dados, { fields: CAMPOS });
    res.json(animal);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.excluir = async (req, res) => {
  try {
    const animal = await Animal.findByPk(req.params.id);
    if (!animal) return res.status(404).json({ erro: 'Animal não encontrado.' });
    await animal.destroy();
    res.status(204).send();
  } catch (err) {
    tratarErro(res, err);
  }
};
