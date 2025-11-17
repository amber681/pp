import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBhc31Pn9E5xTHFVzDZCD-Af9_hsBhbZXU",
  authDomain: "jyoti-bcf89.firebaseapp.com",
  projectId: "jyoti-bcf89",
  storageBucket: "jyoti-bcf89.firebasestorage.app",
  messagingSenderId: "442796454849",
  appId: "1:442796454849:web:0392337c86f31f5c583540",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export default app;
