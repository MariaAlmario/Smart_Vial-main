import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";

export default function Baner2() {
  const [placa, setPlaca] = useState("");
  const [ciudad, setCiudad] = useState("Bogotá");
  const [resultado, setResultado] = useState("");

  // 🔥 Restricciones
  const restricciones = {
    Bogotá: (fecha) => {
      const diaMes = fecha.getDate();

      return diaMes % 2 === 0
        ? ["1", "2", "3", "4", "5"]
        : ["6", "7", "8", "9", "0"];
    },

    Cali: {
      1: ["1", "2"],
      2: ["3", "4"],
      3: ["5", "6"],
      4: ["7", "8"],
      5: ["9", "0"],
    },

    Medellín: {
      1: ["1", "7"],
      2: ["3", "0"],
      3: ["4", "6"],
      4: ["5", "9"],
      5: ["2", "8"],
    },
  };

  const verificarPicoPlaca = () => {
    const placaLimpia = placa.trim().toUpperCase();

    // ✅ Validar formato
    if (!/^[A-Z]{3}[0-9]{3}$/.test(placaLimpia)) {
      setResultado("⚠️ Ingresa una placa válida. Ej: ABC123");
      return;
    }

    const ultimoDigito = placaLimpia.slice(-1);

    const fechaActual = new Date();
    const diaSemana = fechaActual.getDay();

    // ✅ Fin de semana
    if (diaSemana === 0 || diaSemana === 6) {
      setResultado(`✅ Sin pico y placa en ${ciudad}`);
      return;
    }

    let numerosRestringidos = [];

    // 🔵 Bogotá
    if (ciudad === "Bogotá") {
      numerosRestringidos = restricciones.Bogotá(fechaActual);
    }

    // 🟡 Cali o 🔴 Medellín
    else {
      numerosRestringidos =
        restricciones[ciudad][diaSemana] || [];
    }

    const tieneRestriccion =
      numerosRestringidos.includes(ultimoDigito);

    if (tieneRestriccion) {
      setResultado(`❌ No puede circular en ${ciudad}`);
    } else {
      setResultado(`✅ Puede circular en ${ciudad}`);
    }
  };

  const diasTexto = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Pico y Placa</Text>

      {/* 🔥 SELECTOR CIUDAD */}
      <View style={styles.selector}>
        {["Bogotá", "Cali", "Medellín"].map((c) => (
          <TouchableOpacity
            key={c}
            style={[
              styles.ciudadBtn,
              ciudad === c && styles.activo,
            ]}
            onPress={() => setCiudad(c)}
          >
            <Text
              style={[
                styles.ciudadTexto,
                ciudad === c && styles.textoActivo,
              ]}
            >
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔷 CARD PRINCIPAL */}
      <View style={styles.card}>
        <TextInput
          placeholder="Ej: ABC123"
          value={placa}
          onChangeText={setPlaca}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={verificarPicoPlaca}
        >
          <Text style={styles.botonTexto}>
            Consultar
          </Text>
        </TouchableOpacity>

        {resultado !== "" && (
          <Text
            style={[
              styles.resultado,
              {
                color: resultado.includes("❌")
                  ? "red"
                  : "green",
              },
            ]}
          >
            {resultado}
          </Text>
        )}
      </View>

      {/* 🔥 PRÓXIMOS 7 DÍAS */}
      <View style={styles.calendario}>
        <Text style={styles.subtitulo}>
          Próximos 7 días
        </Text>

        {Array.from({ length: 7 }).map((_, index) => {
          const fecha = new Date();
          fecha.setDate(fecha.getDate() + index);

          const dia = fecha.getDay();

          let numeros = [];

          // 🔵 Bogotá
          if (
            ciudad === "Bogotá" &&
            dia >= 1 &&
            dia <= 5
          ) {
            numeros = restricciones.Bogotá(fecha);
          }

          // 🟡 Cali / 🔴 Medellín
          else if (dia >= 1 && dia <= 5) {
            numeros =
              restricciones[ciudad][dia] || [];
          }

          return (
            <View key={index} style={styles.diaCard}>
              <View style={styles.row}>
                <Text style={styles.diaTitulo}>
                  {diasTexto[dia]}
                </Text>

                <Text style={styles.fechaTexto}>
                  {fecha.toLocaleDateString()}
                </Text>
              </View>

              {dia === 0 || dia === 6 ? (
                <Text style={styles.libre}>
                  ✅ Sin pico y placa
                </Text>
              ) : (
                <>
                  <Text style={styles.label}>
                    Carros particulares:
                  </Text>

                  <View style={styles.numerosContainer}>
                    {numeros.map((n) => (
                      <View
                        key={n}
                        style={styles.numeroBox}
                      >
                        <Text
                          style={styles.numeroTexto}
                        >
                          {n}
                        </Text>
                      </View>
                    ))}
                  </View>
                </>
              )}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
    padding: 20,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1e2a78",
    textAlign: "center",
    marginBottom: 15,
  },

  selector: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },

  ciudadBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: "#ddd",
    marginHorizontal: 5,
  },

  activo: {
    backgroundColor: "#1e2a78",
  },

  ciudadTexto: {
    color: "#333",
  },

  textoActivo: {
    color: "#fff",
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    width: "100%",
    alignSelf: "center",
    marginBottom: 25,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  boton: {
    backgroundColor: "#1e2a78",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  botonTexto: {
    color: "#fff",
    fontWeight: "700",
  },

  resultado: {
    marginTop: 15,
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },

  calendario: {
    marginTop: 10,
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
    color: "#1e2a78",
  },

  diaCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  diaTitulo: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },

  fechaTexto: {
    color: "#777",
    fontSize: 13,
  },

  label: {
    marginBottom: 10,
    fontWeight: "600",
    color: "#444",
  },

  numerosContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  numeroBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: "#ffd54f",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    marginBottom: 8,
  },

  numeroTexto: {
    fontWeight: "700",
    fontSize: 16,
    color: "#333",
  },

  libre: {
    color: "green",
    fontWeight: "600",
  },
});