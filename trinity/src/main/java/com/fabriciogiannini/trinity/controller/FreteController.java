package com.fabriciogiannini.trinity.controller;

import com.fabriciogiannini.trinity.service.FreteService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/fretes")
public class FreteController {

    private final FreteService freteService;

    public FreteController(FreteService freteService) {
        this.freteService = freteService;
    }

    @GetMapping("/calcular")
    public ResponseEntity<Map<String, Object>> calcular(@RequestParam String cep) {
        BigDecimal valor = freteService.calcularFrete(cep);

        return ResponseEntity.ok(
                Map.of(
                        "cep", cep,
                        "valor", valor
                )
        );
    }
}