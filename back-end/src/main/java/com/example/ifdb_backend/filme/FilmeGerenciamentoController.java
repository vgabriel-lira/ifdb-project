package com.example.ifdb_backend.filme;

import java.net.URI;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/filmes")
@CrossOrigin(origins = "http://localhost:4200")
public class FilmeGerenciamentoController {

    private final FilmeService filmeService;

    public FilmeGerenciamentoController(FilmeService filmeService) {
        this.filmeService = filmeService;
    }

    @PostMapping("")
    public ResponseEntity<Filme> criar(@RequestBody Filme novo) {
        Filme salvo = this.filmeService.salvar(novo);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(salvo.getId()).toUri();
        return ResponseEntity.created(location).body(salvo);
    }

    @DeleteMapping("/{id:\\d+}")
    public ResponseEntity<Filme> remover(@PathVariable Long id) {
        Filme removido = this.filmeService.remover(id);
        return removido != null
                ? ResponseEntity.ok(removido)
                : ResponseEntity.notFound().build();
    }
}
