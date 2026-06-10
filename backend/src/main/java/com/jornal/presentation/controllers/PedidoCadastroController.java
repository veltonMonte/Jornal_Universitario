package com.jornal.presentation.controllers;

import com.jornal.application.services.PedidoCadastroService;
import com.jornal.domain.entities.PedidoCadastroUniversidade;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/pedidos-cadastro")
public class PedidoCadastroController {

    private final PedidoCadastroService pedidoService;

    public PedidoCadastroController(PedidoCadastroService pedidoService) {
        this.pedidoService = pedidoService;
    }

    @PostMapping
    public ResponseEntity<PedidoCadastroUniversidade> solicitar(@RequestBody PedidoCadastroUniversidade pedido) {
        return ResponseEntity.ok(pedidoService.criarPedido(pedido));
    }

    @GetMapping
    public ResponseEntity<List<PedidoCadastroUniversidade>> listar() {
        return ResponseEntity.ok(pedidoService.listarPendentes());
    }

    @PatchMapping("/{id}/aprovar")
    public ResponseEntity<Void> aprovar(@PathVariable UUID id) {
        pedidoService.aprovarPedido(id);
        return ResponseEntity.noContent().build();
    }
}
