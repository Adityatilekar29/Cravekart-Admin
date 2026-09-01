import axios from "axios";
import { API_URL } from "../Helper/url_helper";

export default function AuthUser() {

    const http = axios.create({
        baseURL: API_URL,
        headers: {
            "Content-Type": "application/json"
        },
    });

    http.interceptors.response.use(
        (response) => {
            return response;
        },

        (error) => {

            if (error.response?.status === 401) {

                localStorage.removeItem("admintoken");
                localStorage.removeItem("admin");

                window.location.href = "/login";
            }

            return Promise.reject(error);
        }
    );


    const https = axios.create({
        baseURL: API_URL,
        headers: {
            "Content-Type": "multipart/form-data"
        },
    });


    return {
        http,
        https,
    };
}