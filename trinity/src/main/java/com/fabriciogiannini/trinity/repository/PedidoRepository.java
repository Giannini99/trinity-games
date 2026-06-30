package com.fabriciogiannini.trinity.repository;

import com.fabriciogiannini.trinity.model.Pedido;
import com.fabriciogiannini.trinity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    List<Pedido> findByUsuarioOrderByDataPedidoDesc(User usuario);
}