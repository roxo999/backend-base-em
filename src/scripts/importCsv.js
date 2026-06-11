const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const ensureDatabase = require('../config/ensureDatabase');
const sequelize = require('../config/database');
const LeituraService = require('../services/LeituraService');
async function importCsv() {
  const args = process.argv.slice(2);
  const clearTable = args.includes('--clear');
  const csvPath = path.resolve(__dirname, '../../data/em.csv');
  try {
    await ensureDatabase();
    await sequelize.authenticate();
    await sequelize.sync({ force: false });
    if (clearTable) await LeituraService.limparTodasLeituras();
    const registros = [];
    fs.createReadStream(csvPath).pipe(csv()).on('data', (row) => { registros.push(row); })
      .on('end', async () => {
        await LeituraService.criarEmLote(registros);
        console.log('[Import Script] Concluído.');
        await sequelize.close();
      });
  } catch (e) { console.error(e); }
}
importCsv();
