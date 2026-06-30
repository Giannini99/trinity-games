package com.fabriciogiannini.trinity.repository;

import com.fabriciogiannini.trinity.model.PedidoItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PedidoItemRepository extends JpaRepository<PedidoItem, Long> {
}