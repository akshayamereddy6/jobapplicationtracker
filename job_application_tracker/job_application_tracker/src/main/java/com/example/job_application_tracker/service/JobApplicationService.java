package com.example.job_application_tracker.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.job_application_tracker.model.JobApplication;
import com.example.job_application_tracker.repository.JobApplicationRepository;

@Service
public class JobApplicationService {

    @Autowired
    private JobApplicationRepository repository;

    // Add Job Application
    public JobApplication addJobApplication(JobApplication jobApplication) {
        return repository.save(jobApplication);
    }

    // Get All Applications
    public List<JobApplication> getAllApplications() {
        return repository.findAll();
    }

    // Get Application By ID
    public JobApplication getApplicationById(int id) {
        return repository.findById(id).orElse(null);
    }

    // Delete Application
    public void deleteApplication(int id) {
        repository.deleteById(id);
    }
    public JobApplication updateApplication(int id, JobApplication jobApplication) {

        JobApplication existing = repository.findById(id).orElse(null);

        if(existing != null) {
            existing.setCompanyName(jobApplication.getCompanyName());
            existing.setJobRole(jobApplication.getJobRole());
            existing.setStatus(jobApplication.getStatus());
            existing.setApplicationDate(jobApplication.getApplicationDate());
            existing.setNotes(jobApplication.getNotes());

            return repository.save(existing);
        }

        return null;
    }
    public List<JobApplication> searchByCompany(String companyName){
        return repository.findByCompanyName(companyName);
    }
    public List<JobApplication> getApplicationsByStatus(String status){
        return repository.findByStatus(status);
    }
}