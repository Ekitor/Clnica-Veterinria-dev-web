require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api', routes);
app.use('/api', function (req, res) {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

async function iniciar() {
  try {
    await sequelize.authenticate();
    console.log('Conectado ao banco de dados SQLite.');

    await sequelize.sync();
    console.log('Tabelas sincronizadas.');

    app.listen(PORT, function () {
      console.log('Servidor rodando em http://localhost:' + PORT);
    });
  } catch (err) {
    console.error('Falha ao iniciar a aplicação:', err.message);
    process.exit(1);
  }
}

iniciar();
