import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";

import MapView, {
  Marker,
  Callout,
} from "react-native-maps";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

export default function Academias() {

  // Estado que almacena el listado de academias obtenido desde Firestore
  const [academias, setAcademias] =
    useState([]);

  // Estado que controla el filtro de localidad actualmente seleccionado
  const [localidad, setLocalidad] =
    useState("Todas");

  // Referencia al componente MapView para poder llamar métodos imperativos (animateToRegion)
  const mapRef = useRef(null);

  // Al montar el componente se cargan las academias desde Firebase
  useEffect(() => {
    cargarAcademias();
  }, []);

  // Consulta la colección "academias" en Firestore y guarda los documentos en el estado
  const cargarAcademias = async () => {
    try {
      const querySnapshot =
        await getDocs(
          collection(db, "academias")
        );

      const datos = [];

      querySnapshot.forEach((doc) => {
        // Combina el ID del documento con sus campos de datos
        datos.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setAcademias(datos);

    } catch (error) {
      console.log("ERROR FIREBASE:", error);
    }
  };

  // Actualiza la localidad seleccionada y anima el mapa a la región correspondiente
  const cambiarLocalidad = (loc) => {

    setLocalidad(loc);

    // Vista general de Bogotá cuando no hay filtro activo
    if (loc === "Todas") {
      mapRef.current.animateToRegion({
        latitude: 4.648,
        longitude: -74.15,
        latitudeDelta: 0.18,
        longitudeDelta: 0.18,
      });
      return;
    }

    // Centra el mapa en la localidad de Kennedy
    if (loc === "Kennedy") {
      mapRef.current.animateToRegion({
        latitude: 4.626,
        longitude: -74.151,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
      return;
    }

    // Centra el mapa en la localidad de Fontibón
    if (loc === "Fontibón") {
      mapRef.current.animateToRegion({
        latitude: 4.678,
        longitude: -74.141,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
      return;
    }
  };

  // Deriva el listado visible: todas las academias o solo las de la localidad seleccionada
  const academiasFiltradas =
    localidad === "Todas"
      ? academias
      : academias.filter(
          (a) => a.Localidad === localidad
        );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" />

      {/* Sección hero con imagen de fondo y título de la pantalla */}
      <View style={styles.hero}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200",
          }}
          style={styles.heroImage}
        />

        {/* Capa semitransparente sobre la imagen para mejorar legibilidad del texto */}
        <View style={styles.overlay} />

        <View style={styles.heroContent}>
          <Text style={styles.logo}>Smart Vial</Text>
          <Text style={styles.heroTitle}>Academias de Conducción</Text>
        </View>
      </View>

      {/* Barra de filtros horizontal para seleccionar localidad */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.selector}
      >
        {["Todas", "Kennedy", "Fontibón"].map((loc) => (
          <TouchableOpacity
            key={loc}
            style={[
              styles.botonFiltro,
              // Aplica estilo activo al botón de la localidad seleccionada
              localidad === loc && styles.botonActivo,
            ]}
            activeOpacity={0.9}
            onPress={() => cambiarLocalidad(loc)}
          >
            <Text
              style={[
                styles.textoBoton,
                // Cambia el color del texto cuando el botón está activo
                localidad === loc && styles.textoActivo,
              ]}
            >
              {loc}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Mapa interactivo con marcadores de cada academia filtrada */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: 4.648,
            longitude: -74.15,
            latitudeDelta: 0.18,
            longitudeDelta: 0.18,
          }}
        >
          {/* Renderiza un marcador por cada academia; el Callout muestra su información básica */}
          {academiasFiltradas.map((academia) => (
            <Marker
              key={academia.id}
              coordinate={{
                // Latitud y longitud se almacenan como strings en Firestore; se convierten a número
                latitude: parseFloat(academia.Latitud),
                longitude: parseFloat(academia.Longitud),
              }}
            >
              <Callout>
                <View style={styles.cardMapa}>
                  <Text style={styles.nombreMapa}>{academia.Nombre}</Text>
                  <Text style={styles.infoMapa}>📍 {academia.Direccion}</Text>
                  <Text style={styles.infoMapa}>📞 {academia.Contacto}</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>
      </View>

      {/* Lista de tarjetas con el detalle completo de cada academia filtrada */}
      <View style={styles.lista}>
        {academiasFiltradas.map((academia) => (
          <View key={academia.id} style={styles.cardAcademia}>

            {/* Encabezado de la tarjeta: ícono, nombre y localidad */}
            <View style={styles.cardTop}>
              <View style={styles.iconBox}>
                <Text style={styles.iconText}>🚘</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.nombre}>{academia.Nombre}</Text>
                <Text style={styles.localidad}>{academia.Localidad}</Text>
              </View>
            </View>

            {/* Información de contacto y ubicación de la academia */}
            <View style={styles.infoContainer}>
              <Text style={styles.info}>📍 {academia.Direccion}</Text>
              <Text style={styles.info}>📞 {academia.Contacto}</Text>
            </View>

            {/* Sección de cursos disponibles con su respectivo precio */}
            <Text style={styles.subtitulo}>Cursos Disponibles</Text>

            {/* Itera sobre el objeto Cursos (clave: categoría, valor: precio) */}
            {academia.Cursos &&
              Object.entries(academia.Cursos).map(([categoria, precio]) => (
                <View key={categoria} style={styles.cursoRow}>
                  <View style={styles.cursoLeft}>
                    <View style={styles.dot} />
                    <Text style={styles.categoria}>{categoria}</Text>
                  </View>
                  {/* Precio formateado con separador de miles según la localización del dispositivo */}
                  <Text style={styles.precio}>${precio.toLocaleString()}</Text>
                </View>
              ))}
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },

  // Estilos del hero
  hero: {
    height: 180,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
    justifyContent: "flex-end",
  },

  heroImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(16,24,40,0.58)",
  },

  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 42,
  },

  logo: {
    color: "#f4b400",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  heroTitle: {
    color: "#fff",
    fontSize: 31,
    fontWeight: "800",
  },

  heroSubtitle: {
    color: "rgba(255,255,255,0.92)",
    marginTop: 10,
    lineHeight: 24,
    fontSize: 15,
  },

  // Estilos de los botones de filtro
  selector: {
    paddingHorizontal: 18,
    paddingVertical: 22,
    gap: 10,
  },

  botonFiltro: {
    backgroundColor: "#fff",
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 20,
    marginRight: 10,
    shadowColor: "#304ffe",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  botonActivo: {
    backgroundColor: "#304ffe",
  },

  textoBoton: {
    color: "#1e2a78",
    fontWeight: "700",
    fontSize: 14,
  },

  textoActivo: {
    color: "#fff",
  },

  // Estilos del contenedor del mapa
  mapContainer: {
    width: "90%",
    height: 320,
    alignSelf: "center",
    borderRadius: 30,
    overflow: "hidden",
    marginBottom: 28,
    backgroundColor: "#fff",
    shadowColor: "#304ffe",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 7,
  },

  map: {
    width: "100%",
    height: "100%",
  },

  // Estilos del callout del mapa
  cardMapa: {
    width: 220,
    padding: 12,
  },

  nombreMapa: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1e2a78",
    marginBottom: 6,
  },

  infoMapa: {
    color: "#555",
    marginBottom: 4,
  },

  // Estilos de la lista de academias
  lista: {
    paddingHorizontal: 18,
    paddingBottom: 40,
  },

  // Estilos de la tarjeta de academia
  cardAcademia: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 22,
    marginBottom: 20,
    shadowColor: "#304ffe",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },

  // Encabezado de la tarjeta
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "#eef2ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  iconText: {
    fontSize: 28,
  },

  nombre: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1e2a78",
  },

  localidad: {
    marginTop: 4,
    color: "#304ffe",
    fontWeight: "700",
  },

  infoContainer: {
    marginBottom: 18,
  },

  info: {
    color: "#555",
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 22,
  },

  subtitulo: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1e2a78",
    marginBottom: 14,
  },

  // Estilos de las filas de cursos
  cursoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f8f9ff",
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  cursoLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: "#304ffe",
    marginRight: 10,
  },

  categoria: {
    color: "#1e2a78",
    fontWeight: "700",
    fontSize: 14,
  },

  precio: {
    color: "#0f9d58",
    fontWeight: "800",
    fontSize: 15,
  },

});