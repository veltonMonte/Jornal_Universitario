package com.jornal.domain.interfaces;

import com.jornal.domain.entities.PedidoCadastroUniversidade;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface IPedidoCadastroRepository extends JpaRepository<PedidoCadastroUniversidade, UUID> {
    List<PedidoCadastroUniversidade> findByStatus(PedidoCadastroUniversidade.PedidoStatus status);
}
