const app = require('./app');
const ensureDatabase = require('./config/ensureDatabase');
const sequelize = require('./config/database');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

async function executa_server() {
  try {
    console.log('Iniciando rotina de checagem do ecossistema...');
    
    // 1. Garante a existência física do banco de dados db_em no PostgreSQL
    await ensureDatabase();
    
    // 2. Autentica e Sincroniza o Sequelize ORM com as tabelas do banco
    await sequelize.authenticate();
    console.log('[Sequelize ORM] Conexão estabelecida com sucesso.');
    
    await sequelize.sync({ force: false });
    console.log('[Sequelize ORM] Modelos mapeados e sincronizados.');
    
    // 3. Inicializa o escutador de requisições HTTP do Express
    app.listen(PORT, () => {
      console.log(`==================================================`);
      console.log(` API Operante com sucesso na porta: ${PORT}`);
      console.log(` URL Local: http://localhost:${PORT}`);
      console.log(`==================================================`);
    });
  } catch (error) {
    console.error('Falha crítica na inicialização do ecossistema:', error);
    process.exit(1);
  }
}

executa_server();