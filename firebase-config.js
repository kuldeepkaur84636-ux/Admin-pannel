// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBkY5UDrnkXhLbVQdmthps16MVaJIpTrBg",
  authDomain: "hackpannel.firebaseapp.com",
  databaseURL: "https://hackpannel-default-rtdb.firebaseio.com",
  projectId: "hackpannel",
  storageBucket: "hackpannel.firebasestorage.app",
  messagingSenderId: "1033297973130",
  appId: "1:1033297973130:web:a80285e5bda825494d4273",
  measurementId: "G-838K5NWY3R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };