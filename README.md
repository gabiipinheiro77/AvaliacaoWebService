# Serviço REST — Biblioteca (Livros)
**Nome completo:** _Gabriela Rocha Pinheiro_

**Curso:** _Tecnico em Informatica Pra internet_

**Unidade curricular:** Desenvolver Serviços Web
## Descrição do projeto
Serviço web individual desenvolvido em **Node.js/Express**, que implementa uma API REST para o recurso **livros** de uma biblioteca. A API permite listar, buscar, cadastrar, atualizar e remover livros, com os dados armazenados em memória (não há banco de dados) e representados em **JSON**.
Cada livro possui os campos:
| Campo       | Descrição                                              |
|-------------|--------------------------------------------------------|
| id          | Identificador único do livro                           |
| titulo      | Título do livro                                        |
| autor       | Autor do livro                                         |
| disponivel  | Indica se o livro está disponível para empréstimo      |
## Endpoints existentes
| Método | Rota          | Descrição                                                        | Status de sucesso |
|--------|---------------|--------------------------------------------------------------------|--------------------|
| GET    | `/livros`         | Lista todos os livros. Aceita filtro por query `?autor=`       | 200                |
| GET    | `/livros/:id`     | Busca um livro específico pelo id                               | 200 / 404          |
| POST   | `/livros`         | Cria um novo livro (recebe `titulo`, `autor`, `disponivel` no corpo em JSON) | 201     |
| PUT    | `/livros/:id`     | Atualiza um livro existente                                      | 200 / 404          |
| DELETE | `/livros/:id`     | Remove um livro existente                                        | 204 / 404          |

## Decisões técnicas
- **Node.js + Express**, seguindo a stack oficial adotada na disciplina.
- Dados mantidos em um **array em memória** (`livros`), sem persistência em banco — reiniciar o servidor restaura a lista inicial.
- Uso de `express.json()` para interpretar o corpo das requisições em JSON.
- Cada endpoint responde com o **código de status HTTP adequado**:
 - `200 OK` para buscas e atualizações bem-sucedidas;
 - `201 Created` para criação de um novo livro;
 - `204 No Content` para remoção bem-sucedida (sem corpo de resposta);
 - `404 Not Found` quando o livro não existe;
 - `400 Bad Request` quando campos obrigatórios (`titulo`, `autor`) não são enviados no POST.
- Filtro de listagem (`GET /livros?autor=`) feito de forma case-insensitive, buscando ocorrências parciais no nome do autor.
## Como instalar/rodar
Pré-requisitos: [Node.js](https://nodejs.org/) instalado.
```bash
# 1. Clonar o repositório
git clone <url-do-repositorio>
cd servico-rest-livros
# 2. Instalar as dependências
npm install
# 3. Rodar o servidor
node app.js
# (opcional) rodar com reinício automático a cada alteração
node --watch app.js