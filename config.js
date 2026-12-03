// Replace this whole block with the firebaseConfig shown in your Firebase console.
// Keep the "window." at the start.

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const window.firebaseConfig = {
  apiKey: "AIzaSyD6wL5iD6sua-GthD3qcQIuXC3JkjuUCFM",
  authDomain: "when-are-you-available.firebaseapp.com",
  projectId: "when-are-you-available",
  appId: "1:266476049886:web:c99c9f749b2e3b669cb94f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
