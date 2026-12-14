const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      sucesso: false,
      erro: "Acesso negado. Token não fornecido no cabeçalho Authorization.",
      codigo: "TOKEN_AUSENTE"
    });
  }

  const partes = authHeader.split(' ');
  if (partes.length !== 2 || partes[0] !== 'Bearer') {
    return res.status(401).json({
      sucesso: false,
      erro: "Formato de token inválido. Utilize: Bearer <seu_token>",
      codigo: "TOKEN_MALFORMATADO"
    });
  }

  const token = partes[1];

  try {
    const dadosDecodificados = jwt.verify(token, process.env.JWT_SECRET);
    req.usuarioLogado = dadosDecodificados;
    next();
  } catch (erro) {
    return res.status(401).json({
      sucesso: false,
      erro: "Token inválido ou expirado. Faça login novamente.",
      codigo: "TOKEN_INVALIDO"
    });
  }
};

module.exports = verificarToken;