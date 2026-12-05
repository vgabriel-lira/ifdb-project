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

    public Filme salvar(Filme novoFilme) {
        novoFilme.setId(null);
        return this.filmeRepository.save(novoFilme);
    }

    public Filme remover(Long id) {
        Filme paraRemover = this.filmeRepository.findById(id).orElse(null);
        if (paraRemover != null) {
            this.filmeRepository.deleteById(id);
        }
        return paraRemover;
    }
}