package com.example.vaadin_hilla.employee;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.vaadin.flow.server.auth.AnonymousAllowed;
import com.vaadin.hilla.BrowserCallable;

@Service
@BrowserCallable
@AnonymousAllowed
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public List<Employee> listEmployees() {
        return repository.findAll(Sort.by("lastName", "firstName"));
    }

    public Employee addEmployee(Employee employee) {
        employee.setId(null);
        return repository.save(employee);
    }

    public Employee updateEmployee(Employee employee) {
        if (employee.getId() == null || !repository.existsById(employee.getId())) {
            throw new IllegalArgumentException("Employee not found: " + employee.getId());
        }
        return repository.save(employee);
    }

    public void deleteEmployee(long id) {
        repository.deleteById(id);
    }
}
