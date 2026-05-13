import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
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
  const [academias, setAcademias] = useState([]);
  const [localidad, setLocalidad] =
    useState("Todas");

  useEffect(() => {
    cargarAcademias();
  }, []);

  // 🔥 CARGAR FIRESTORE
  const cargarAcademias = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "academias")
      );

      const datos = [];

      querySnapshot.forEach((doc) => {
        datos.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setAcademias(datos);

    } catch (error) {
      console.log(
        "Error cargando academias:",
        error
      );
    }
  };

  // 🔥 FILTRO
  const academiasFiltradas =
    localidad === "Todas"
      ? academias
      : academias.filter(
          (a) =>
            a.Localidad === localidad
        );

  return (
    <View style={styles.container}>
      {/* 🔷 TITULO */}
      <Text style={styles.titulo}>
        Academias de Conducción
      </Text>

      {/* 🔥 BOTONES */}
      <View style={styles.selector}>
        {[
          "Todas",
          "Kennedy",
          "Fontibón",
        ].map((loc) => (
          <TouchableOpacity
            key={loc}
            style={[
              styles.botonFiltro,
              localidad === loc &&
                styles.botonActivo,
            ]}
            onPress={() =>
              setLocalidad(loc)
            }
          >
            <Text
              style={[
                styles.textoBoton,
                localidad === loc &&
                  styles.textoActivo,
              ]}
            >
              {loc}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔥 MAPA */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 4.648,
          longitude: -74.15,
          latitudeDelta: 0.15,
          longitudeDelta: 0.15,
        }}
      >
        {academiasFiltradas.map(
          (academia) => (
            <Marker
              key={academia.id}
              coordinate={{
                latitude:
                  academia.Latitud,
                longitude:
                  academia.Longitud,
              }}
            >
              <Callout>
                <View style={styles.card}>
                  {/* NOMBRE */}
                  <Text
                    style={
                      styles.nombre
                    }
                  >
                    {academia.Nombre}
                  </Text>

                  {/* DIRECCION */}
                  <Text
                    style={
                      styles.info
                    }
                  >
                    📍{" "}
                    {
                      academia.Direccion
                    }
                  </Text>

                  {/* CONTACTO */}
                  <Text
                    style={
                      styles.info
                    }
                  >
                    📞{" "}
                    {
                      academia.Contacto
                    }
                  </Text>

                  {/* LOCALIDAD */}
                  <Text
                    style={
                      styles.info
                    }
                  >
                    🏙️{" "}
                    {
                      academia.Localidad
                    }
                  </Text>

                  {/* CURSOS */}
                  <Text
                    style={
                      styles.subtitulo
                    }
                  >
                    Cursos
                  </Text>

                  {academia.Cursos &&
                    Object.entries(
                      academia.Cursos
                    ).map(
                      ([
                        categoria,
                        precio,
                      ]) => (
                        <View
                          key={
                            categoria
                          }
                          style={
                            styles.cursoRow
                          }
                        >
                          <Text
                            style={
                              styles.categoria
                            }
                          >
                            {
                              categoria
                            }
                          </Text>

                          <Text
                            style={
                              styles.precio
                            }
                          >
                            $
                            {precio.toLocaleString()}
                          </Text>
                        </View>
                      )
                    )}
                </View>
              </Callout>
            </Marker>
          )
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },

  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1e2a78",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 15,
  },

  selector: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },

  botonFiltro: {
    backgroundColor: "#ddd",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginHorizontal: 5,
  },

  botonActivo: {
    backgroundColor: "#1e2a78",
  },

  textoBoton: {
    color: "#333",
    fontWeight: "500",
  },

  textoActivo: {
    color: "#fff",
    fontWeight: "700",
  },

  map: {
    flex: 1,
  },

  card: {
    width: 240,
    padding: 10,
  },

  nombre: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e2a78",
    marginBottom: 8,
  },

  info: {
    fontSize: 14,
    marginBottom: 5,
    color: "#444",
  },

  subtitulo: {
    marginTop: 10,
    marginBottom: 8,
    fontSize: 16,
    fontWeight: "700",
    color: "#1e2a78",
  },

  cursoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  categoria: {
    fontWeight: "600",
    color: "#333",
  },

  precio: {
    fontWeight: "700",
    color: "green",
  },
});