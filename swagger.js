import swaggwerJsdoc from "swagger-jsdoc";

const opcoes = {
    definition: {
        openapi: "3.0.0",
        info: { title: "API de Produtos", version: "1.0.0" },
    },
    apis: ["./app.js"],
};

export default swaggwerJsdoc(opcoes);