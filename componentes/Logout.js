// Importacion de React y el hook useEffect para ejecutar acciones al montar el componente
import React, { useEffect } from 'react';

// Componentes de React Native para mostrar la pantalla de carga mientras se cierra sesion
import { View, ActivityIndicator } from 'react-native';

// Funcion de Firebase para cerrar la sesion del usuario autenticado
import { signOut } from 'firebase/auth';

// Instancia de autenticacion desde la configuracion de Firebase
import { auth } from '../firebase/firebaseConfig';

// Componente que cierra la sesion del usuario automaticamente al ser montado
export default function Logout() {

  useEffect(() => {
    // Cierra la sesion del usuario en Firebase al momento de entrar a esta pantalla
    // Una vez cerrada la sesion, la app redirige automaticamente al flujo de login
    // gracias al listener de onAuthStateChanged configurado en App.js
    signOut(auth);
  }, []); // El arreglo vacio indica que solo se ejecuta una vez al montar el componente

  return (
    // Mientras se procesa el cierre de sesion se muestra un indicador de carga centrado
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}