package com.jornal.domain.entities;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "acessos")
public class Acesso {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private LocalDateTime dataAcesso;

    @Column
    private String ipAddress;

    public Acesso() {
        this.dataAcesso = LocalDateTime.now();
    }

    public Acesso(String ipAddress) {
        this();
        this.ipAddress = ipAddress;
    }

    public UUID getId() { return id; }
    public LocalDateTime getDataAcesso() { return dataAcesso; }
    public String getIpAddress() { return ipAddress; }
}
