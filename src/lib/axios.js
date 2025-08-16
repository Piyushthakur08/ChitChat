import axios from 'axios'
 export const axiosInstance = axios.create({
 
    baseURL: "https://chitchat-backend-alfu.onrender.com/api",
    withCredentials:true,
 })
