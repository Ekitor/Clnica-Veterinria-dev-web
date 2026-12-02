const { Tutor, Animal } = require('../models');
const { tratarErro } = require('../utils/erros');

const CAMPOS = ['nome', 'cpf', 'telefone', 'email', 'endereco'];

exports.listar = async (req, res) => {
  try {
    const tutores = await Tutor.findAll({ order: [['nome', 'ASC']] });
    res.json(tutores);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const tutor = await Tutor.findByPk(req.params.id, {
      include: [{ model: Animal, as: 'animais' }]
    });
    if (!tutor) return res.status(404).json({ erro: 'Tutor não encontrado.' });
    res.json(tutor);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.criar = async (req, res) => {
  try {
    const tutor = await Tutor.create(req.body, { fields: CAMPOS });
    res.status(201).json(tutor);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.atualizar = async (req, res) => {
  try {
    const tutor = await Tutor.findByPk(req.params.id);
    if (!tutor) return res.status(404).json({ erro: 'Tutor não encontrado.' });
    await tutor.update(req.body, { fields: CAMPOS });
    res.json(tutor);
  } catch (err) {
    tratarErro(res, err);
  }
};

exports.excluir = async (req, res) => {
  try {
    const tutor = await Tutor.findByPk(req.params.id);
    if (!tutor) return res.status(404).json({ erro: 'Tutor não encontrado.' });
    await tutor.destroy();
    res.status(204).send();
  } catch (err) {
    tratarErro(res, err);
  }
};
