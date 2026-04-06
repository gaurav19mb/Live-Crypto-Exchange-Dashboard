package com.example.cryptotracker.controller;

import com.example.cryptotracker.service.CryptoApiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/crypto")
public class CryptoController {

    @Autowired
    private CryptoApiService cryptoApiService;

    @GetMapping("/top")
    public ResponseEntity<?> getTop10Cryptos() {
        try {
            return ResponseEntity.ok(cryptoApiService.getTop10Cryptos());
        } catch (HttpClientErrorException.TooManyRequests e) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body("CoinGecko API limit reached. Please wait a minute.");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching crypto data: " + e.getMessage());
        }
    }

    @GetMapping("/history/{id}")
    public ResponseEntity<?> getCryptoHistory(@PathVariable String id, @RequestParam(defaultValue = "30") int days) {
        try {
            return ResponseEntity.ok(cryptoApiService.getCryptoHistory(id, days));
        } catch (HttpClientErrorException.TooManyRequests e) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body("CoinGecko API limit reached. Please wait a minute.");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error fetching crypto history: " + e.getMessage());
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchCrypto(@RequestParam String query) {
        try {
            return ResponseEntity.ok(cryptoApiService.searchCrypto(query));
        } catch (HttpClientErrorException.TooManyRequests e) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body("CoinGecko API limit reached. Please wait a minute.");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error searching crypto: " + e.getMessage());
        }
    }
}
