package com.fabriciogiannini.trinity.repository;

import com.fabriciogiannini.trinity.model.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
}