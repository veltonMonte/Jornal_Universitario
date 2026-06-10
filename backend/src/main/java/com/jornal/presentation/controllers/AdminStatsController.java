package com.jornal.presentation.controllers;

import com.jornal.application.Dtos.EngagementStatsResponse;
import com.jornal.application.Dtos.SystemStatsResponse;
import com.jornal.application.services.AdminStatsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/stats")
public class AdminStatsController {

    private final AdminStatsService adminStatsService;

    public AdminStatsController(AdminStatsService adminStatsService) {
        this.adminStatsService = adminStatsService;
    }

    @GetMapping
    public ResponseEntity<SystemStatsResponse> getGlobalStats() {
        return ResponseEntity.ok(adminStatsService.getGlobalStats());
    }

    @GetMapping("/engagement")
    public ResponseEntity<EngagementStatsResponse> getEngagementStats() {
        return ResponseEntity.ok(adminStatsService.getEngagementStats());
    }
}
