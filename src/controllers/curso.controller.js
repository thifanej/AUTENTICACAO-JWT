const prisma = require('../config/prisma');

const idInvalido = (res) =>
  res.status(400).json({
    sucesso: false,
    erro: "O ID informado na URL deve ser um número inteiro positivo.",
    codigo: "ID_INVALIDO"
  });

const naoEncontrado = (res) =>
  res.status(404).json({
    sucesso: false,
    erro: "Curso não encontrado.",
    codigo: "NAO_ENCONTRADO"
  });

const listarCursos = async (req, res, next) => {
  try {
    const cursos = await prisma.curso.findMany({
      include: { alunos: { omit: { senha: true } } }
    });
    res.status(200).json(cursos);
  } catch (erro) {
    next(erro);
  }
};

const criarCurso = async (req, res, next) => {
  try {
    const { nome, cargaHoraria } = req.body;
    const novoCurso = await prisma.curso.create({
      data: { nome, cargaHoraria }
    });
    res.status(201).json(novoCurso);
  } catch (erro) {
    next(erro);
  }
};

const atualizarCurso = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return idInvalido(res);

    const existente = await prisma.curso.findUnique({ where: { id } });
    if (!existente) return naoEncontrado(res);

    const { nome, cargaHoraria } = req.body;
    const cursoAtualizado = await prisma.curso.update({
      where: { id },
      data: { nome, cargaHoraria }
    });
    res.status(200).json(cursoAtualizado);
  } catch (erro) {
    next(erro);
  }
};

const deletarCurso = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return idInvalido(res);

    const existente = await prisma.curso.findUnique({ where: { id } });
    if (!existente) return naoEncontrado(res);

    await prisma.curso.delete({ where: { id } });
    res.status(200).json({ sucesso: true, mensagem: "Curso removido do banco!" });
  } catch (erro) {
    next(erro); // se houver alunos matriculados, cai no P2003 do errorHandler
  }
};

module.exports = { listarCursos, criarCurso, atualizarCurso, deletarCurso };