package com.fabriciogiannini.trinity.service;

import com.fabriciogiannini.trinity.model.User;
import com.fabriciogiannini.trinity.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.fabriciogiannini.trinity.model.Role;
import com.fabriciogiannini.trinity.exception.NotFoundException;

@Service
public class UserService {

    private final UserRepository repository;
    private final PasswordEncoder encoder;

    public UserService(UserRepository repository, PasswordEncoder encoder) {
        this.repository = repository;
        this.encoder = encoder;
    }

    //Cria um Usuario
    public User createUser(User user) {
        user.setPassword(encoder.encode(user.getPassword()));
        user.setRole(Role.USER);
        return repository.save(user);
    }

    /* Versão de teste onde se o usuario for fabricio ele sera ADMIN automaticamente
    public User createUser(User user) {
        user.setPassword(encoder.encode(user.getPassword()));

        if (user.getUsername().equals("fabricio")) {
            user.setRole(Role.ADMIN);
        } else {
            user.setRole(Role.USER);
        }

        return repository.save(user);
    }*/

    //Promove um User para admin
    public User promoverParaAdmin(String username) {
        User user = repository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado"));

        user.setRole(Role.ADMIN);

        return repository.save(user);
    }
}