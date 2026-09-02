import express from "express";
import swagger from "./swagger.js";
import swaggerSpec from "swagger-ui-express";

const app = express();

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(express.json());

const livros =[
    {
        id: 1,
        nome: "bla bla",
        autor:"maria",
        disponivel:true,
    },
    {
        id: 2,
        nome: "melhor do que nos filmes",
        autor:"lynn painter",
        disponivel:true,
    },
    {
        id: 3,
        nome: "não é como nos filmes",
        autor:"lynn painter",
        disponivel:true,
    },
    {
        id: 4,
        nome: "a cabana",
        autor:"William P. Young",
        disponivel:true,
    },
     {
        id: 5,
        nome: "after",
        autor:"Anna Todd",
        disponivel:true,
    },
    {
        id: 6,
        nome: "você",
        autor:"Caroline Kepnes",
        disponivel:true,
    },



]

/**
 * @openapi
 * /produtos/{id}:
 *   get:
 *     summary: Busca um produto pelo id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produto encontrado
 *       404:
 *         description: Produto não encontrado
 */

app.get('/livros/:id', (req, res) => {
const livro = livros.find((p) => p.id === Number(req.params.id))

if (!livro) return res.status(404).json({ erro: 'Produto não encontrado' });

res.status(200).json(livros);
});

/**
 * @openapi
 * /livros:
 *   get:
 *     summary: Busca livros pelo nome
 *     parameters:
 *       - in: query
 *         name: nome
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de livros encontrada
 */


app.get('/livros', (req, res) => {
const { nome } = req.query;

const resultado = nome

? livros.filter(p => p.nome.toLowerCase().includes(nome.toLowerCase()))
: livros;

res.status(200).json(resultado)
})

/**
 * @openapi
 * /livros:
 *   post:
 *     summary: Cadastra um novo livro
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Dom Casmurro
 *     responses:
 *       201:
 *         description: Livro cadastrado com sucesso
 */


app.post('/livros', (req, res) => {
const novoLivro = { id: livros.length + 1, nome: req.body.nome }

livros.push(novoLivro)

res.status(201).json(novoLivro)
})

app.put("/livros/:id", (req, res) => {
const livro = livros.find((p) => p.id === Number(req.params.id))

if (!livro) return res.status(404).json({ erro: "Produto não encontrado" })

livro.nome = req.body.nome;

res.status(200).json(livro)
})

app.delete("/livros/:id", (req, res) => {
const indice = livros.findIndex((p) => p.id === Number(req.params.id))

if (indice === -1)

return res.status(404).json({ erro: "Produto não encontrado" })

livros.splice(indice, 1)

res.status(204).send('')
});

export default app;


