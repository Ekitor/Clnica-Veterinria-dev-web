module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Usuario', {
    nome: { type: DataTypes.STRING(100), allowNull: false },
    email: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
      validate: { isEmail: { msg: 'E-mail inválido' } }
    },
    senha: { type: DataTypes.STRING(255), allowNull: false },
    perfil: {
      type: DataTypes.ENUM('administrador', 'funcionario'),
      allowNull: false,
      defaultValue: 'funcionario'
    }
  }, { tableName: 'usuarios' });
};
