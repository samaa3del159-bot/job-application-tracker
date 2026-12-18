package com.example.jobtracker.Repository;

import com.example.jobtracker.Entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyRepository extends JpaRepository<Company, Integer> {
}