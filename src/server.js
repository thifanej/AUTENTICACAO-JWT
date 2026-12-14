require('dotenv').config();

const express = require('express');
const cors = require('cors');
const validar = require('./middlewares/validar');
const errorHandler = require('./middlewares/errorHandler');
const { loginSchema } = require('./schemas/escola.schema');
const { fazerLogin } = require('./controllers/aluno.controller');
const cursoRoutes = require('./routes/curso.routes');
const alunoRoutes = require('./routes/aluno.routes');

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

// Rota pública de login
app.post('/login', validar(loginSchema), fazerLogin);

// Grupos de rotas
app.use('/cursos', cursoRoutes);
app.use('/alunos', alunoRoutes);

// Middleware de erros: SEMPRE depois de todas as rotas
app.use(errorHandler);

app.listen(PORTA, () => {
  console.log(`Servidor MVC rodando na porta ${PORTA}`);
});