package com.jornal.application.services;

import com.jornal.domain.entities.*;
import com.jornal.domain.interfaces.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class PedidoCadastroService {

    private final IPedidoCadastroRepository pedidoRepository;
    private final IUniversidadeRepository universidadeRepository;
    private final IUsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public PedidoCadastroService(IPedidoCadastroRepository pedidoRepository,
                                 IUniversidadeRepository universidadeRepository,
                                 IUsuarioRepository usuarioRepository,
                                 PasswordEncoder passwordEncoder) {
        this.pedidoRepository = pedidoRepository;
        this.universidadeRepository = universidadeRepository;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public PedidoCadastroUniversidade criarPedido(PedidoCadastroUniversidade pedido) {
        return pedidoRepository.save(pedido);
    }

    public List<PedidoCadastroUniversidade> listarPendentes() {
        return pedidoRepository.findByStatus(PedidoCadastroUniversidade.PedidoStatus.PENDENTE);
    }

    @Transactional
    public void aprovarPedido(UUID id) {
        PedidoCadastroUniversidade pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Pedido não encontrado"));

        if (pedido.getStatus() != PedidoCadastroUniversidade.PedidoStatus.PENDENTE) {
            throw new IllegalStateException("Apenas pedidos pendentes podem ser aprovados");
        }

        // 1. Criar Universidade
        Universidade universidade = new Universidade();
        universidade.setNome(pedido.getNome());
        universidade.setSigla(pedido.getSigla());
        universidade.setCidade(pedido.getCidade());
        universidade.setEstado(pedido.getEstado());
        universidade.setCnpj(pedido.getCnpj());
        universidade.setCor(new com.jornal.domain.valueobjects.CorHex(pedido.getCorHex()));
        universidadeRepository.save(universidade);

        // 2. Criar Usuário Administrador da Universidade
        Usuario admin = new Usuario();
        admin.setNome(pedido.getNome());
        admin.setEmail(pedido.getEmail());
        admin.setSenha(passwordEncoder.encode(pedido.getSenha()));
        admin.setRole(com.jornal.domain.valueobjects.Role.ADMIN);
        admin.setUniversidade(universidade);
        usuarioRepository.save(admin);

        // 3. Criar Usuário Autor Padrão para a Universidade
        Usuario autor = new Usuario();
        autor.setNome("Autor Institucional - " + universidade.getSigla());
        autor.setEmail("autor@" + universidade.getSigla().toLowerCase() + ".com");
        autor.setSenha(passwordEncoder.encode(pedido.getSenha())); // Mesma senha do admin para facilitar o acesso inicial
        autor.setRole(com.jornal.domain.valueobjects.Role.AUTOR);
        autor.setUniversidade(universidade);
        usuarioRepository.save(autor);

        // 4. Marcar pedido como aprovado
        pedido.setStatus(PedidoCadastroUniversidade.PedidoStatus.APROVADO);
        pedidoRepository.save(pedido);
    }
}
