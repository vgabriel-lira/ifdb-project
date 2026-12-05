package com.example.ifdb_backend.filme;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class FilmeService {

    private final FilmeRepository filmeRepository;

    public FilmeService(FilmeRepository filmeRepository) {
        this.filmeRepository = filmeRepository;
    }

    public List<Filme> listarTodos() {
        return this.filmeRepository.findAll();
    }

    public Optional<Filme> buscarPorId(Long id) {
        return this.filmeRepository.findById(id);
    }
}
