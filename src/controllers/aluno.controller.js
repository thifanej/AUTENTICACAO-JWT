const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ===== AUXILIARES =====
const idInvalido = (res) =>
  res.status(400).json({
    sucesso: false,
    erro: "O ID informado na URL deve ser um número inteiro positivo.",
    codigo: "ID_INVALIDO"
  });

const naoEncontrado = (res) =>
  res.status(404).json({
    sucesso: false,
    erro: "Aluno não encontrado.",
    codigo: "NAO_ENCONTRADO"
  });

// ===== HANDLERS =====
const listarAlunos = async (req, res, next) => {
  try {
    const alunos = await prisma.aluno.findMany({
      omit: { senha: true },
      include: { curso: true }
    });
    res.status(200).json(alunos);
  } catch (erro) {
    next(erro);
  }
};

const buscarAlunoPorId = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return idInvalido(res);

    const aluno = await prisma.aluno.findUnique({
      where: { id },
      omit: { senha: true },
      include: { curso: true }
    });
    if (!aluno) return naoEncontrado(res);

    res.status(200).json(aluno);
  } catch (erro) {
    next(erro);
  }
};

const criarAluno = async (req, res, next) => {
  try {
    const { nome, idade, email, senha, telefone, cursoId } = req.body;
    const senhaHash = await bcrypt.hash(senha, 10);

    const novoAluno = await prisma.aluno.create({
      data: { nome, idade, email, senha: senhaHash, telefone, cursoId },
      omit: { senha: true },
      include: { curso: true }
    });

    res.status(201).json(novoAluno);
  } catch (erro) {
    next(erro);
  }
};

// Serve para PUT (completo) e PATCH (parcial)
const atualizarAluno = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return idInvalido(res);

    const existente = await prisma.aluno.findUnique({ where: { id } });
    if (!existente) return naoEncontrado(res);

    const { nome, idade, email, senha, telefone, cursoId } = req.body;

    const alunoAtualizado = await prisma.aluno.update({
      where: { id },
      data: {
        nome,
        idade,
        email,
        telefone,
        cursoId,
        // só gera novo hash se uma nova senha foi enviada
        senha: senha ? await bcrypt.hash(senha, 10) : undefined
      },
      omit: { senha: true },
      include: { curso: true }
    });

    res.status(200).json(alunoAtualizado);
  } catch (erro) {
    next(erro);
  }
};

const deletarAluno = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return idInvalido(res);

    const existente = await prisma.aluno.findUnique({ where: { id } });
    if (!existente) return naoEncontrado(res);

    await prisma.aluno.delete({ where: { id } });
    res.status(200).json({ sucesso: true, mensagem: "Aluno removido do banco!" });
  } catch (erro) {
    next(erro);
  }
};

// ===== LOGIN COM JWT =====
const fazerLogin = async (req, res, next) => {
  try {
    const { email, senha } = req.body;

    const aluno = await prisma.aluno.findUnique({ where: { email } });
    if (!aluno) {
      return res.status(401).json({
        sucesso: false,
        erro: "E-mail ou senha inválidos.",
        codigo: "CREDENCIAIS_INVALIDAS"
      });
    }

    const senhaValida = await bcrypt.compare(senha, aluno.senha);
    if (!senhaValida) {
      return res.status(401).json({
        sucesso: false,
        erro: "E-mail ou senha inválidos.",
        codigo: "CREDENCIAIS_INVALIDAS"
      });
    }

    const token = jwt.sign(
      { id: aluno.id, email: aluno.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      sucesso: true,
      mensagem: `Bem-vindo(a), ${aluno.nome}!`,
      token
    });
  } catch (erro) {
    next(erro);
  }
};

module.exports = {
  listarAlunos,
  buscarAlunoPorId,
  criarAluno,
  atualizarAluno,
  deletarAluno,
  fazerLogin
};