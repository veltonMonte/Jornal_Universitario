package com.jornal.infrastructure.security;

import com.jornal.domain.entities.Acesso;
import com.jornal.domain.interfaces.IAcessoRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;

@Component
public class AcessoFilter extends OncePerRequestFilter {
    private final IAcessoRepository acessoRepository;

    public AcessoFilter(IAcessoRepository acessoRepository) {
        this.acessoRepository = acessoRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        // Only track page views (GET requests for pages, avoid assets)
        String path = request.getRequestURI();
        if ("GET".equalsIgnoreCase(request.getMethod()) && !path.contains("/assets/") && !path.contains("/static/")) {
            acessoRepository.save(new Acesso(request.getRemoteAddr()));
        }

        filterChain.doFilter(request, response);
    }
}
