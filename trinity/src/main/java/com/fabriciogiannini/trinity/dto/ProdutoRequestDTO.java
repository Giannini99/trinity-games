package com.fabriciogiannini.trinity.dto;

import java.math.BigDecimal;

public record ProdutoRequestDTO(
        String nome,
        String descricao,
        BigDecimal preco,
        String urlImagem,
        Long categoriaId
) {}