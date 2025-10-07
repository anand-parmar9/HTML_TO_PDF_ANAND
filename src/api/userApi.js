// src/api/userApi.js
import axios from "axios";

// Back-compat: simple user fetch used by pages/UserList.jsx
export async function fetchUsers() {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    return response.data;
  } catch (err) {
    console.error("fetchUsers error:", err);
    return [];
  }
}

// Helper: get auth token from localStorage (adjust key if your app uses a different one)
function getAuthToken() {
  try {
    return "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpYXQiOjE3NTk4MjUzODksImp0aSI6IjhqZTNzTlNSbDZQK3NRV0pranNLN3Nkb2lyME5nSzBITHFma3VWVGtyeUk9IiwibmJmIjoxNzU5ODI1Mzg5LCJleHAiOjE3NTk4MzYxODksImRhdGEiOnsidXNlcl9pZCI6IjcwNzM1IiwiZm5hbWUiOiJuZWVyYWoiLCJsbmFtZSI6InNpbmdoIiwiZW1haWwiOiJkZW1vQHhwcmVzc2JlZXMuY29tIiwicGFzc3dvcmQiOiI0MTcxYzllZmMxNDA0NDE4YjIwMWFiMjI5MTBiYThkOTY4ZDY2Y2RkIiwiY29tcGFueV9uYW1lIjoidGVzdCBwdnQgbHRkIiwicGhvbmUiOiI5Mjg5MzEyMzc0Iiwid2FyZWhvdXNlX25hbWUiOiJ0ZXN0IHB2dCBsdGQiLCJ3YXJlaG91c2Vfbm8iOiIwOTg3NjU0MzIxIiwid2FyZWhvdXNlX2FkZHJlc3MiOiIxMjMgRXhhbXBsZSBTdHJlZXQsIEV4YW1wbGUgQ2l0eSwgRVggMTIzNDUiLCJ3YXJlaG91c2VfY2l0eSI6Imd1cmdvYW4iLCJ3YXJlaG91c2Vfc3RhdGUiOiJoYXJ5YW5hIiwid2FyZWhvdXNlX3BpbmNvZGUiOiIxMjIwMTUifX0.cWKK-418ne5sIbCy-byiMXCnG0RtXc6SmbtjjcR1IkI5sa5sCr6QEL9z5L0M9B-_JchnACTW_YPtqMq5nG-wQQ";
    // return localStorage.getItem("authToken") || localStorage.getItem("token");
  } catch (err) {
    // localStorage may throw in some environments; treat as unauthenticated
    return null;
  }
}

const BASE_URL = "https://stage-wallet-api.xpressbees.com/api/v1/payment";

// Standardized request wrapper that injects Authorization header if token exists
async function request(method, url, data = null) {
  const token = getAuthToken();
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  } else {
    // Optionally: you may want to throw here to force callers to handle auth
    // For now, we'll allow requests without token but log a warning.
    console.warn("No auth token found in localStorage");
  }

  try {
    const response = await axios({ method, url, data, headers });
    return response.data;
  } catch (error) {
    // Normalize error shape for callers
    if (error.response) {
      // Server responded with a status outside 2xx
      const err = new Error(error.response.data?.message || "API Error");
      err.status = error.response.status;
      err.data = error.response.data;
      throw err;
    }
    // Network or other error
    throw new Error(error.message || "Network Error");
  }
}

export const getBankAccounts = async () => {
  return request("get", `${BASE_URL}/list?amount=500&paid=0`);
};

export const addBankAccount = async (data) => {
  return request("post", `${BASE_URL}/create`, data);
};

export const updateBankAccount = async (id, data) => {
  return request("put", `${BASE_URL}/update/${id}`, data);
};
