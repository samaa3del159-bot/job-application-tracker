package com.example.jobtracker.Repository;

import com.example.jobtracker.Entity.JobPosting;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobPostingRepository extends JpaRepository<JobPosting, Integer> {
}