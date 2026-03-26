package com.biotrack;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class BioTrackApplication {
    public static void main(String[] args) {
        SpringApplication.run(BioTrackApplication.class, args);
    }
}
