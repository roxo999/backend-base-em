const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Leitura = sequelize.define('Leitura', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
  station_id: { type: DataTypes.STRING(255), allowNull: false, field: 'station_id' },
  timestamp: { type: DataTypes.DATE, allowNull: false, field: 'timestamp' },
  temperature_c: { type: DataTypes.DOUBLE, allowNull: false, field: 'temperature_c' },
  humidity_pct: { type: DataTypes.DOUBLE, allowNull: false, field: 'humidity_pct' }
}, { tableName: 'leituras', schema: 'public' });
module.exports = Leitura;
