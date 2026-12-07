function errorHandler(err, req, res, next) {
    const statusCode = err.status || 500;
    const message = err.message || "Erro interno do servidor.";

    res.status(statusCode).json({
        erro: true,
        mensagem: message
    });
}

module.exports = errorHandler;