package com.example.cryptotracker.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.web.client.HttpClientErrorException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class CryptoApiService {
    private static final Logger logger = LoggerFactory.getLogger(CryptoApiService.class);
    private final RestTemplate restTemplate;
    private final String BASE_URL = "https://api.coingecko.com/api/v3";

    public CryptoApiService() {
        this.restTemplate = new RestTemplate();
    }

    @Cacheable("top-cryptos")
    public Object getTop10Cryptos() {
        try {
            logger.info("Fetching top 10 cryptos from API");
            String url = BASE_URL + "/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";
            return restTemplate.getForObject(url, Object.class);
        } catch (HttpClientErrorException.TooManyRequests e) {
            logger.error("Rate limit hit for top 10 cryptos: {}", e.getMessage());
            throw e;
        } catch (Exception e) {
            logger.error("Error fetching top 10 cryptos: {}", e.getMessage());
            throw e;
        }
    }

    @Cacheable("crypto-history")
    public Object getCryptoHistory(String id, int days) {
        try {
            logger.info("Fetching crypto history for {} from API", id);
            String url = BASE_URL + "/coins/" + id + "/market_chart?vs_currency=usd&days=" + days;
            return restTemplate.getForObject(url, Object.class);
        } catch (HttpClientErrorException.TooManyRequests e) {
            logger.error("Rate limit hit for {} history: {}", id, e.getMessage());
            throw e;
        } catch (Exception e) {
            logger.error("Error fetching {} history: {}", id, e.getMessage());
            throw e;
        }
    }

    public Object searchCrypto(String query) {
        try {
            String url = BASE_URL + "/search?query=" + query;
            return restTemplate.getForObject(url, Object.class);
        } catch (HttpClientErrorException.TooManyRequests e) {
            logger.error("Rate limit hit for search query '{}': {}", query, e.getMessage());
            throw e;
        } catch (Exception e) {
            logger.error("Error searching crypto for query '{}': {}", query, e.getMessage());
            throw e;
        }
    }
}
