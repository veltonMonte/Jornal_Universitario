package com.jornal.domain.events;

public class ArtigoPublicadoEvent {

    private String artigoId;
    private String titulo;
    private String usuarioEmail;
    private String ocorridoEm;

    public ArtigoPublicadoEvent() {
        // Construtor padrão necessário para desserialização
    }

    public ArtigoPublicadoEvent(String artigoId, String titulo, String usuarioEmail) {
        this.artigoId = artigoId;
        this.titulo = titulo;
        this.usuarioEmail = usuarioEmail;
        this.ocorridoEm = java.time.LocalDateTime.now().toString();
    }

    public String getArtigoId() {
        return artigoId;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getUsuarioEmail() {
        return usuarioEmail;
    }

    public String getOcorridoEm() {
        return ocorridoEm;
    }
}