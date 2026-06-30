package com.fabriciogiannini.trinity.dto;

public record LoginRequestDTO(
        String username,
        String password
) {}