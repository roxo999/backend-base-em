const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');
const LeituraResponseDTO = require('../dtos/LeituraResponseDTO');
const ApiError = require('../utils/ApiError');
class LeituraService {
  async listarLeituras(query) {
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 20;
    const offset = (page - 1) * limit;
    const { count, rows } = await LeituraRepository.findAll({ offset, limit, station_id: query.station_id, data_inicio: query.data_inicio, data_fim: query.data_fim });
    const totalPages = Math.ceil(count / limit);
    return { data: LeituraResponseDTO.build(rows), meta: { total: count, page, limit, totalPages } };
  }
  async obterPorId(id) {
    const leitura = await LeituraRepository.findById(id);
    if (!leitura) throw ApiError.anyNotFound(`Leitura com ID ${id} não foi encontrada.`);
    return LeituraResponseDTO.build(leitura);
  }
  async criarLeitura(dadosCorpo) {
    const dto = new LeituraRequestDTO(dadosCorpo);
    if (!dto.isValid()) throw ApiError.badRequest(dto.getValidationError());
    const novaLeitura = await LeituraRepository.create(dto.toModel());
    return LeituraResponseDTO.build(novaLeitura);
  }
  async criarEmLote(arrayDados) {
    const modelosValidos = [];
    for (const item of arrayDados) {
      const dto = new LeituraRequestDTO(item);
      if (dto.isValid()) modelosValidos.push(dto.toModel());
    }
    if (modelosValidos.length === 0) throw ApiError.badRequest('Nenhum registro válido enviado para inserção em lote.');
    const inseridos = await LeituraRepository.bulkCreate(modelosValidos);
    return LeituraResponseDTO.build(inseridos);
  }
  async atualizarLeitura(id, dadosCorpo) {
    const dto = new LeituraRequestDTO(dadosCorpo);
    if (!dto.isValid()) throw ApiError.badRequest(dto.getValidationError());
    const atualizado = await LeituraRepository.update(id, dto.toModel());
    if (!atualizado) throw ApiError.anyNotFound(`Impossível atualizar. Leitura com ID ${id} não existe.`);
    return LeituraResponseDTO.build(atualizado);
  }
  async deletarLeitura(id) {
    const deletado = await LeituraRepository.delete(id);
    if (!deletado) throw ApiError.anyNotFound(`Impossível deletar. Leitura com ID ${id} não existe.`);
    return true;
  }
  async limparTodasLeituras() {
    await LeituraRepository.deleteAll();
    return true;
  }
}
module.exports = new LeituraService();
