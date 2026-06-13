import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your actual Firebase config
// Bu bilgileri Firebase Console'da Proje Ayarları (Project Settings) > Genel > Uygulamalarınız kısmından alabilirsiniz.
const firebaseConfig = {
  apiKey: "AIzaSyCEL1rw5gKjbt9IyxZHbU8j8d671TZG3_s",
  authDomain: "clit-7b4fc.firebaseapp.com",
  projectId: "clit-7b4fc",
  storageBucket: "clit-7b4fc.firebasestorage.app",
  messagingSenderId: "19719637753",
  appId: "1:19719637753:web:cb4db63012a5106dd83028",
  measurementId: "G-WFEL615YVF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
