const { z } = require('zod');

const registerSchema = z.object({
  username: z
    .string()
    .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
    .max(30, 'El nombre de usuario no puede superar los 30 caracteres')
    .trim(),
  email: z.string().email('Email inválido').toLowerCase().trim(),
  password: z
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

const loginSchema = z.object({
  email: z.string().email('Email inválido').toLowerCase().trim(),
  password: z.string().min(1, 'La contraseña es obligatoria'),
});

const createChatSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre del chat es obligatorio')
    .max(100, 'El nombre no puede superar los 100 caracteres')
    .trim(),
  participantIds: z
    .array(z.string().min(1, 'El ID de participante no puede estar vacío'))
    .min(1, 'Debe haber al menos un participante'),
  isGroup: z.boolean().optional().default(false),
});

const createMessageSchema = z.object({
  chatId: z.string().min(1, 'El chatId es obligatorio'),
  content: z
    .string()
    .min(1, 'El contenido del mensaje es obligatorio')
    .max(2000, 'El mensaje no puede superar los 2000 caracteres')
    .trim(),
});

module.exports = {
  registerSchema,
  loginSchema,
  createChatSchema,
  createMessageSchema,
};