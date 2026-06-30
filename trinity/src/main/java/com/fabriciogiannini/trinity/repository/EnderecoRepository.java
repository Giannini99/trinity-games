package com.fabriciogiannini.trinity.repository;

import com.fabriciogiannini.trinity.model.Endereco;
import com.fabriciogiannini.trinity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EnderecoRepository extends JpaRepository<Endereco, Long> {

    List<Endereco> findByUsuario(User usuario);

    Optional<Endereco> findByIdAndUsuario(Long id, User usuario);
}