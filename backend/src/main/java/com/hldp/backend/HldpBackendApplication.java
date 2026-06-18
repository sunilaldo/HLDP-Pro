package com.hldp.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class HldpBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(HldpBackendApplication.class, args);
	}

}
