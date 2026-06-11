const express = require('express');
const router = express.Router();
const leituraRoutes = require('./leituraRoutes');
require('dotenv').config();
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Base EM está ativa e operando.',
    descricao: 'Monitoramento de Leituras de Estações Ambientais',
    banco_dados: process.env.DB_NAME || 'db_em',
    rotas_principais: { raiz_api: '/api', saude: '/api/health', recurso_leituras: '/api/leituras' }
  });
});
router.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    rotas_disponiveis: [
      { metodo: 'GET', rota: '/', descricao: 'Metadados da API' },
      { metodo: 'GET', rota: '/api/health', descricao: 'Status de saúde do sistema' },
      { metodo: 'GET', rota: '/api/leituras', descricao: 'Listagem paginada' }
    ]
  });
});
router.get('/api/health', (req, res) => { res.status(200).json({ status: 'ok', timestamp: new Date() }); });
router.use('/api/leituras', leituraRoutes);
module.exports = router;
