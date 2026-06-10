package com.jornal.domain.interfaces;

import com.jornal.domain.entities.Acesso;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface IAcessoRepository extends JpaRepository<Acesso, UUID> {
}
