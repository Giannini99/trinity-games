package com.fabriciogiannini.trinity.service;

import com.fabriciogiannini.trinity.dto.LoginRequestDTO;
import com.fabriciogiannini.trinity.model.User;
import com.fabriciogiannini.trinity.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.fabriciogiannini.trinity.model.Role;
import com.fabriciogiannini.trinity.exception.NotFoundException;

@Service
public class AuthService {

    private final UserRepository repository;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public AuthService(UserRepository repository, PasswordEncoder encoder, JwtService jwtService) {
        this.repository = repository;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    public String login(LoginRequestDTO dto) {
        User user = repository.findByUsername(dto.username())
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado"));

        if (!encoder.matches(dto.password(), user.getPassword())) {
            throw new RuntimeException("Senha inválida");
        }

        return jwtService.generateToken(user.getUsername(), user.getRole().name());
    }

    public User createUser(User user) {
        user.setPassword(encoder.encode(user.getPassword()));
        user.setRole(Role.USER);
        return repository.save(user);
    }
}