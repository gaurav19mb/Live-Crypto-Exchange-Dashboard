package com.example.cryptotracker.controller;

import com.example.cryptotracker.model.PortfolioItem;
import com.example.cryptotracker.model.User;
import com.example.cryptotracker.repository.PortfolioRepository;
import com.example.cryptotracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/portfolio")
public class PortfolioController {

    @Autowired
    private PortfolioRepository portfolioRepository;

    @Autowired
    private UserRepository userRepository;

    private User getAuthenticatedUser() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof UserDetails) {
            String username = ((UserDetails) principal).getUsername();
            return userRepository.findByUsername(username).orElse(null);
        }
        return null;
    }

    @GetMapping
    public ResponseEntity<?> getPortfolio() {
        User user = getAuthenticatedUser();
        if (user == null) return ResponseEntity.status(401).build();

        List<PortfolioItem> items = portfolioRepository.findByUserId(user.getId());
        return ResponseEntity.ok(items);
    }

    @PostMapping
    public ResponseEntity<?> addPortfolioItem(@RequestBody PortfolioItem itemRequest) {
        User user = getAuthenticatedUser();
        if (user == null) return ResponseEntity.status(401).build();

        itemRequest.setUser(user);
        PortfolioItem savedItem = portfolioRepository.save(itemRequest);
        return ResponseEntity.ok(savedItem);
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<?> removePortfolioItem(@PathVariable Long id) {
        User user = getAuthenticatedUser();
        if (user == null) return ResponseEntity.status(401).build();

        portfolioRepository.deleteByIdAndUserId(id, user.getId());
        return ResponseEntity.ok(Map.of("message", "Item removed successfully"));
    }
}
