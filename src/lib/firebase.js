import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Hardcoded Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzJmMbQovZvpS2Y8Nu6jxHQtPxd01U8_k",
  authDomain: "mirai-2a0da.firebaseapp.com",
  projectId: "mirai-2a0da",
  storageBucket: "mirai-2a0da.appspot.com",
  messagingSenderId: "43516446588",
  appId: "1:43516446588:web:34b55cd55e0ecb8974c6f9"
};

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase:', error);
  throw error;
}

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

console.log('Firebase services initialized');

export { auth, db };
export default app;