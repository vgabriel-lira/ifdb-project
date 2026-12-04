package com.example.ifdb_backend.filme;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "filmes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Filme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 150, nullable = false)
    private String titulo;

    @Column(length = 100)
    private String genero;

    private Integer ano;

    @Column(length = 1000)
    private String sinopse;

    @Column(name = "imagem_url", length = 500)
    private String imagemUrl;
}
