package com.fabriciogiannini.trinity.service;

import com.fabriciogiannini.trinity.model.Produto;
import com.fabriciogiannini.trinity.repository.ProdutoRepository;
import org.springframework.stereotype.Service;
import com.fabriciogiannini.trinity.dto.ProdutoRequestDTO;
import com.fabriciogiannini.trinity.model.Categoria;
import com.fabriciogiannini.trinity.repository.CategoriaRepository;
import com.fabriciogiannini.trinity.exception.NotFoundException;
import java.util.List;

@Service
public class ProdutoService {

    private final ProdutoRepository repository;
    private final CategoriaRepository categoriaRepository;

    public ProdutoService(ProdutoRepository repository, CategoriaRepository categoriaRepository) {
        this.repository = repository;
        this.categoriaRepository = categoriaRepository;
    }

    public List<Produto> listar() {
        return repository.findAll();
    }

    public Produto buscarPorId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Produto não encontrado"));
    }

    public Produto criar(ProdutoRequestDTO dto) {
        Categoria categoria = categoriaRepository.findById(dto.categoriaId())
                .orElseThrow(() -> new NotFoundException("Categoria não encontrada"));

        Produto produto = Produto.builder()
                .nome(dto.nome())
                .descricao(dto.descricao())
                .preco(dto.preco())
                .urlImagem(dto.urlImagem())
                .categoria(categoria)
                .build();

        return repository.save(produto);
    }

    public Produto atualizar(Long id, ProdutoRequestDTO dto) {
        Produto produto = buscarPorId(id);

        Categoria categoria = categoriaRepository.findById(dto.categoriaId())
                .orElseThrow(() -> new RuntimeException("Categoria não encontrada"));

        produto.setNome(dto.nome());
        produto.setDescricao(dto.descricao());
        produto.setPreco(dto.preco());
        produto.setUrlImagem(dto.urlImagem());
        produto.setCategoria(categoria);

        return repository.save(produto);
    }

    public void deletar(Long id) {
        Produto produto = buscarPorId(id);
        repository.delete(produto);
    }
}