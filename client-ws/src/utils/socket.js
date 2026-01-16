import { io } from "socket.io-client";
import { getJwt } from "./session";

const jwt = getJwt();

const socket = io(process.env.REACT_APP_API_URL, { auth: { token: jwt?.token || "" }, autoConnect: true });

export default socket;
