package com.jornal.application.Dtos;

import java.util.List;

public record EngagementStatsResponse(
    List<EngagementPoint> engagement,
    List<StatsDataPoint> userGrowth,
    List<StatsDataPoint> articlesPerDay,
    List<StatsDataPoint> categoryDistribution
) {
    public record EngagementPoint(String universidadeNome, long count) {}
}
