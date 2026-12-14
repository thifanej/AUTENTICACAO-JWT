const errorHandler = (err, req, res, next) => {
  console.error(`[ERRO API] ${req.method} ${req.url} ->`, err.message);

  if (err.code === 'P2002') {
    return res.status(400).json({
      sucesso: false,
      erro: "Já existe um registro cadastrado com este dado único.",
      codigo: "DADO_DUPLICADO"
    });
  }

  if (err.code === 'P2003') {
    return res.status(400).json({
      sucesso: false,
      erro: "Operação bloqueada: vínculo de chave estrangeira inválido ou registro em uso.",
      codigo: "VIOLACAO_RELACIONAMENTO"
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      sucesso: false,
      erro: "O registro solicitado não foi encontrado.",
      codigo: "NAO_ENCONTRADO"
    });
  }

  return res.status(500).json({
    sucesso: false,
    erro: "Erro interno no servidor. Tente novamente mais tarde.",
    codigo: "ERRO_INTERNO"
  });
};

module.exports = errorHandler;