 import axios from "axios";
 export const Register = async(formData) => {
    const api = axios.create({
        baseURL: "https://www.mysite.example.co",
        headers: {
            "Content-Type" : "application/json"
        }

    })
}
export const Service = {
  register: async (userData) => {
    const response = await axios.post('/auth/register', userData);
    return response.data;
  },
  
  login: async (credentials) => {
    const response = await axios.post('/auth/login', credentials);
    return response.data;
  }
};
