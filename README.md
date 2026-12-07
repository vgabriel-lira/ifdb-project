# IFDb

Projeto fullstack com front-end em Angular e back-end em Spring Boot. O catálogo
de filmes é carregado pela API e o banco H2 sobe em memória junto com a aplicação.

## Estrutura

- `front-end/` — aplicação Angular
- `back-end/` — API Spring Boot com Maven

## Back-end

Na pasta `back-end/`, execute:

```bash
./mvnw spring-boot:run
```

No Windows:

```bash
mvnw.cmd spring-boot:run
```

A API sobe em `http://localhost:8080`. O console do H2 fica em
`http://localhost:8080/h2-console` (JDBC URL `jdbc:h2:mem:ifdb`, usuário `sa`).

Como o banco é em memória, os dados voltam ao estado inicial sempre que a
aplicação é reiniciada. A carga inicial tem dois filmes: Interestelar e A Origem.

## Front-end

Na pasta `front-end/`, execute:

```bash
npm install
npm start
```

A aplicação abre em `http://localhost:4200`.

## Endpoints

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/filmes` | Lista todos os filmes |
| GET | `/filmes/{id}` | Busca um filme pelo ID |
| POST | `/filmes` | Cadastra um filme |
| DELETE | `/filmes/{id}` | Remove um filme |

O `POST` responde com `201 Created` e o cabeçalho `Location`. O `DELETE` responde
com `200 OK` e o filme removido. Quando o ID não existe, a API responde `404`.

Há exemplos de requisições em `back-end/src/main/java/com/example/ifdb_backend/testes-api.http`
e em `front-end/public/requisicoes.http`.
