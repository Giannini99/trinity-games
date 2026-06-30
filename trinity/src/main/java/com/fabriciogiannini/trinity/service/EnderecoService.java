package com.fabriciogiannini.trinity.service;

import com.fabriciogiannini.trinity.dto.EnderecoRequestDTO;
import com.fabriciogiannini.trinity.model.Endereco;
import com.fabriciogiannini.trinity.model.User;
import com.fabriciogiannini.trinity.repository.EnderecoRepository;
import com.fabriciogiannini.trinity.repository.UserRepository;
import org.springframework.stereotype.Service;
import com.fabriciogiannini.trinity.exception.NotFoundException;

import java.util.List;

@Service
public class EnderecoService {

    private final EnderecoRepository enderecoRepository;
    private final UserRepository userRepository;

    public EnderecoService(EnderecoRepository enderecoRepository, UserRepository userRepository) {
        this.enderecoRepository = enderecoRepository;
        this.userRepository = userRepository;
    }

    public Endereco cadastrar(String username, EnderecoRequestDTO dto) {
        User usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado"));

        Endereco endereco = Endereco.builder()
                .logradouro(dto.logradouro())
                .numero(dto.numero())
                .complemento(dto.complemento())
                .bairro(dto.bairro())
                .cidade(dto.cidade())
                .estado(dto.estado())
                .cep(dto.cep())
                .usuario(usuario)
                .build();

        return enderecoRepository.save(endereco);
    }

    public List<Endereco> listar(String username) {
        User usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado"));

        return enderecoRepository.findByUsuario(usuario);
    }

    public Endereco buscarPorIdDoUsuario(Long enderecoId, String username) {
        User usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado"));

        return enderecoRepository.findByIdAndUsuario(enderecoId, usuario)
                .orElseThrow(() -> new NotFoundException("Endereço não encontrado para este usuário"));
    }
}