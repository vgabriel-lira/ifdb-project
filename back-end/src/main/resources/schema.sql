CREATE TABLE IF NOT EXISTS filmes (
    id IDENTITY PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    genero VARCHAR(100),
    ano INT,
    sinopse VARCHAR(1000),
    imagem_url VARCHAR(500)
);