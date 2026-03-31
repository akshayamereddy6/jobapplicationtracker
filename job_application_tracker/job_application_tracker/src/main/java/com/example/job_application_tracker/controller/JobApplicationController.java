package com.example.job_application_tracker.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.job_application_tracker.model.JobApplication;
import com.example.job_application_tracker.service.JobApplicationService;

@RestController
@RequestMapping("/jobs")
public class JobApplicationController {

    @Autowired
    private JobApplicationService service;

    // Add Job Application
    @PostMapping
    public JobApplication addJob(@RequestBody JobApplication jobApplication) {
        return service.addJobApplication(jobApplication);
    }

    // Get All Applications
    @GetMapping
    public List<JobApplication> getAllJobs() {
        return service.getAllApplications();
    }

    // Get Application By ID
    @GetMapping("/{id}")
    public JobApplication getJobById(@PathVariable int id) {
        return service.getApplicationById(id);
    }

    // Delete Application
    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable int id) {
        service.deleteApplication(id);
        return "Job Application Deleted Successfully";
    }
    @PutMapping("/{id}")
    public JobApplication updateJob(@PathVariable int id, @RequestBody JobApplication jobApplication) {
        return service.updateApplication(id, jobApplication);
    }
    @GetMapping("/search/{company}")
    public List<JobApplication> searchByCompany(@PathVariable String company){
        return service.searchByCompany(company);
    }
    @GetMapping("/status/{status}")
    public List<JobApplication> getByStatus(@PathVariable String status){
        return service.getApplicationsByStatus(status);
    }
    }
