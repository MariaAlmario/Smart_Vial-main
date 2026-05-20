import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Importacion de Firestore como base de datos principal
import { getFirestore } from 'firebase/firestore';

// Importacion de Firebase Storage para manejo de archivos
import { getStorage } from "firebase/storage";

// Utilidad de React Native para detectar la plataforma del dispositivo
import { Platform } from 'react-native';

// Almacenamiento local persistente para React Native
// Permite mantener la sesion del usuario aunque se cierre la app
import AsyncStorage from '@react-native-async-storage/async-storage';

// Inicializacion de autenticacion con soporte de persistencia para React Native
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';

// Objeto de configuracion con las credenciales del proyecto en Firebase
// Estos datos conectan la app con el proyecto especifico en la consola de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDlXmsCJJLuk4O-99l5IiBPotIAGZDHuww",
  authDomain: "smartvial-32464.firebaseapp.com",
  projectId: "smartvial-32464",
  storageBucket: "smartvial-32464.firebasestorage.app",
  messagingSenderId: "106338022623",
  appId: "1:106338022623:web:c06ac3fdd702cb9680256a"
};

// Inicializa la aplicacion de Firebase con la configuracion definida
const app = initializeApp(firebaseConfig);

// Variable de autenticacion que se asignara segun la plataforma detectada
let auth;

// Configuracion de autenticacion diferenciada segun la plataforma
// Esto es necesario porque web y React Native manejan la persistencia de sesion de forma diferente
if (Platform.OS === 'web') {
  // En web se usa la autenticacion estandar de Firebase sin configuracion adicional
  auth = getAuth(app);
} else {
  // En dispositivos moviles se inicializa con persistencia usando AsyncStorage
  // Esto permite que la sesion del usuario se mantenga al cerrar y abrir la app
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
}

// Instancia de la base de datos Firestore vinculada a la app inicializada
const db = getFirestore(app);

// Instancia de Firebase Storage para subir y obtener archivos como imagenes o documentos
export const storage = getStorage(app);

// Exportacion de autenticacion y base de datos para usarlos en otros archivos del proyecto
export { auth, db };