package com.example.jobtracker.Service;

import com.example.jobtracker.Entity.ApplicationStatus;
import com.example.jobtracker.Entity.JobApplication;
import com.example.jobtracker.Exceptions.ResourceNotFoundException;
import com.example.jobtracker.Repository.JobApplicationRepository;
import com.example.jobtracker.Repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class JobApplicationServiceImpl implements JobApplicationService {

    private static final int MAX_PAGE_SIZE = 50;

    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;

    public JobApplicationServiceImpl(JobApplicationRepository jobApplicationRepository,
                                     UserRepository userRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.userRepository = userRepository;
    }

    @Override
    public JobApplication createApplication(String username, JobApplication application) {
        application.setId(null);
        application.setUserId(currentUserId(username));
        if (application.getStatus() == null) {
            application.setStatus(ApplicationStatus.APPLIED);
        }
        if (application.getApplied() == null) {
            application.setApplied(true);
        }
        return jobApplicationRepository.save(application);
    }

    @Override
    public Page<JobApplication> getApplications(String username, int pageNumber, int pageSize) {
        int page = Math.max(pageNumber, 0);
        int size = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "id"));
        return jobApplicationRepository.findByUserId(currentUserId(username), pageable);
    }

    @Override
    public JobApplication updateApplication(String username, int id, JobApplication updated) {
        JobApplication existing = findOwned(username, id);

        existing.setCompanyName(updated.getCompanyName());
        existing.setJobTitle(updated.getJobTitle());
        if (updated.getStatus() != null) {
            existing.setStatus(updated.getStatus());
        }
        existing.setNotes(updated.getNotes());
        if (updated.getApplied() != null) {
            existing.setApplied(updated.getApplied());
        }
        return jobApplicationRepository.save(existing);
    }

    @Override
    public JobApplication patchApplication(String username, int id, JobApplication partial) {
        JobApplication existing = findOwned(username, id);

        if (partial.getCompanyName() != null && !partial.getCompanyName().isBlank()) {
            existing.setCompanyName(partial.getCompanyName());
        }
        if (partial.getJobTitle() != null && !partial.getJobTitle().isBlank()) {
            existing.setJobTitle(partial.getJobTitle());
        }
        if (partial.getStatus() != null) {
            existing.setStatus(partial.getStatus());
        }
        if (partial.getNotes() != null) {
            existing.setNotes(partial.getNotes());
        }
        if (partial.getApplied() != null) {
            existing.setApplied(partial.getApplied());
        }
        return jobApplicationRepository.save(existing);
    }

    @Override
    public void deleteApplication(String username, int id) {
        jobApplicationRepository.delete(findOwned(username, id));
    }

    private Integer currentUserId(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username))
                .getId();
    }

    private JobApplication findOwned(String username, int id) {
        Integer userId = currentUserId(username);
        return jobApplicationRepository.findById(id)
                .filter(a -> userId.equals(a.getUserId()))
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
    }
}