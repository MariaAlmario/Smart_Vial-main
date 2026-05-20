// Importacion de React y hooks para manejo de estado y efectos secundarios
import React, { useEffect, useState } from "react";

// Componentes de React Native utilizados en la pantalla de perfil
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";

// Libreria para seleccionar imagenes desde la galeria del dispositivo
import * as ImagePicker from "expo-image-picker";

// Instancia de autenticacion para obtener el usuario activo
import { auth } from "../firebase/firebaseConfig";

// Funciones de Firestore para leer y actualizar documentos
import { doc, getDoc, updateDoc } from "firebase/firestore";

// Funciones de Firebase Storage para subir imagenes y obtener su URL
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Instancias de base de datos y almacenamiento desde la configuracion de Firebase
import { db, storage } from "../firebase/firebaseConfig";

// Componente principal de la pantalla de perfil
export default function Perfil() {

  // Estado para el nombre del usuario
  const [nombre, setNombre] = useState("");

  // Estado para la fecha de nacimiento del usuario
  const [fecha, setFecha] = useState("");

  // Estado para el telefono del usuario
  const [telefono, setTelefono] = useState("");

  // Estado para la URL de la foto de perfil del usuario
  const [foto, setFoto] = useState("");

  // Estado que controla si los datos aun estan siendo cargados
  const [cargando, setCargando] = useState(true);

  // Obtiene el identificador unico del usuario autenticado actualmente
  const uid = auth.currentUser?.uid;

  // Efecto que se ejecuta al montar el componente para cargar los datos del usuario
  useEffect(() => {

    // Si no hay usuario autenticado, no hace nada
    if (!uid) return;

    const traerDatos = async () => {
      try {
        // Referencia al documento del usuario en Firestore
        const docRef = doc(db, "usuarios", uid);

        // Obtiene el documento del usuario desde Firestore
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          // Carga cada campo del perfil en su estado correspondiente
          setNombre(data.nombre || "");
          setFecha(data.fecha || "");
          setTelefono(data.telefono || "");
          setFoto(data.foto || "");

        } else {
          Alert.alert("Usuario no encontrado");
        }

      } catch (error) {
        console.log(error);

      } finally {
        // Indica que la carga de datos ha finalizado independientemente del resultado
        setCargando(false);
      }
    };

    traerDatos();

  }, [uid]);

  // Funcion para solicitar permiso y seleccionar una imagen desde la galeria
  const seleccionarImagen = async () => {

    // Solicita permiso para acceder a la galeria de imagenes del dispositivo
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permiso.granted) {
      Alert.alert("Debes permitir acceso a la galería");
      return;
    }

    // Abre la galeria para que el usuario seleccione una imagen
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,   // Permite recortar la imagen antes de seleccionarla
      aspect: [1, 1],        // Fuerza proporcion cuadrada para la foto de perfil
      quality: 0.7,          // Comprime la imagen al 70% para reducir el peso del archivo
    });

    if (!resultado.canceled) {
      // Guarda la ruta local de la imagen seleccionada
      setFoto(resultado.assets[0].uri);
    }
  };

  // Funcion para actualizar los datos del perfil en Firestore y subir la foto si cambio
  const actualizarDatos = async () => {
    try {
      let fotoURL = foto;

      // Si la foto es una ruta local (empieza con "file"), la sube a Firebase Storage
      if (foto && foto.startsWith("file")) {

        // Convierte la imagen local a formato blob para poder subirla
        const response = await fetch(foto);
        const blob = await response.blob();

        // Crea una referencia en Storage con el uid del usuario como nombre del archivo
        const storageRef = ref(storage, `perfiles/${uid}.jpg`);

        // Sube el archivo a Firebase Storage
        await uploadBytes(storageRef, blob);

        // Obtiene la URL publica de la imagen ya subida
        fotoURL = await getDownloadURL(storageRef);
      }

      // Referencia al documento del usuario en Firestore
      const docRef = doc(db, "usuarios", uid);

      // Actualiza los campos del perfil en Firestore con los nuevos valores
      await updateDoc(docRef, {
        nombre,
        fecha,
        telefono,
        foto: fotoURL,  // Guarda la URL publica de la imagen en Firestore
      });

      Alert.alert("Perfil actualizado");

    } catch (error) {
      console.log(error);
      Alert.alert("Error al actualizar");
    }
  };

  // Muestra un indicador de carga mientras se obtienen los datos del usuario
  if (cargando) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color="#304ffe" />
      </View>
    );
  }

  return (

    // Contenedor seguro que respeta las areas del sistema operativo
    <SafeAreaView style={styles.safeArea}>

      {/* Configura el estilo de la barra de estado del dispositivo */}
      <StatusBar barStyle="light-content" />

      {/* Contenedor con scroll para pantallas pequenas */}
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* Seccion hero con imagen de fondo y titulo de la pantalla */}
        <View style={styles.hero}>

          {/* Imagen de fondo del hero */}
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200",
            }}
            style={styles.heroImage}
          />

          {/* Capa oscura semitransparente sobre la imagen para mejorar la legibilidad */}
          <View style={styles.overlay} />

          {/* Contenido textual sobre el hero */}
          <View style={styles.heroContent}>
            <Text style={styles.logo}>Smart Vial</Text>
            <Text style={styles.heroTitle}>Mi Perfil</Text>
          </View>

        </View>

        {/* Tarjeta principal que contiene la foto y el formulario del perfil */}
        <View style={styles.profileCard}>

          {/* Contenedor de la foto de perfil, al tocarlo abre la galeria */}
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.avatarContainer}
            onPress={seleccionarImagen}
          >

            {/* Foto de perfil del usuario, usa imagen por defecto si no tiene foto */}
            <Image
              source={{
                uri: foto || "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1200",
              }}
              style={styles.avatar}
            />

            {/* Boton visual de camara sobre la foto para indicar que es editable */}
            <View style={styles.cameraBox}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>

          </TouchableOpacity>

          {/* Texto indicativo para que el usuario sepa que puede cambiar la foto */}
          <Text style={styles.editText}>Toca la foto para cambiarla</Text>

          {/* Nombre del usuario mostrado debajo de la foto */}
          <Text style={styles.nombre}>{nombre || "Usuario"}</Text>

          {/* Correo del usuario obtenido directamente desde Firebase Authentication */}
          <Text style={styles.correo}>{auth.currentUser?.email}</Text>

          {/* Formulario para editar los datos del perfil */}
          <View style={styles.form}>

            {/* Campo de nombre completo */}
            <View style={styles.inputBox}>
              <Text style={styles.label}>Nombre completo</Text>
              <TextInput
                style={styles.input}
                placeholder="Ingresa tu nombre"
                placeholderTextColor="#999"
                value={nombre}
                onChangeText={setNombre}
              />
            </View>

            {/* Campo de fecha de nacimiento */}
            <View style={styles.inputBox}>
              <Text style={styles.label}>Fecha de nacimiento</Text>
              <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#999"
                value={fecha}
                onChangeText={setFecha}
              />
            </View>

            {/* Campo de numero de telefono */}
            <View style={styles.inputBox}>
              <Text style={styles.label}>Teléfono</Text>
              <TextInput
                style={styles.input}
                placeholder="Ingresa tu teléfono"
                placeholderTextColor="#999"
                value={telefono}
                onChangeText={setTelefono}
                keyboardType="phone-pad"  // Teclado numerico para telefonos
              />
            </View>

            {/* Boton para guardar los cambios realizados en el perfil */}
            <TouchableOpacity
              style={styles.boton}
              activeOpacity={0.9}
              onPress={actualizarDatos}
            >
              <Text style={styles.botonTexto}>Guardar cambios</Text>
            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// Definicion de los estilos visuales de todos los componentes de la pantalla
const styles = StyleSheet.create({

  // Contenedor seguro principal con fondo claro
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },

  // Contenedor con scroll de toda la pantalla
  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },

  // Contenedor centrado que se muestra mientras cargan los datos
  loadingBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f8ff",
  },

  // Seccion hero con imagen de fondo y bordes redondeados en la parte inferior
  hero: {
    height: 220,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
    justifyContent: "flex-end",
  },

  // Imagen de fondo del hero ocupando todo el espacio disponible
  heroImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  // Capa oscura semitransparente que mejora la legibilidad del texto sobre la imagen
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(16,24,40,0.55)",
  },

  // Contenedor del texto dentro del hero
  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },

  // Estilo del nombre de la aplicacion en el hero
  logo: {
    color: "#f4b400",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  // Estilo del titulo principal del hero
  heroTitle: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "800",
  },

  // Tarjeta blanca principal con sombra y bordes redondeados
  profileCard: {
    backgroundColor: "#fff",
    marginHorizontal: 18,
    marginTop: -40,       // Superpone la tarjeta sobre el hero
    borderRadius: 34,
    padding: 24,
    marginBottom: 40,
    shadowColor: "#304ffe",
    shadowOpacity: 0.10,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  // Contenedor de la foto de perfil posicionado para sobresalir del hero
  avatarContainer: {
    alignItems: "center",
    marginTop: -80,        // Eleva la foto para que quede entre el hero y la tarjeta
    position: "relative",
  },

  // Estilo de la imagen circular de perfil
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 70,
    borderWidth: 5,
    borderColor: "#fff",   // Borde blanco para separar la foto del fondo
  },

  // Contenedor del icono de camara posicionado sobre la foto
  cameraBox: {
    position: "absolute",
    bottom: 5,
    right: 115,
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: "#304ffe",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },

  // Estilo del icono de camara
  cameraIcon: {
    fontSize: 18,
  },

  // Texto indicativo debajo de la foto de perfil
  editText: {
    textAlign: "center",
    marginTop: 10,
    color: "#777",
    fontSize: 13,
  },

  // Estilo del nombre del usuario
  nombre: {
    marginTop: 18,
    textAlign: "center",
    fontSize: 25,
    fontWeight: "800",
    color: "#1e2a78",
  },

  // Estilo del correo del usuario
  correo: {
    marginTop: 8,
    textAlign: "center",
    color: "#666",
    fontSize: 14,
    marginBottom: 28,
  },

  // Contenedor del formulario de edicion
  form: {
    marginTop: 8,
  },

  // Contenedor individual de cada campo del formulario
  inputBox: {
    marginBottom: 18,
  },

  // Estilo de las etiquetas de cada campo
  label: {
    color: "#1e2a78",
    fontWeight: "700",
    marginBottom: 10,
    fontSize: 14,
  },

  // Estilo de los campos de texto editables
  input: {
    backgroundColor: "#f8f9ff",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#eef2ff",
    color: "#333",
    fontSize: 15,
    elevation: 2,
  },

  // Estilo del boton para guardar los cambios
  boton: {
    backgroundColor: "#304ffe",
    marginTop: 10,
    paddingVertical: 17,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#304ffe",
    shadowOpacity: 0.30,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },

  // Estilo del texto dentro del boton de guardar
  botonTexto: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },

});