package com.jornal.domain.interfaces;

import com.jornal.domain.entities.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface IUsuarioRepository extends JpaRepository<Usuario, UUID> {
    Optional<Usuario> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);

    @Query("SELECT CAST(u.dataCadastro AS date), COUNT(u) FROM Usuario u GROUP BY CAST(u.dataCadastro AS date) ORDER BY CAST(u.dataCadastro AS date) ASC")
    List<Object[]> countUsersPerDay();


}