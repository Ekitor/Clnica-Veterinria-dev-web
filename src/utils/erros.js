function tratarErro(res, err) {
  if (
    err.name === 'SequelizeValidationError' ||
    err.name === 'SequelizeUniqueConstraintError'
  ) {
    return res.status(400).json({ erro: err.errors.map(function (e) { return e.message; }).join('; ') });
  }
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(409).json({
      erro: 'Operação não permitida: existem registros vinculados a este item.'
    });
  }
  console.error(err);
  return res.status(500).json({ erro: 'Erro interno do servidor.' });
}

module.exports = { tratarErro };
