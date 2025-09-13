import axios from "axios";
import { store } from "../Redux/store";

const Username = "air.yogendra@gmail.com";
const Password = "air.yogendra@gmail.com";


const axiosInstance = axios.create({
  headers: {
    "Content-Type": "multipart/form-data",
    Authorization: "Basic " + btoa(`${Username}:${Password}`),
  },
});
axiosInstance.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.registration?.login?.data?.accessToken;
    if (token) {
      if (!config.params) {
        config.params = {};
      }
     config.params["accessToken"] = JSON.stringify({ token })
    }
// console.log("Axios Request Config:", {
//       url: config.url,
//       method: config.method,
//       headers: config.headers,
//       params: config.params,
//       data: config.data,
//     });
    return config;
  },
  (error) => Promise.reject(error)
);
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Axios Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
