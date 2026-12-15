


import axios from "axios";

const API_URL = "http://localhost:8080/api";

// Keep login and student registration requests together in one API service.
class LoginService {

    // Authenticate a student or faculty member using the supplied credentials.
    login(credentials) {
        return axios.post(`${API_URL}/login`, credentials);
    }


    // Create a student account through the backend registration endpoint.
    register(studentData) {
        return axios.post(`${API_URL}/register`, studentData);
    }
}

export default new LoginService();
