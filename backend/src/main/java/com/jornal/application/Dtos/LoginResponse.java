package com.jornal.application.Dtos;

import com.jornal.domain.valueobjects.Role;

import lombok.Getter;

@Getter
public class LoginResponse {
    private String token;
    private String usuarioId;
    private String nome;
    private String email;
    private String role;
    private String universidadeId;
    private String universidadeSigla;
    private String universidadeCor;

    public LoginResponse(String token, String usuarioId, String nome, String email, Role role, String universidadeId, String universidadeSigla, String universidadeCor) {
        this.token = token;
        this.usuarioId = usuarioId;
        this.nome = nome;
        this.email = email;
        this.role = role.name();
        this.universidadeId = universidadeId;
        this.universidadeSigla = universidadeSigla;
        this.universidadeCor = universidadeCor;
    }
}