package com.fabriciogiannini.trinity.controller;

import com.fabriciogiannini.trinity.dto.UserRequestDTO;
import com.fabriciogiannini.trinity.model.User;
import com.fabriciogiannini.trinity.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import com.fabriciogiannini.trinity.dto.PromoverUsuarioDTO;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<User> create(@RequestBody UserRequestDTO dto) {
        User user = new User();
        user.setUsername(dto.username());
        user.setDisplayName(dto.displayName());
        user.setPassword(dto.password());

        User saved = service.createUser(user);
        return ResponseEntity.status(201).body(saved);
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        return ResponseEntity.ok(authentication);
    }

    @PatchMapping("/promover-admin")
    public ResponseEntity<User> promoverParaAdmin(@RequestBody PromoverUsuarioDTO dto) {
        User user = service.promoverParaAdmin(dto.username());
        return ResponseEntity.ok(user);
    }
}
