// src/config/firebase.js
// Firebase configuration for modular SDK (v9+)
export const firebaseConfig = {
  apiKey: "AIzaSyDraWJs7PuZMzhOupAyOPu8LOOWpbogdB8",
  authDomain: "disproject-3b7a5.firebaseapp.com",
  projectId: "disproject-3b7a5",
  storageBucket: "disproject-3b7a5.firebasestorage.app",
  messagingSenderId: "167305669224",
  appId: "1:167305669224:web:97546c3af130d70c30e9dd",
  measurementId: "G-33P047E1WJ"
};

let app = null;
let auth = null;
let db = null;

async function ensureInitialized() {
  if (app) return { app, auth, db };

  // ✅ Import only needed modular functions
  const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js');
  const { getAuth, setPersistence, browserSessionPersistence } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js');
  const { getFirestore } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');

  // ✅ Initialize app
  app = initializeApp(firebaseConfig);

  // ✅ Get auth and set persistence
  auth = getAuth(app);
  await setPersistence(auth, browserSessionPersistence);

  // ✅ Get Firestore
  db = getFirestore(app);

  return { app, auth, db };
}

export async function initializeFirebase() {
  return await ensureInitialized();
}

export async function getAuthInstance() {
  const { auth: authInstance } = await ensureInitialized();
  return authInstance;
}

export async function getDbInstance() {
  const { db: dbInstance } = await ensureInitialized();
  return dbInstance;
}