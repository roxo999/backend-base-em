const Leitura = require('../models/Leitura');
const { Op } = require('sequelize');
class LeituraRepository {
  async findAll({ offset, limit, station_id, data_inicio, data_fim }) {
    const where = {};
    if (station_id) where.station_id = station_id;
    if (data_inicio || data_fim) {
      where.timestamp = {};
      if (data_inicio) where.timestamp[Op.gte] = new Date(data_inicio);
      if (data_fim) where.timestamp[Op.lte] = new Date(data_fim);
    }
    return await Leitura.findAndCountAll({ where, limit, offset, order: [['timestamp', 'DESC']] });
  }
  async findById(id) { return await Leitura.findByPk(id); }
  async create(data) { return await Leitura.create(data); }
  async bulkCreate(arrayData) { return await Leitura.bulkCreate(arrayData); }
  async update(id, data) {
    const leitura = await Leitura.findByPk(id);
    if (!leitura) return null;
    return await leitura.update(data);
  }
  async delete(id) {
    const leitura = await Leitura.findByPk(id);
    if (!leitura) return false;
    await leitura.destroy();
    return true;
  }
  async deleteAll() {
    await Leitura.destroy({ where: {}, truncate: true, restartIdentity: true });
    return true;
  }
}
module.exports = new LeituraRepository();
