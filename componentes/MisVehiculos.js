import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  StatusBar,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import * as Notifications from "expo-notifications";

import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  Timestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";
import { auth } from "../firebase/firebaseConfig";

// Configura el comportamiento global de las notificaciones cuando la app está en primer plano
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function MisVehiculos() {

  // Texto de la placa ingresada por el usuario
  const [placa, setPlaca] = useState("");

  // Tipo de vehículo seleccionado: "Carro" o "Moto"
  const [tipo, setTipo] = useState("Carro");

  // Fecha de vencimiento del SOAT
  const [soat, setSoat] = useState(new Date());

  // Fecha de vencimiento de la tecnomecánica
  const [tecno, setTecno] = useState(new Date());

  // Controla la visibilidad del selector de fecha del SOAT
  const [mostrarSoat, setMostrarSoat] = useState(false);

  // Controla la visibilidad del selector de fecha de la tecnomecánica
  const [mostrarTecno, setMostrarTecno] = useState(false);

  // Lista de vehículos del usuario cargada desde Firestore
  const [vehiculos, setVehiculos] = useState([]);

  // UID del usuario autenticado; puede ser undefined si no hay sesión activa
  const uid = auth.currentUser?.uid;

  // Al montar el componente se solicitan permisos de notificación y se cargan los vehículos
  useEffect(() => {
    pedirPermisos();
    cargarVehiculos();
  }, []);

  // Solicita permiso al sistema operativo para enviar notificaciones
  const pedirPermisos = async () => {
    const { status } = await Notifications.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Debes permitir las notificaciones");
    }
  };

  // Consulta Firestore y carga únicamente los vehículos que pertenecen al usuario actual
  const cargarVehiculos = async () => {
    try {
      const q = query(
        collection(db, "vehiculos"),
        where("uid", "==", uid)
      );

      const querySnapshot = await getDocs(q);
      const datos = [];

      querySnapshot.forEach((doc) => {
        // Combina el ID del documento con sus campos
        datos.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setVehiculos(datos);

    } catch (error) {
      console.log(error);
    }
  };

  // Programa una notificación local para el día anterior a la fecha de vencimiento indicada
  const programarNotificacion = async (fecha, titulo, body) => {
    try {
      const fechaNotif = new Date(fecha);

      // Retrocede un día para notificar con anticipación
      fechaNotif.setDate(fechaNotif.getDate() - 1);

      // Fija la hora del aviso a las 9:00:00 AM
      fechaNotif.setHours(9);
      fechaNotif.setMinutes(0);
      fechaNotif.setSeconds(0);

      // Si la fecha calculada ya pasó, no se programa la notificación
      if (fechaNotif <= new Date()) {
        return;
      }

      // Crea el canal de notificaciones requerido en Android
      await Notifications.setNotificationChannelAsync("recordatorios", {
        name: "Recordatorios",
        importance: Notifications.AndroidImportance.HIGH,
      });

      // Registra la notificación programada en el sistema operativo
      await Notifications.scheduleNotificationAsync({
        content: {
          title: titulo,
          body: body,
          sound: true,
        },
        trigger: {
          type: "date",
          date: fechaNotif,
          channelId: "recordatorios",
        },
      });

    } catch (error) {
      console.log("ERROR NOTIFICACION:", error);
    }
  };

  // Valida los datos, guarda el vehículo en Firestore y programa las notificaciones de vencimiento
  const guardarVehiculo = async () => {
    try {
      if (placa.trim() === "") {
        Alert.alert("Ingresa la placa");
        return;
      }

      // Normaliza la placa: sin espacios y en mayúsculas
      const placaLimpia = placa.trim().toUpperCase();

      // Persiste el documento en la colección "vehiculos"
      await addDoc(collection(db, "vehiculos"), {
        uid,
        placa: placaLimpia,
        tipo,
        soat: soat.toISOString(),
        tecnomecanica: tecno.toISOString(),
        createdAt: Timestamp.now(),
      });

      // Programa el recordatorio de vencimiento del SOAT
      await programarNotificacion(
        soat,
        "SOAT próximo a vencer",
        `El SOAT del vehículo ${placaLimpia} vence mañana`
      );

      // Programa el recordatorio de vencimiento de la tecnomecánica
      await programarNotificacion(
        tecno,
        "Tecnomecánica próxima a vencer",
        `La tecnomecánica del vehículo ${placaLimpia} vence mañana`
      );

      Alert.alert("Vehículo registrado");

      // Limpia el campo de placa para un nuevo ingreso
      setPlaca("");

      // Refresca la lista de vehículos
      cargarVehiculos();

    } catch (error) {
      console.log(error);
      Alert.alert("Error al guardar");
    }
  };

  // Elimina el documento del vehículo en Firestore y refresca la lista
  const eliminarVehiculo = async (id) => {
    try {
      await deleteDoc(doc(db, "vehiculos", id));
      cargarVehiculos();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" />

      {/* Sección hero con imagen de fondo, logo y título de la pantalla */}
      <View style={styles.hero}>
        <Image
          source={require("../assets/LogoSmart.png")}
          style={styles.heroImage}
        />

        {/* Capa oscura sobre la imagen para mejorar la legibilidad del texto */}
        <View style={styles.overlay} />

        <View style={styles.heroContent}>
          <Text style={styles.logo}>Smart Vial</Text>
          <Text style={styles.heroTitle}>Mis Vehículos</Text>
          <Text style={styles.heroSubtitle}>
            Administra SOAT y tecnomecánica
          </Text>
        </View>
      </View>

      {/* Formulario de registro de vehículo */}
      <View style={styles.card}>

        {/* Campo de texto para ingresar la placa */}
        <Text style={styles.label}>Placa</Text>
        <TextInput
          style={styles.input}
          placeholder="ABC123"
          placeholderTextColor="#999"
          value={placa}
          onChangeText={setPlaca}
          autoCapitalize="characters"
        />

        {/* Selector de tipo de vehículo */}
        <Text style={styles.label}>Tipo de vehículo</Text>
        <View style={styles.selector}>
          {["Carro", "Moto"].map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.tipoBtn,
                // Resalta el botón del tipo actualmente seleccionado
                tipo === t && styles.tipoActivo,
              ]}
              onPress={() => setTipo(t)}
            >
              <Text
                style={[
                  styles.tipoTexto,
                  tipo === t && styles.tipoTextoActivo,
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Selector de fecha de vencimiento del SOAT */}
        <Text style={styles.label}>Fecha SOAT</Text>
        <TouchableOpacity
          style={styles.fechaBtn}
          onPress={() => setMostrarSoat(true)}
        >
          <Text style={styles.fechaTexto}>
            {soat.toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        {/* DateTimePicker nativo; se muestra solo cuando el usuario lo solicita */}
        {mostrarSoat && (
          <DateTimePicker
            value={soat}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setMostrarSoat(false);
              if (selectedDate) setSoat(selectedDate);
            }}
          />
        )}

        {/* Selector de fecha de vencimiento de la tecnomecánica */}
        <Text style={styles.label}>Fecha Tecnomecánica</Text>
        <TouchableOpacity
          style={styles.fechaBtn}
          onPress={() => setMostrarTecno(true)}
        >
          <Text style={styles.fechaTexto}>
            {tecno.toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        {mostrarTecno && (
          <DateTimePicker
            value={tecno}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setMostrarTecno(false);
              if (selectedDate) setTecno(selectedDate);
            }}
          />
        )}

        {/* Botón que dispara el guardado del vehículo */}
        <TouchableOpacity style={styles.boton} onPress={guardarVehiculo}>
          <Text style={styles.botonTexto}>Registrar Vehículo</Text>
        </TouchableOpacity>

      </View>

      {/* Lista de vehículos registrados por el usuario */}
      <View style={styles.lista}>
        {vehiculos.map((vehiculo) => (
          <View key={vehiculo.id} style={styles.cardVehiculo}>

            {/* Encabezado de la tarjeta: placa y tipo */}
            <View style={styles.cardTop}>
              <Text style={styles.placa}>{vehiculo.placa}</Text>
              <Text style={styles.tipoCard}>{vehiculo.tipo}</Text>
            </View>

            {/* Fechas de vencimiento formateadas según la localización del dispositivo */}
            <Text style={styles.info}>
              SOAT:{" "}
              {new Date(vehiculo.soat).toLocaleDateString()}
            </Text>

            <Text style={styles.info}>
              Tecnomecánica:{" "}
              {new Date(vehiculo.tecnomecanica).toLocaleDateString()}
            </Text>

            {/* Botón para eliminar el vehículo de Firestore */}
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => eliminarVehiculo(vehiculo.id)}
            >
              <Text style={styles.deleteText}>Eliminar</Text>
            </TouchableOpacity>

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
    height: 260,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
    justifyContent: "flex-end",
    backgroundColor: "#1e2a78",
  },

  heroImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 0.18,
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(16,24,40,0.60)",
  },

  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  logo: {
    color: "#f4b400",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  heroTitle: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "800",
  },

  heroSubtitle: {
    color: "rgba(255,255,255,0.92)",
    marginTop: 10,
    fontSize: 15,
    lineHeight: 24,
  },

  // Tarjeta del formulario; el margen negativo la superpone sobre el hero
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 18,
    marginTop: -35,
    borderRadius: 30,
    padding: 22,
    elevation: 6,
  },

  label: {
    color: "#1e2a78",
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#f8f9ff",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "#eef2ff",
    color: "#333",
  },

  // Contenedor de los botones de tipo de vehículo
  selector: {
    flexDirection: "row",
    gap: 10,
  },

  tipoBtn: {
    backgroundColor: "#eef2ff",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 16,
  },

  tipoActivo: {
    backgroundColor: "#304ffe",
  },

  tipoTexto: {
    color: "#1e2a78",
    fontWeight: "700",
  },

  tipoTextoActivo: {
    color: "#fff",
  },

  // Botón que abre el selector de fecha
  fechaBtn: {
    backgroundColor: "#f8f9ff",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 10,
  },

  fechaTexto: {
    color: "#333",
    fontWeight: "600",
  },

  boton: {
    backgroundColor: "#304ffe",
    marginTop: 20,
    paddingVertical: 17,
    borderRadius: 20,
    alignItems: "center",
  },

  botonTexto: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },

  // Estilos de la lista de vehículos
  lista: {
    padding: 18,
    paddingBottom: 40,
  },

  // Tarjeta individual de vehículo
  cardVehiculo: {
    backgroundColor: "#fff",
    borderRadius: 26,
    padding: 20,
    marginBottom: 16,
    elevation: 5,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  placa: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1e2a78",
  },

  tipoCard: {
    backgroundColor: "#eef2ff",
    color: "#304ffe",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    fontWeight: "700",
  },

  info: {
    color: "#555",
    marginBottom: 8,
    fontSize: 14,
  },

  // Botón de eliminación con fondo rojo suave
  deleteBtn: {
    marginTop: 12,
    backgroundColor: "#ffebee",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  deleteText: {
    color: "#d32f2f",
    fontWeight: "700",
  },

});