// export const API_BASE = "http://localhost:5000/api";



export const API_BASE =
  process.env.NODE_ENV === "production"
    ? "https://yourdomain.com/api"
    : "http://localhost:5000/api";
