// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6JP73OdheKpuluxtJ2gEpkwor1NEbRBU",
  authDomain: "vonn-f269a.firebaseapp.com",
  projectId: "vonn-f269a",
  storageBucket: "vonn-f269a.firebasestorage.app",
  messagingSenderId: "445589042306",
  appId: "1:445589042306:web:299fc0c0b9d9eca560b09b",
  measurementId: "G-6F3JQEPEDJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);