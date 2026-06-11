const LeituraService = require('../services/LeituraService');
class LeituraController {
  async getAll(req, res, next) {
    try {
      const resultado = await LeituraService.listarLeituras(req.query);
      return res.status(200).json(resultado);
    } catch (error) { next(error); }
  }
  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const leitura = await LeituraService.obterPorId(id);
      return res.status(200).json({ success: true, data: leitura });
    } catch (error) { next(error); }
  }
  async create(req, res, next) {
    try {
      const novaLeitura = await LeituraService.criarLeitura(req.body);
      return res.status(201).json({ success: true, message: 'Leitura criada com sucesso.', data: novaLeitura });
    } catch (error) { next(error); }
  }
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const leituraAtualizada = await LeituraService.atualizarLeitura(id, req.body);
      return res.status(200).json({ success: true, message: 'Leitura updated com sucesso.', data: leituraAtualizada });
    } catch (error) { next(error); }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await LeituraService.deletarLeitura(id);
      return res.status(200).json({ success: true, message: `Leitura com ID ${id} excluída com sucesso.` });
    } catch (error) { next(error); }
  }
  async deleteAll(req, res, next) {
    try {
      await LeituraService.limparTodasLeituras();
      return res.status(200).json({ success: true, message: 'Todos os registros de leituras foram limpos com sucesso.' });
    } catch (error) { next(error); }
  }
}
module.exports = new LeituraController();
