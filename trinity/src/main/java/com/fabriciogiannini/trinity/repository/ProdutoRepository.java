package com.fabriciogiannini.trinity.repository;

import com.fabriciogiannini.trinity.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
}