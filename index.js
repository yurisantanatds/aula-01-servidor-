const express = require('express');
const app = express();

// Rota padrão
app.get('/', (req, res) => {
  res.send('Servidor Node.js rodando na porta 3000');
});

// Inicia o servidor
app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
