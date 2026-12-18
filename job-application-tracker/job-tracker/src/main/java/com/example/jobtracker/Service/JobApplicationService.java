package com.example.jobtracker.Service;

import com.example.jobtracker.Entity.JobApplication;
import org.springframework.data.domain.Page;

public interface JobApplicationService {

    JobApplication createApplication(String username, JobApplication application);

    Page<JobApplication> getApplications(String username, int pageNumber, int pageSize);

    JobApplication updateApplication(String username, int id, JobApplication updatedApplication);

    JobApplication patchApplication(String username, int id, JobApplication partialApplication);

    void deleteApplication(String username, int id);
}

