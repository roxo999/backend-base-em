const parseNumber = require('../utils/parseNumber');
class LeituraRequestDTO {
  constructor(data = {}) {
    this.station_id = data.station_id ? String(data.station_id).trim() : null;
    this.timestamp = data.timestamp ? new Date(data.timestamp) : null;
    this.temperature_c = parseNumber(data.temperature_c);
    this.humidity_pct = parseNumber(data.humidity_pct);
  }
  isValid() {
    if (!this.station_id) return false;
    if (!this.timestamp || isNaN(this.timestamp.getTime())) return false;
    if (this.temperature_c === null) return false;
    if (this.humidity_pct === null || this.humidity_pct < 0 || this.humidity_pct > 100) return false;
    return true;
  }
  getValidationError() {
    if (!this.station_id) return 'station_id é obrigatório e deve ser um texto válido.';
    if (!this.timestamp || isNaN(this.timestamp.getTime())) return 'timestamp é obrigatório e deve ser uma data válida.';
    if (this.temperature_c === null) return 'temperature_c é obrigatório e deve ser numérico.';
    if (this.humidity_pct === null) return 'humidity_pct é obrigatório e deve ser numérico.';
    if (this.humidity_pct < 0 || this.humidity_pct > 100) return 'humidity_pct deve estar estritamente entre 0 e 100.';
    return null;
  }
  toModel() {
    return { station_id: this.station_id, timestamp: this.timestamp, temperature_c: this.temperature_c, humidity_pct: this.humidity_pct };
  }
}
module.exports = LeituraRequestDTO;
