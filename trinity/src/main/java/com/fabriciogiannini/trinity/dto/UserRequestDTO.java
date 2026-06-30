package com.fabriciogiannini.trinity.dto;

public record UserRequestDTO(
        String username,
        String displayName,
        String password
) {}