package com.fabriciogiannini.trinity.dto;

public record PedidoItemRequestDTO(
        Long produtoId,
        Integer quantidade
) {
}