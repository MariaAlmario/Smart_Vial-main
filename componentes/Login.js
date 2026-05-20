// Importacion de React y hook para manejo de estado
import React, { useState } from 'react';

// Componentes de React Native utilizados en la pantalla de inicio de sesion
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';

// Funcion de Firebase para autenticar al usuario con correo y contrasena
import { signInWithEmailAndPassword } from 'firebase/auth';

// Instancia de autenticacion desde la configuracion de Firebase
import { auth } from '../firebase/firebaseConfig';

// Hook de navegacion para moverse entre pantallas
import { useNavigation } from '@react-navigation/native';

// Componente principal de la pantalla de inicio de sesion
export default function Login() {

  // Estado para el correo electronico ingresado por el usuario
  const [correo, setCorreo] = useState('');

  // Estado para la contrasena ingresada por el usuario
  const [contrasena, setContrasena] = useState('');

  // Hook que permite navegar entre pantallas
  const navigation = useNavigation();

  // Funcion que maneja el proceso de inicio de sesion
  const handleLogin = async () => {
    try {
      // Intenta autenticar al usuario con las credenciales ingresadas
      // Si es exitoso, el listener de onAuthStateChanged en App.js detecta el cambio
      // y redirige automaticamente al flujo de usuario autenticado
      await signInWithEmailAndPassword(auth, correo, contrasena);

    } catch (error) {
      // Muestra un mensaje de error si las credenciales son incorrectas
      Alert.alert('Error', 'Correo o contraseña incorrectos');
    }
  };

  return (

    // Contenedor con scroll que permite desplazamiento en pantallas pequenas
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* Configura el estilo de la barra de estado del dispositivo */}
      <StatusBar barStyle="light-content" />

      {/* Seccion superior con imagen, nombre y eslogan de la aplicacion */}
      <View style={styles.topSection}>

        {/* Imagen representativa del vehiculo */}
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/744/744465.png',
          }}
          style={styles.carro}
          resizeMode="contain"
        />

        {/* Nombre de la aplicacion */}
        <Text style={styles.titulo}>Smart Vial</Text>

        {/* Eslogan de la aplicacion */}
        <Text style={styles.subtitulo}>Tu mano derecha en la vía</Text>

      </View>

      {/* Tarjeta blanca que contiene el formulario de inicio de sesion */}
      <View style={styles.formContainer}>

        {/* Titulo del formulario */}
        <Text style={styles.formTitle}>Iniciar Sesión</Text>

        {/* Campo de texto para el correo electronico */}
        <TextInput
          placeholder="Correo electrónico"
          placeholderTextColor="#8b8b8b"
          value={correo}
          onChangeText={setCorreo}
          style={styles.input}
          autoCapitalize="none"       // Evita que la primera letra sea mayuscula
          keyboardType="email-address" // Teclado optimizado para correos electronicos
        />

        {/* Campo de texto para la contrasena con caracteres ocultos */}
        <TextInput
          placeholder="Contraseña"
          placeholderTextColor="#8b8b8b"
          value={contrasena}
          onChangeText={setContrasena}
          style={styles.input}
          secureTextEntry  // Oculta los caracteres mientras se escribe
        />

        {/* Boton principal para iniciar sesion */}
        <TouchableOpacity
          style={styles.boton}
          activeOpacity={0.85}
          onPress={handleLogin}
        >
          <Text style={styles.botonTexto}>INGRESAR</Text>
        </TouchableOpacity>

        {/* Enlace para redirigir al usuario a la pantalla de registro */}
        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => navigation.navigate('Registro')}
        >
          <Text style={styles.link}>¿No tienes cuenta? Regístrate</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

// Definicion de los estilos visuales de todos los componentes de la pantalla
const styles = StyleSheet.create({

  // Contenedor principal que ocupa toda la pantalla con fondo claro
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f8ff',
  },

  // Seccion superior con fondo oscuro, imagen y textos de presentacion
  topSection: {
    backgroundColor: '#111827',
    paddingTop: 70,
    paddingBottom: 55,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 10,
  },

  // Estilo de la imagen del vehiculo en la seccion superior
  carro: {
    width: 170,
    height: 170,
    marginBottom: 15,
  },

  // Estilo del nombre de la aplicacion
  titulo: {
    fontSize: 34,
    fontWeight: '800',
    color: '#ffffff',
  },

  // Estilo del eslogan debajo del nombre
  subtitulo: {
    fontSize: 15,
    color: '#d1d5db',
    marginTop: 6,
  },

  // Tarjeta blanca del formulario con sombra y bordes redondeados
  formContainer: {
    flex: 1,
    marginTop: -25,        // Superpone la tarjeta sobre la seccion superior
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 25,
    shadowColor: '#304ffe',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },

  // Estilo del titulo del formulario
  formTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1e2a78',
    marginBottom: 25,
    textAlign: 'center',
  },

  // Estilo compartido de los campos de texto del formulario
  input: {
    backgroundColor: '#f8f9ff',
    borderWidth: 1,
    borderColor: '#dbe3ff',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 16,
    fontSize: 15,
    color: '#333',
  },

  // Estilo del boton principal de inicio de sesion
  boton: {
    backgroundColor: '#f4b400',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#f4b400',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },

  // Estilo del texto dentro del boton de inicio de sesion
  botonTexto: {
    color: '#1e2a78',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,  // Espaciado entre letras para mejor legibilidad
  },

  // Contenedor del enlace de registro
  linkContainer: {
    marginTop: 24,
    alignItems: 'center',
  },

  // Estilo del texto del enlace para ir a la pantalla de registro
  link: {
    color: '#304ffe',
    fontWeight: '700',
    fontSize: 14,
  },

});