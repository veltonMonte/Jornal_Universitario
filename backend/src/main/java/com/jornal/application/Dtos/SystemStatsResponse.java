package com.jornal.application.Dtos;

public class SystemStatsResponse {
    private long totalUniversidades;
    private long totalUsuarios;
    private long totalArtigos;
    private long totalPedidosPendentes;
    private long totalAcessos;

    public SystemStatsResponse(long totalUniversidades, long totalUsuarios, long totalArtigos, long totalPedidosPendentes, long totalAcessos) {
        this.totalUniversidades = totalUniversidades;
        this.totalUsuarios = totalUsuarios;
        this.totalArtigos = totalArtigos;
        this.totalPedidosPendentes = totalPedidosPendentes;
        this.totalAcessos = totalAcessos;
    }

    public long getTotalUniversidades() { return totalUniversidades; }
    public long getTotalUsuarios() { return totalUsuarios; }
    public long getTotalArtigos() { return totalArtigos; }
    public long getTotalPedidosPendentes() { return totalPedidosPendentes; }
    public long getTotalAcessos() { return totalAcessos; }
}
