package com.example.ifdb_backend.filme;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/filmes")
@CrossOrigin(origins = "http://localhost:4200")
public class FilmeConsultaController {

    private final FilmeService filmeService;

    public FilmeConsultaController(FilmeService filmeService) {
        this.filmeService = filmeService;
    }

    @GetMapping("")
    public List<Filme> listar() {
        return this.filmeService.listarTodos();
    }

    @GetMapping("/{id:\\d+}")
    public ResponseEntity<Filme> buscar(@PathVariable Long id) {
        return ResponseEntity.of(this.filmeService.buscarPorId(id));
    }
}
