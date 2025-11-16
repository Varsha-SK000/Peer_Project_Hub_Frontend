/**
 * ================================================================
 * Firebase Authentication Setup
 * ================================================================
 * 
 * TECH STACK CONSTRAINT: Firebase Authentication
 * 
 * This module initializes Firebase with credentials and exports
 * the auth object for use in authentication flows throughout
 * the React application.
 * 
 * Features:
 * - Email/Password signup and login
 * - Token generation and storage
 * - Auth state management
 * 
 * ================================================================
 */

// Import Firebase functions - Firebase SDK (Authentication)
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJ8tVl5iWo-k0hMHlYvl8oFDnNmPQr-lM",
  authDomain: "blog-app-emc-c0616.firebaseapp.com",
  projectId: "blog-app-emc-c0616",
  storageBucket: "blog-app-emc-c0616.firebasestorage.app",
  messagingSenderId: "224593759576",
  appId: "1:224593759576:web:091108efc8fa071f29692d",
  measurementId: "G-N6G986245H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth object for use in components
// Used by: Login.jsx, Signup.jsx, Nav.jsx, ProjectDetails.jsx, etc.
export const auth = getAuth(app);