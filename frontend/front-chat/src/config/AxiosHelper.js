import axios from "axios";
export const baseURL = "http://localhost:8080"; // your Spring Boot backend URL

export const httpClient = axios.create({
  baseURL: baseURL,
});