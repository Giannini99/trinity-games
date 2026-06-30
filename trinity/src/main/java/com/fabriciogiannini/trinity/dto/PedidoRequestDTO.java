package com.fabriciogiannini.trinity.dto;

import java.util.List;

public record PedidoRequestDTO(
        Long enderecoId,
        List<PedidoItemRequestDTO> itens
) {
}