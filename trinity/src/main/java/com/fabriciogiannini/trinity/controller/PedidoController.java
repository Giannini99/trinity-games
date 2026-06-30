package com.fabriciogiannini.trinity.controller;

import com.fabriciogiannini.trinity.dto.PedidoRequestDTO;
import com.fabriciogiannini.trinity.model.Pedido;
import com.fabriciogiannini.trinity.service.PedidoService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pedidos")
public class PedidoController {

    private final PedidoService service;

    public PedidoController(PedidoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Pedido> criar(
            @RequestBody PedidoRequestDTO dto,
            Authentication authentication
    ) {
        Pedido pedido = service.criar(authentication.getName(), dto);

        return ResponseEntity.status(201).body(pedido);
    }

    @GetMapping
    public ResponseEntity<List<Pedido>> listar(Authentication authentication) {
        return ResponseEntity.ok(service.listar(authentication.getName()));
    }
}