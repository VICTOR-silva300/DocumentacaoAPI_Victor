import express from "express";

const router = express.Router();

let USUARIOSSESI = [
  { id: 1, nome: "Vitor", email: "vitor@gmail.com" },
  { id: 2, nome: "Davi", email: "davi@gmail.com" },
  { id: 3, nome: "Luiz", email: "luiz@gmail.com" }
];

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Lista todos os usuários
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de usuários retornada com sucesso
 */
router.get("/", (req, res) => {
  res.status(200).json(USUARIOSSESI);
});

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cria um novo usuário
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso
 */
router.post("/", (req, res) => {
  const { nome, email } = req.body;

  const novoUsuario = {
    id: USUARIOSSESI.length + 1,
    nome,
    email
  };

  USUARIOSSESI.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

export default router;