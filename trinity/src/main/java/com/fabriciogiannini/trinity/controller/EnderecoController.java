package com.fabriciogiannini.trinity.controller;

import com.fabriciogiannini.trinity.dto.EnderecoRequestDTO;
import com.fabriciogiannini.trinity.model.Endereco;
import com.fabriciogiannini.trinity.service.EnderecoService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/enderecos")
public class EnderecoController {

    private final EnderecoService service;

    public EnderecoController(EnderecoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Endereco> cadastrar(@RequestBody EnderecoRequestDTO dto,
                                              Authentication authentication) {
        Endereco endereco = service.cadastrar(authentication.getName(), dto);
        return ResponseEntity.status(201).body(endereco);
    }

    @GetMapping
    public ResponseEntity<List<Endereco>> listar(Authentication authentication) {
        return ResponseEntity.ok(service.listar(authentication.getName()));
    }
}