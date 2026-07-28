// ===== CONFIGURACIÓN DE FIREBASE =====
// RENOMBRAR A firebase_key.json y colocar en la carpeta app/
// O bien usar variables de entorno: REACT_APP_FIREBASE_API_KEY, etc.

const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO_ID",
  storageBucket: "TU_PROYECTO_ID.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

export { firebaseConfig };