class LeituraResponseDTO {
  constructor(model) {
    this.id = model.id;
    this.station_id = model.station_id;
    this.timestamp = model.timestamp;
    this.temperature_c = model.temperature_c;
    this.humidity_pct = model.humidity_pct;
  }
  static build(data) {
    if (!data) return null;
    if (Array.isArray(data)) return data.map(item => new LeituraResponseDTO(item));
    return new LeituraResponseDTO(data);
  }
}
module.exports = LeituraResponseDTO;
