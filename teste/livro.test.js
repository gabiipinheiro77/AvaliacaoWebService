import request from "supertest";
import app from "../app.js";

test("POST /livros cria um novo livro", async () => {
    const resposta = await request(app).post("/livros")
    .send({ nome : "bla bla", autor: "bla bla" });

    expect(resposta.status).toBe(201);
    expect(resposta.body.nome).toBe("bla bla");
});
test("GET /livros dois livros ja cadastrados",)