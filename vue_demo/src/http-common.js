


import axios from "axios";

// Shared Axios client for requests to the Spring Boot API.
export default axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-type": "application/json",
  },
});
