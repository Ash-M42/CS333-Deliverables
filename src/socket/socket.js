import { io } from "socket.io-client";

const SERVER_URL = "https://pretorial-portliest-vertie.ngrok-free.dev";

export const socket = io(SERVER_URL, {
  withCredentials: true,
  autoConnect: true,
  transports: ["websocket"],
  extraHeaders: {
    "ngrok-skip-browser-warning": "true",
  },
});