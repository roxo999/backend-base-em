function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Ocorreu um erro interno inesperado no servidor.';
  console.error(`[Erro Centralizado] [${req.method}] ${req.originalUrl} -> Status: ${statusCode} | Mensagem: ${message}`);
  return res.status(statusCode).json({ success: false, message: message });
}
module.exports = errorHandler;
