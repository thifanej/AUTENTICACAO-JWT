const express = require('express');
const router = express.Router();
const validar = require('../middlewares/validar');
const verificarToken = require('../middlewares/auth');
const { cursoSchema } = require('../schemas/escola.schema');
const {
  listarCursos,
  criarCurso,
  atualizarCurso,
  deletarCurso
} = require('../controllers/curso.controller');

router.get('/', listarCursos); // pública
router.post('/', verificarToken, validar(cursoSchema), criarCurso);
router.put('/:id', verificarToken, validar(cursoSchema), atualizarCurso);
router.delete('/:id', verificarToken, deletarCurso);

module.exports = router;