import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB4uKIOjNEcJR1dXvEdC0c03yz6hJsXU9M",
  authDomain: "register-aca23.firebaseapp.com",
  projectId: "register-aca23",
  storageBucket: "register-aca23.firebasestorage.app",
  messagingSenderId: "908930375653",
  appId: "1:908930375653:web:a175a910e07ece6abd590c",
  measurementId: "G-PQ9DYDPWV3"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;