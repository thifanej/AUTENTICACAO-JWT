const express = require('express');
const router = express.Router();
const validar = require('../middlewares/validar');
const verificarToken = require('../middlewares/auth');
const {
  alunoSchema,
  alunoAtualizacaoParcialSchema
} = require('../schemas/escola.schema');
const {
  listarAlunos,
  buscarAlunoPorId,
  criarAluno,
  atualizarAluno,
  deletarAluno
} = require('../controllers/aluno.controller');

router.post('/', validar(alunoSchema), criarAluno); // pública (cadastro)

router.get('/', verificarToken, listarAlunos);
router.get('/:id', verificarToken, buscarAlunoPorId);
router.put('/:id', verificarToken, validar(alunoSchema), atualizarAluno);
router.patch('/:id', verificarToken, validar(alunoAtualizacaoParcialSchema), atualizarAluno);
router.delete('/:id', verificarToken, deletarAluno);

module.exports = router;