// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Configuración del proyecto Firebase 
const firebaseConfig = {
  apiKey: "AIzaSyCzm-nmroFY2d1B51FbktbhAeXkujZ4-z4",
  authDomain: "fir-realtime-react-nativ-b5033.firebaseapp.com",
  databaseURL: "https://fir-realtime-react-nativ-b5033-default-rtdb.firebaseio.com/",
  projectId: "fir-realtime-react-nativ-b5033",
  storageBucket: "fir-realtime-react-nativ-b5033.appspot.com",
  messagingSenderId: "113144060136",
  appId: "1:113144060136:web:fb31cfd72cce52901f115d",
};

// Inicializa Firebase y exporta la base de datos
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
