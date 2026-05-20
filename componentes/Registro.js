// Importacion principal de React y hook para manejo de estado
import React, { useState } from 'react';

// Componentes de React Native utilizados en la pantalla de registro
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  StatusBar,
  Image,
} from 'react-native';

// Funcion de Firebase para crear un nuevo usuario con correo y contrasena
import {
  createUserWithEmailAndPassword,
} from 'firebase/auth';

// Funciones de Firestore para crear y guardar documentos en la base de datos
import {
  doc,
  setDoc,
} from 'firebase/firestore';

// Instancias de autenticacion y base de datos desde la configuracion de Firebase
import {
  auth,
  db,
} from '../firebase/firebaseConfig';

// Hook de navegacion para moverse entre pantallas
import {
  useNavigation,
} from '@react-navigation/native';

// Componente principal de la pantalla de registro
export default function Registro() {

  // Estado para el nombre completo del usuario
  const [nombre, setNombre] = useState('');

  // Estado para el correo electronico del usuario
  const [correo, setCorreo] = useState('');

  // Estado para la contrasena del usuario
  const [contrasena, setContrasena] = useState('');

  // Estado para la fecha de nacimiento del usuario
  const [fecha, setFecha] = useState('');

  // Estado para el numero de telefono del usuario
  const [telefono, setTelefono] = useState('');

  // Hook que permite navegar entre pantallas
  const navigation = useNavigation();

  // Variables iniciales para llevar el registro de simulacros ganados y perdidos
  let ganados = 0;
  let perdidos = 0;

  // Funcion principal que maneja el proceso de registro del usuario
  const handleRegistro = async () => {

      // Verifica que todos los campos esten diligenciados antes de continuar
      if (!nombre || !correo || !contrasena || !fecha || !telefono) {
        Alert.alert(
          'Campos incompletos',
          'Por favor completa todos los campos'
        );
        return;
      }

      try {
        // Crea el usuario en Firebase Authentication con correo y contrasena
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          correo,
          contrasena
        );

        // Obtiene el objeto del usuario recien creado
        const user = userCredential.user;

        // Guarda la informacion adicional del usuario en Firestore
        // Se usa el uid del usuario como identificador unico del documento
        await setDoc(
          doc(db, 'usuarios', user.uid),
          {
            uid: user.uid,
            nombre,
            correo,
            fecha,
            telefono,
            ganados,   // Simulacros ganados, inicia en 0
            perdidos,  // Simulacros perdidos, inicia en 0
          }
        );

        // Notifica al usuario que el registro fue exitoso
        Alert.alert(
          'Registro exitoso',
          'Usuario registrado correctamente'
        );

        // Redirige al usuario a la pantalla de inicio de sesion
        navigation.navigate('Login');

      } catch (error) {
        // Muestra el error en caso de que el registro falle
        Alert.alert('Error', error.message);
      }
    };

  return (

    // Contenedor con scroll para que el formulario sea desplazable en pantallas pequenas
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* Configura el estilo de la barra de estado del dispositivo */}
      <StatusBar barStyle="light-content" />

      {/* Seccion superior con imagen, logo y descripcion de la app */}
      <View style={styles.hero}>

        {/* Imagen representativa del vehiculo */}
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/744/744465.png',
          }}
          style={styles.carro}
          resizeMode="contain"
        />

        {/* Nombre de la aplicacion */}
        <Text style={styles.logo}>
          Smart Vial
        </Text>

        {/* Titulo principal de la pantalla */}
        <Text style={styles.heroTitle}>
          Crea tu cuenta
        </Text>

        {/* Descripcion breve de las funcionalidades de la app */}
        <Text style={styles.heroSubtitle}>
          Accede a simulacros,
          documentos y herramientas
          inteligentes de conducción
        </Text>

      </View>

      {/* Tarjeta blanca que contiene el formulario de registro */}
      <View style={styles.card}>

        {/* Campo de nombre completo */}
        <Text style={styles.label}>Nombre completo</Text>
        <TextInput
          placeholder="Ingresa tu nombre"
          placeholderTextColor="#999"
          value={nombre}
          onChangeText={setNombre}
          style={styles.input}
        />

        {/* Campo de correo electronico */}
        <Text style={styles.label}>Correo electrónico</Text>
        <TextInput
          placeholder="ejemplo@gmail.com"
          placeholderTextColor="#999"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"  // Teclado optimizado para correos
          autoCapitalize="none"          // Evita que la primera letra sea mayuscula
          style={styles.input}
        />

        {/* Campo de contrasena con texto oculto */}
        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          placeholder="********"
          placeholderTextColor="#999"
          value={contrasena}
          onChangeText={setContrasena}
          secureTextEntry  // Oculta los caracteres mientras se escribe
          style={styles.input}
        />

        {/* Campo de fecha de nacimiento */}
        <Text style={styles.label}>Fecha de nacimiento</Text>
        <TextInput
          placeholder="DD/MM/AAAA"
          placeholderTextColor="#999"
          value={fecha}
          onChangeText={setFecha}
          style={styles.input}
        />

        {/* Campo de numero de telefono */}
        <Text style={styles.label}>Teléfono</Text>
        <TextInput
          placeholder="3001234567"
          placeholderTextColor="#999"
          value={telefono}
          onChangeText={setTelefono}
          keyboardType="phone-pad"  // Teclado numerico optimizado para telefonos
          style={styles.input}
        />

        {/* Boton principal para enviar el formulario de registro */}
        <TouchableOpacity
          style={styles.boton}
          activeOpacity={0.9}
          onPress={handleRegistro}
        >
          <Text style={styles.botonTexto}>Registrarse</Text>
        </TouchableOpacity>

        {/* Enlace para redirigir al usuario a la pantalla de inicio de sesion */}
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginTexto}>¿Ya tienes cuenta?</Text>
          <Text style={styles.loginTexto2}>Inicia sesión</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>

  );

}

// Definicion de los estilos visuales de todos los componentes de la pantalla
const styles = StyleSheet.create({

  // Contenedor principal con fondo claro
  container: {
    flex: 1,
    backgroundColor: '#f5f8ff',
  },

  // Seccion hero con fondo oscuro y bordes redondeados en la parte inferior
  hero: {
    backgroundColor: '#111827',
    paddingTop: 60,
    paddingBottom: 70,
    paddingHorizontal: 28,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    elevation: 10,
  },

  // Estilo de la imagen del vehiculo en el hero
  carro: {
    width: 170,
    height: 170,
    marginBottom: 10,
  },

  // Estilo del nombre de la aplicacion
  logo: {
    color: '#f4b400',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 10,
  },

  // Estilo del titulo principal del hero
  heroTitle: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '800',
    textAlign: 'center',
  },

  // Estilo del subtitulo descriptivo del hero
  heroSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    marginTop: 12,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
  },

  // Tarjeta blanca del formulario con sombra y bordes redondeados
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 18,
    marginTop: -35,        // Superpone la tarjeta sobre el hero
    borderRadius: 30,
    padding: 24,
    shadowColor: '#304ffe',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    marginBottom: 40,
  },

  // Estilo de las etiquetas de cada campo del formulario
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e2a78',
    marginBottom: 8,
    marginTop: 12,
  },

  // Estilo de los campos de texto del formulario
  input: {
    backgroundColor: '#f8f9ff',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#333',
    borderWidth: 1,
    borderColor: '#eef2ff',
  },

  // Estilo del boton principal de registro
  boton: {
    backgroundColor: '#f4b400',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 28,
    shadowColor: '#f4b400',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },

  // Estilo del texto dentro del boton de registro
  botonTexto: {
    color: '#1e2a78',
    fontSize: 16,
    fontWeight: '800',
  },

  // Estilo del contenedor del enlace de inicio de sesion
  loginBtn: {
    marginTop: 22,
    alignItems: 'center',
  },

  // Estilo del texto descriptivo del enlace de inicio de sesion
  loginTexto: {
    color: '#777',
    fontSize: 14,
  },

  // Estilo del texto resaltado del enlace de inicio de sesion
  loginTexto2: {
    color: '#304ffe',
    fontWeight: '800',
    fontSize: 15,
    marginTop: 4,
  },

});