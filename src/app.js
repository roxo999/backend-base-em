const express = require('express');
const cors = require('cors');
const routes = require('./routes/index');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');

// Inicializa a instância do servidor Express
const app = express();

// Configuração de Middlewares Globais de Segurança e Parsing
app.use(cors());
app.use(express.json());

// Injeção da árvore de rotas concentrada
app.use('/', routes);

// Interceptadores globais de requisições malformadas e erros
app.use(notFoundHandler);
app.use(errorHandler);

// EXPORTAÇÃO COMPLETA: Garante que o server.js receba a instância com a função .listen()
module.exports = app;