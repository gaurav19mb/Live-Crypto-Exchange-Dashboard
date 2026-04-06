package com.example.cryptotracker.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
@Entity
@Table(name = "portfolio_items")
public class PortfolioItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String coinId; // Use coinId from CoinGecko e.g., "bitcoin"

    @Column(nullable = false)
    private String symbol;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, precision = 18, scale = 8)
    private BigDecimal amountOwned;

    @Column(nullable = false, precision = 18, scale = 2)
    private BigDecimal buyPrice; // Average buy price per coin
}
