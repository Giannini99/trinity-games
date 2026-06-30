package com.fabriciogiannini.trinity.controller;

import com.fabriciogiannini.trinity.dto.LoginRequestDTO;
import com.fabriciogiannini.trinity.model.User;
import com.fabriciogiannini.trinity.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequestDTO dto) {
        String token = service.login(dto);
        return ResponseEntity.ok(token);
    }
}