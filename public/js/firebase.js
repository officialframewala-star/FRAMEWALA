import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyBNc0hxxKNxxuAcKpevZeBwuBCRGlwFxGA",
  authDomain: "framewala-1d5ba.firebaseapp.com",
  projectId: "framewala-1d5ba",
  storageBucket: "framewala-1d5ba.firebasestorage.app",
  messagingSenderId: "283314395186",
  appId: "1:283314395186:web:e60b7067932f99d472042b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
