package com.example.jobtracker.Controller;

import com.example.jobtracker.Entity.JobApplication;
import com.example.jobtracker.Service.JobApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;

    public JobApplicationController(JobApplicationService jobApplicationService) {
        this.jobApplicationService = jobApplicationService;
    }

    @PostMapping
    public ResponseEntity<JobApplication> createApplication(
            @Valid @RequestBody JobApplication application,
            Authentication authentication) {
        JobApplication created = jobApplicationService.createApplication(authentication.getName(), application);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<Object> getMyApplications(
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize,
            Authentication authentication) {
        return ResponseEntity.ok(
                jobApplicationService.getApplications(authentication.getName(), pageNumber, pageSize));
    }

    @PutMapping("/{id}")
    public ResponseEntity<JobApplication> updateApplication(
            @PathVariable int id,
            @Valid @RequestBody JobApplication updatedApplication,
            Authentication authentication) {
        return ResponseEntity.ok(
                jobApplicationService.updateApplication(authentication.getName(), id, updatedApplication));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<JobApplication> patchApplication(
            @PathVariable int id,
            @RequestBody JobApplication partialApplication,
            Authentication authentication) {
        return ResponseEntity.ok(
                jobApplicationService.patchApplication(authentication.getName(), id, partialApplication));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(
            @PathVariable int id,
            Authentication authentication) {
        jobApplicationService.deleteApplication(authentication.getName(), id);
        return ResponseEntity.noContent().build();
    }
}