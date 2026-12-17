package com.example.islamic;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class IslamicApplication {
	public static void main(String[] args) {
		SpringApplication.run(IslamicApplication.class, args);
	}
}