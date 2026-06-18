package com.hldp.backend.controller;

import com.hldp.backend.entity.MenuItem;
import com.hldp.backend.security.UserDetailsImpl;
import com.hldp.backend.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/ai")
public class AIController {

    @Autowired
    private AIService aiService;

    @GetMapping("/recommendations")
    public ResponseEntity<List<MenuItem>> getRecommendations(Authentication authentication) {
        if (authentication == null) {
            return ResponseEntity.ok(aiService.getPopularItems());
        }
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(aiService.getPersonalizedRecommendations(userDetails.getId()));
    }

    @GetMapping("/popular")
    public ResponseEntity<List<MenuItem>> getPopular() {
        return ResponseEntity.ok(aiService.getPopularItems());
    }

    @GetMapping("/search-suggestions")
    public ResponseEntity<List<MenuItem>> getSearchSuggestions(@RequestParam String query) {
        return ResponseEntity.ok(aiService.getSmartSuggestions(query));
    }
}
