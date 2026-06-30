package com.fabriciogiannini.trinity.service;

import com.fabriciogiannini.trinity.dto.PedidoItemRequestDTO;
import com.fabriciogiannini.trinity.dto.PedidoRequestDTO;
import com.fabriciogiannini.trinity.exception.NotFoundException;
import com.fabriciogiannini.trinity.model.*;
import com.fabriciogiannini.trinity.repository.PedidoRepository;
import com.fabriciogiannini.trinity.repository.ProdutoRepository;
import com.fabriciogiannini.trinity.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class PedidoService {

    private final PedidoRepository pedidoRepository;
    private final ProdutoRepository produtoRepository;
    private final UserRepository userRepository;
    private final EnderecoService enderecoService;
    private final FreteService freteService;

    public PedidoService(
            PedidoRepository pedidoRepository,
            ProdutoRepository produtoRepository,
            UserRepository userRepository,
            EnderecoService enderecoService,
            FreteService freteService
    ) {
        this.pedidoRepository = pedidoRepository;
        this.produtoRepository = produtoRepository;
        this.userRepository = userRepository;
        this.enderecoService = enderecoService;
        this.freteService = freteService;
    }

    public Pedido criar(String username, PedidoRequestDTO dto) {
        User usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado"));

        Endereco endereco = enderecoService.buscarPorIdDoUsuario(
                dto.enderecoId(),
                username
        );

        Pedido pedido = Pedido.builder()
                .usuario(usuario)
                .endereco(endereco)
                .dataPedido(LocalDateTime.now())
                .status(StatusPedido.PENDENTE)
                .subtotal(BigDecimal.ZERO)
                .frete(BigDecimal.ZERO)
                .total(BigDecimal.ZERO)
                .build();

        BigDecimal subtotalPedido = BigDecimal.ZERO;

        for (PedidoItemRequestDTO itemDTO : dto.itens()) {
            Produto produto = produtoRepository.findById(itemDTO.produtoId())
                    .orElseThrow(() -> new NotFoundException("Produto não encontrado"));

            Integer quantidade = itemDTO.quantidade();

            if (quantidade == null || quantidade <= 0) {
                quantidade = 1;
            }

            BigDecimal precoUnitario = new BigDecimal(String.valueOf(produto.getPreco()));
            BigDecimal subtotalItem = precoUnitario.multiply(BigDecimal.valueOf(quantidade));

            PedidoItem item = PedidoItem.builder()
                    .pedido(pedido)
                    .produto(produto)
                    .quantidade(quantidade)
                    .precoUnitario(precoUnitario)
                    .subtotal(subtotalItem)
                    .build();

            pedido.getItens().add(item);

            subtotalPedido = subtotalPedido.add(subtotalItem);
        }

        BigDecimal frete = freteService.calcularFrete(endereco.getCep());
        BigDecimal total = subtotalPedido.add(frete);

        pedido.setSubtotal(subtotalPedido);
        pedido.setFrete(frete);
        pedido.setTotal(total);

        return pedidoRepository.save(pedido);
    }

    public List<Pedido> listar(String username) {
        User usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado"));

        return pedidoRepository.findByUsuarioOrderByDataPedidoDesc(usuario);
    }
}