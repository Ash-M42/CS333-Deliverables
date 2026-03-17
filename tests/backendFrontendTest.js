import axios from "axios";
import { io } from "socket.io-client";
import { wrapper } from "axios-cookiejar-support";
import { CookieJar } from "tough-cookie";

const SERVER_URL = "https://pretorial-portliest-vertie.ngrok-free.dev";

const jar = new CookieJar();

const api = wrapper(axios.create({
  baseURL: SERVER_URL,
  jar,
  withCredentials: true,
  headers: {
    "ngrok-skip-browser-warning": "true"
  }
}));

let userA = {
  email: `testA@mail.com`,
  password: "1234"
};

let userB = {
  email: `testB@mail.com`,
  password: "1234"
};

let userAId;
let userBId;

async function runTests() {

  console.log("Starting Chat App Tests\n");

  try {
    // LOGIN
    await api.post("/api/auth/login", userA);
    console.log("✓ Login User A");

    // UPDATE PROFILE
    /*await api.post("/api/auth/update-profile", {
      firstName: "Testing",
      lastName: "yup",
      color: "#00ff00"
    });
    console.log("✓ Update Profile");*/

    // USER INFO
    const userInfo = await api.get("/api/auth/userinfo");
    console.log("✓ Get User Info", userInfo.data.email);

    // SEARCH CONTACTS
    const search = await api.post("/api/contacts/search", {
      searchTerm: "test"
    });
    console.log("✓ Search Contacts", search.data.contacts.length);

    // GET ALL CONTACTS
    const contacts = await api.get("/api/contacts/all-contacts");
    console.log("✓ Get All Contacts", contacts.data.contacts.length);

    // SOCKET CONNECTION
    const socket = io(SERVER_URL, {
      withCredentials: true,
      extraHeaders: {
        "ngrok-skip-browser-warning": "true"
      }
    });

    socket.on("connect", () => {
      console.log("✓ Socket Connected");
    });

    // SEND MESSAGE
    socket.emit("sendMessage", {
      sender: userAId,
      recipient: userBId,
      content: "Hello from automated test",
      messageType: "text"
    });

    console.log("✓ Sent Socket Message");

    await new Promise(r => setTimeout(r, 2000));

    // LOGOUT
    await api.post("/api/auth/logout");
    console.log("✓ Logout");

    console.log("\nAll Tests Completed");

  } catch (err) {
    console.error("❌ Test Failed:", err.response?.data || err.message);
  }

}

runTests();