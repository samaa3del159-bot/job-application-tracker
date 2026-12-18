package com.example.jobtracker.Entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "job_postings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class JobPosting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "company_name", nullable = false, length = 150)
    private String companyName;

    @Column(name = "job_title", nullable = false, length = 150)
    private String jobTitle;

    @Column(length = 100)
    private String location;

    @Column(name = "job_type", length = 50)
    private String jobType;

    @Column(columnDefinition = "TEXT")
    private String description;
}