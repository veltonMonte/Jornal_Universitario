package com.jornal.application.services;

import com.jornal.application.Dtos.*;
import com.jornal.domain.entities.PedidoCadastroUniversidade;
import com.jornal.domain.interfaces.*;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminStatsService {
    private final IUniversidadeRepository universidadeRepository;
    private final IUsuarioRepository usuarioRepository;
    private final IArtigoRepository artigoRepository;
    private final IPedidoCadastroRepository pedidoRepository;
    private final IAcessoRepository acessoRepository;

    public AdminStatsService(IUniversidadeRepository universidadeRepository,
                             IUsuarioRepository usuarioRepository,
                             IArtigoRepository artigoRepository,
                             IPedidoCadastroRepository pedidoRepository,
                             IAcessoRepository acessoRepository) {
        this.universidadeRepository = universidadeRepository;
        this.usuarioRepository = usuarioRepository;
        this.artigoRepository = artigoRepository;
        this.pedidoRepository = pedidoRepository;
        this.acessoRepository = acessoRepository;
    }

    public SystemStatsResponse getGlobalStats() {
        return new SystemStatsResponse(
            universidadeRepository.count(),
            usuarioRepository.count(),
            artigoRepository.count(),
            pedidoRepository.findByStatus(PedidoCadastroUniversidade.PedidoStatus.PENDENTE).size(),
            acessoRepository.count()
        );
    }

    public EngagementStatsResponse getEngagementStats() {
        List<StatsDataPoint> userGrowth = usuarioRepository.countUsersPerDay().stream()
            .map(row -> new StatsDataPoint(row[0].toString(), (long) row[1]))
            .collect(Collectors.toList());

        List<StatsDataPoint> articlesPerDay = artigoRepository.countArticlesPerDay().stream()
            .map(row -> new StatsDataPoint(row[0].toString(), (long) row[1]))
            .collect(Collectors.toList());

        List<StatsDataPoint> categoryDistribution = artigoRepository.countArticlesByCategory().stream()
            .map(row -> new StatsDataPoint(row[0].toString(), (long) row[1]))
            .collect(Collectors.toList());

        List<EngagementStatsResponse.EngagementPoint> engagement = artigoRepository.countArticlesByUniversity().stream()
            .map(row -> new EngagementStatsResponse.EngagementPoint(
                row[0] != null ? row[0].toString() : "Desconhecida",
                (long) row[1]
            ))
            .collect(Collectors.toList());

        return new EngagementStatsResponse(engagement, userGrowth, articlesPerDay, categoryDistribution);
    }
}
