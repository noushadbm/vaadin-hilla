package com.example.vaadin_hilla.employee;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class EmployeeDataInitializer implements CommandLineRunner {

    private final EmployeeRepository repository;

    public EmployeeDataInitializer(EmployeeRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) {
            return;
        }

        repository.saveAll(List.of(
                new Employee("Ada", "Lovelace", "ada@example.com", "Software Engineer", 95000),
                new Employee("Grace", "Hopper", "grace@example.com", "Engineering Manager", 120000),
                new Employee("Alan", "Turing", "alan@example.com", "Research Scientist", 110000)));
    }
}
