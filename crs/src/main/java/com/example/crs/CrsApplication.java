package com.example.crs;

import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.example.crs.model.Course;
import com.example.crs.model.CourseRepository;





@SpringBootApplication
public class CrsApplication {

	// Start the Spring Boot application and its embedded web server.
	public static void main(String[] args) {
		SpringApplication.run(CrsApplication.class, args);
	}


	// Seed sample courses at startup, then print the current course list.
	@Bean
	ApplicationRunner init(CourseRepository repository) {
		//lambda 
		return args -> {

			repository.save(new Course("CSIS2175", "ADVANCED INTEGRATED SOFTWARE DEVELOPMENT"));
			repository.save(new Course("CSIS3275", "SOFTWARE ENGINEERING"));
			repository.save(new Course("CSIS1190", "EXCEL FOR BUSINESS"));
			repository.findAll().forEach(System.out::println);
		};
	}

}

