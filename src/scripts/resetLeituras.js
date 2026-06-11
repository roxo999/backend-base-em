const ensureDatabase = require('../config/ensureDatabase');
const sequelize = require('../config/database');
const LeituraService = require('../services/LeituraService');
async function resetLeituras() {
  try {
    await ensureDatabase();
    await sequelize.authenticate();
    await sequelize.sync({ force: false });
    await LeituraService.limparTodasLeituras();
    console.log('[Reset] Sucesso.');
  } catch (e) { console.error(e); }
  finally { await sequelize.close(); }
}
resetLeituras();
