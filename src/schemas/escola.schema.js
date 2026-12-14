const { z } = require('zod');

const cursoSchema = z.object({
  nome: z.string().min(2, "O nome do curso deve ter pelo menos 2 caracteres"),
  cargaHoraria: z.number().int().positive("A carga horária deve ser um número inteiro positivo")
});

const alunoSchema = z.object({
  nome: z.string({ error: "O nome é obrigatório" }).min(3, "O nome deve ter pelo menos 3 caracteres"),
  idade: z.number({ error: "A idade deve ser um número" }).positive("A idade deve ser maior que zero"),
  email: z.string({ error: "O e-mail é obrigatório" }).email("Formato de e-mail inválido"),
  senha: z.string({ error: "A senha é obrigatória" }).min(6, "A senha deve ter no mínimo 6 caracteres"),
  telefone: z.string().optional(),
  cursoId: z.number({ error: "O cursoId deve ser um número" }).int().positive("Informe um ID de curso válido")
});

// ===== NOVOS =====
const alunoAtualizacaoParcialSchema = alunoSchema.partial();

const loginSchema = z.object({
  email: z.email("Formato de e-mail inválido"),
  senha: z.string().min(6, "A senha deve ter no mínimo 6 caracteres")
});

module.exports = {
  cursoSchema,
  alunoSchema,
  alunoAtualizacaoParcialSchema,
  loginSchema
};