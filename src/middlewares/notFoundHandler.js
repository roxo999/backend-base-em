const ApiError = require('../utils/ApiError');
function notFoundHandler(req, res, next) {
  next(ApiError.anyNotFound(`Rota solicitada inexistente: [${req.method}] ${req.originalUrl}`));
}
module.exports = notFoundHandler;
