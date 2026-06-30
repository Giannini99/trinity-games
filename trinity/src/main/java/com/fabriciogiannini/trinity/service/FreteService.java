package com.fabriciogiannini.trinity.service;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class FreteService {

    public BigDecimal calcularFrete(String cep) {
        if (cep == null || cep.isBlank()) {
            return new BigDecimal("35.00");
        }

        String cepLimpo = cep.replaceAll("\\D", "");

        if (cepLimpo.length() < 2) {
            return new BigDecimal("35.00");
        }

        if (cepLimpo.startsWith("85")) {
            return new BigDecimal("15.00");
        }

        if (
                cepLimpo.startsWith("80") ||
                        cepLimpo.startsWith("81") ||
                        cepLimpo.startsWith("82") ||
                        cepLimpo.startsWith("83") ||
                        cepLimpo.startsWith("84") ||
                        cepLimpo.startsWith("86") ||
                        cepLimpo.startsWith("87")
        ) {
            return new BigDecimal("18.00");
        }

        if (
                cepLimpo.startsWith("0") ||
                        cepLimpo.startsWith("1") ||
                        cepLimpo.startsWith("2") ||
                        cepLimpo.startsWith("3")
        ) {
            return new BigDecimal("25.00");
        }

        return new BigDecimal("35.00");
    }
}