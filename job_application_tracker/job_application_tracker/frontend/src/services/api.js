import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/jobs';

export const getJobs = async () => {
    const response = await axios.get(API_BASE_URL);
    return response.data;
};

export const getJobById = async (id) => {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
};

export const addJob = async (jobData) => {
    const response = await axios.post(API_BASE_URL, jobData);
    return response.data;
};

export const updateJob = async (id, jobData) => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, jobData);
    return response.data;
};

export const deleteJob = async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/${id}`);
    return response.data;
};

export const searchJobsByCompany = async (company) => {
    const response = await axios.get(`${API_BASE_URL}/search/${company}`);
    return response.data;
};

export const getJobsByStatus = async (status) => {
    const response = await axios.get(`${API_BASE_URL}/status/${status}`);
    return response.data;
};
