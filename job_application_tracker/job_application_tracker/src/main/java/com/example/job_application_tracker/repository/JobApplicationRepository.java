package com.example.job_application_tracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.job_application_tracker.model.JobApplication;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Integer> {
	List<JobApplication> findByCompanyName(String companyName);
	List<JobApplication> findByStatus(String status);

}