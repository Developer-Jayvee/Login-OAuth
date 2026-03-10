import axios from "axios";
import {
    TOKEN_NAME
} from "../constant/index";


const instance = axios.create({
    baseURL:import.meta.env.VITE_BACKEND_API_URL,
    timeout: 10000, // 10 seconds,
    headers:{
        "Content-Type":"application/json"
    }
})

instance.interceptors.request.use( 
    (config) => {
        const token = localStorage.getItem(TOKEN_NAME);
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        console.warn(`Request error. Found in ${error}`);
         return Promise.reject({ message: error.response.data});
    }
)

instance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.warn(`Response error. Found in ${error}`);
        return Promise.reject({ message: error.response.data});
    }
)

export default instance