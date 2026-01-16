import axios from "axios";
import { getJwt } from "../utils/session";

const jwt = getJwt();

const apiHandler = axios.create({
 baseURL: process.env.REACT_APP_API_URL,
 headers: {
  "Content-type": "application/json",
  Authorization: `Bearer ${jwt?.token || ""}`,
 },
});

export default apiHandler;
