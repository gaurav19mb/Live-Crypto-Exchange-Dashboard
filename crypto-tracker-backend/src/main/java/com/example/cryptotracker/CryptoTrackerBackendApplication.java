package com.example.cryptotracker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@EnableCaching
@SpringBootApplication
public class CryptoTrackerBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(CryptoTrackerBackendApplication.class, args);
	}

}
