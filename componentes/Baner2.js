// Importacion de React y hook para manejo de estado
import React, { useState } from "react";

// Componentes de React Native utilizados en la pantalla de pico y placa
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";

// Componente principal de la pantalla de consulta de pico y placa
export default function Baner2() {

  // Estado para la placa del vehiculo ingresada por el usuario
  const [placa, setPlaca] = useState("");

  // Estado para la ciudad seleccionada, por defecto Bogota
  const [ciudad, setCiudad] = useState("Bogotá");

  // Estado que almacena el mensaje con el resultado de la consulta
  const [resultado, setResultado] = useState("");

  // Objeto que contiene las reglas de restriccion de pico y placa por ciudad
  // Bogota usa una funcion que determina los numeros restringidos segun el dia del mes
  // Cali y Medellin usan un objeto con los numeros restringidos por dia de la semana
  const restricciones = {

    // En Bogota los dias pares restringen placas terminadas en 1-5 y los impares en 6-0
    Bogotá: (fecha) => {
      const diaMes = fecha.getDate();
      return diaMes % 2 === 0
        ? ["1", "2", "3", "4", "5"]
        : ["6", "7", "8", "9", "0"];
    },

    // En Cali la restriccion se aplica por dia de la semana (1=Lunes, 5=Viernes)
    Cali: {
      1: ["1", "2"],
      2: ["3", "4"],
      3: ["5", "6"],
      4: ["7", "8"],
      5: ["9", "0"],
    },

    // En Medellin la restriccion tambien se aplica por dia de la semana
    Medellín: {
      1: ["1", "7"],
      2: ["3", "0"],
      3: ["4", "6"],
      4: ["5", "9"],
      5: ["2", "8"],
    },
  };

  // Funcion que verifica si una placa tiene restriccion de pico y placa en la ciudad seleccionada
  const verificarPicoPlaca = () => {

    // Convierte la placa a mayusculas y elimina espacios
    const placaLimpia = placa.trim().toUpperCase();

    // Valida que la placa tenga el formato correcto: tres letras seguidas de tres numeros
    if (!/^[A-Z]{3}[0-9]{3}$/.test(placaLimpia)) {
      setResultado("Ingresa una placa válida. Ej: ABC123");
      return;
    }

    // Obtiene el ultimo digito de la placa para compararlo con las restricciones
    const ultimoDigito = placaLimpia.slice(-1);

    const fechaActual = new Date();

    // Obtiene el dia de la semana (0=Domingo, 6=Sabado)
    const diaSemana = fechaActual.getDay();

    // Los fines de semana no hay restriccion de pico y placa
    if (diaSemana === 0 || diaSemana === 6) {
      setResultado(`Sin pico y placa en ${ciudad}`);
      return;
    }

    let numerosRestringidos = [];

    // Obtiene los numeros restringidos segun la ciudad y el dia actual
    if (ciudad === "Bogotá") {
      // Bogota usa una funcion que recibe la fecha para calcular la restriccion
      numerosRestringidos = restricciones.Bogotá(fechaActual);
    } else {
      // Cali y Medellin usan el dia de la semana como indice
      numerosRestringidos = restricciones[ciudad][diaSemana] || [];
    }

    // Verifica si el ultimo digito de la placa esta en la lista de restringidos
    const tieneRestriccion = numerosRestringidos.includes(ultimoDigito);

    if (tieneRestriccion) {
      setResultado(`No puede circular en ${ciudad}`);
    } else {
      setResultado(`Puede circular en ${ciudad}`);
    }
  };

  // Arreglo con los nombres de los dias de la semana para mostrar en el calendario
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

    // Contenedor con scroll para toda la pantalla
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* Configura el estilo de la barra de estado del dispositivo */}
      <StatusBar barStyle="light-content" />

      {/* Seccion hero con imagen de fondo y titulo de la pantalla */}
      <View style={styles.hero}>

        {/* Imagen de fondo del hero */}
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200",
          }}
          style={styles.heroImage}
        />

        {/* Capa oscura semitransparente sobre la imagen para mejorar la legibilidad */}
        <View style={styles.overlay} />

        <View style={styles.heroContent}>
          <Text style={styles.logo}>Smart Vial</Text>
          <Text style={styles.heroTitle}>Pico y Placa</Text>
        </View>

      </View>

      {/* Selector horizontal de ciudades disponibles para consultar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.selector}
      >
        {["Bogotá", "Cali", "Medellín"].map((c) => (
          <TouchableOpacity
            key={c}
            activeOpacity={0.9}
            style={[
              styles.ciudadBtn,
              ciudad === c && styles.activo,  // Resalta la ciudad seleccionada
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
      </ScrollView>

      {/* Tarjeta principal con el formulario de consulta de pico y placa */}
      <View style={styles.card}>

        {/* Etiqueta del campo de placa */}
        <Text style={styles.labelInput}>Ingresa tu placa</Text>

        {/* Campo de texto para ingresar la placa del vehiculo */}
        <TextInput
          placeholder="Ej: ABC123"
          placeholderTextColor="#8b93b3"
          value={placa}
          onChangeText={setPlaca}
          autoCapitalize="characters"  // Fuerza mayusculas automaticamente
          style={styles.input}
        />

        {/* Boton para ejecutar la verificacion de pico y placa */}
        <TouchableOpacity
          style={styles.boton}
          activeOpacity={0.9}
          onPress={verificarPicoPlaca}
        >
          <Text style={styles.botonTexto}>Consultar Restricción</Text>
        </TouchableOpacity>

        {/* Muestra el resultado de la consulta si existe un mensaje */}
        {resultado !== "" && (
          <View
            style={[
              styles.resultadoBox,
              {
                // Fondo rojo si hay restriccion, verde si puede circular
                backgroundColor: resultado.includes("❌") ? "#fff1f0" : "#f1fff5",
              },
            ]}
          >
            <Text
              style={[
                styles.resultado,
                {
                  // Texto rojo si hay restriccion, verde si puede circular
                  color: resultado.includes("❌") ? "#ff4d4f" : "#1ea55b",
                },
              ]}
            >
              {resultado}
            </Text>
          </View>
        )}

      </View>

      {/* Seccion de calendario con las restricciones de los proximos 7 dias */}
      <View style={styles.calendario}>

        <Text style={styles.subtitulo}>Próximos 7 días</Text>

        {/* Genera una tarjeta por cada uno de los proximos 7 dias */}
        {Array.from({ length: 7 }).map((_, index) => {

          // Calcula la fecha correspondiente a cada dia del calendario
          const fecha = new Date();
          fecha.setDate(fecha.getDate() + index);

          // Obtiene el numero del dia de la semana para esa fecha
          const dia = fecha.getDay();

          let numeros = [];

          // Obtiene los numeros restringidos segun la ciudad y el dia de la semana
          if (ciudad === "Bogotá" && dia >= 1 && dia <= 5) {
            // Bogota usa la funcion con la fecha especifica de ese dia
            numeros = restricciones.Bogotá(fecha);
          } else if (dia >= 1 && dia <= 5) {
            // Cali y Medellin usan el dia de la semana como indice
            numeros = restricciones[ciudad][dia] || [];
          }

          return (
            <View key={index} style={styles.diaCard}>

              {/* Fila superior con el nombre del dia y el indicador de estado */}
              <View style={styles.row}>

                <View>
                  {/* Nombre del dia de la semana */}
                  <Text style={styles.diaTitulo}>{diasTexto[dia]}</Text>
                  {/* Fecha en formato local */}
                  <Text style={styles.fechaTexto}>{fecha.toLocaleDateString()}</Text>
                </View>

                {/* Muestra badge verde si es fin de semana o azul si hay restriccion */}
                {dia === 0 || dia === 6 ? (
                  <View style={styles.libreBadge}>
                    <Text style={styles.libreTexto}>Libre</Text>
                  </View>
                ) : (
                  <View style={styles.restriccionBadge}>
                    <Text style={styles.restriccionTexto}>Restricción</Text>
                  </View>
                )}

              </View>

              {/* Muestra mensaje libre o los numeros restringidos segun el dia */}
              {dia === 0 || dia === 6 ? (
                <Text style={styles.libre}>No tienes pico y placa</Text>
              ) : (
                <>
                  <Text style={styles.label}>Números restringidos</Text>

                  {/* Contenedor de las cajas con cada numero restringido */}
                  <View style={styles.numerosContainer}>
                    {numeros.map((n) => (
                      <View key={n} style={styles.numeroBox}>
                        <Text style={styles.numeroTexto}>{n}</Text>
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

// Definicion de los estilos visuales de todos los componentes de la pantalla
const styles = StyleSheet.create({

  // Contenedor principal con fondo claro
  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },

  // Seccion hero con imagen de fondo y bordes redondeados en la parte inferior
  hero: {
    height: 180,
    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,
    overflow: "hidden",
    justifyContent: "flex-end",
  },

  // Imagen de fondo del hero ocupando todo el espacio disponible
  heroImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  // Capa oscura semitransparente sobre la imagen del hero
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(10,20,40,0.45)",
  },

  // Contenedor del texto dentro del hero
  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 70,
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

  // Estilo del subtitulo del hero, actualmente no se renderiza
  heroSubtitle: {
    color: "rgba(255,255,255,0.92)",
    marginTop: 10,
    lineHeight: 24,
    fontSize: 15,
  },

  // Contenedor del selector horizontal de ciudades
  selector: {
    paddingHorizontal: 18,
    marginTop: 12,
    paddingBottom: 22,
    paddingTop: 10,
    gap: 10,
    zIndex: 99,
  },

  // Estilo base del boton de ciudad sin seleccionar
  ciudadBtn: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 22,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#eef2ff",
    shadowColor: "#304ffe",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  // Estilo del boton de ciudad cuando esta seleccionado
  activo: {
    backgroundColor: "#f4b400",
  },

  // Estilo del texto del boton de ciudad sin seleccionar
  ciudadTexto: {
    color: "#1e2a78",
    fontWeight: "700",
    fontSize: 14,
  },

  // Estilo del texto del boton de ciudad cuando esta seleccionado
  textoActivo: {
    color: "#fff",
  },

  // Tarjeta principal del formulario de consulta
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 18,
    borderRadius: 32,
    padding: 24,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#eef2ff",
    shadowColor: "#304ffe",
    shadowOpacity: 0.10,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  // Estilo de la etiqueta del campo de placa
  labelInput: {
    color: "#1e2a78",
    fontWeight: "700",
    marginBottom: 12,
    fontSize: 15,
  },

  // Estilo del campo de texto para ingresar la placa
  input: {
    backgroundColor: "#f8f9ff",
    borderWidth: 1,
    borderColor: "#eef2ff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    color: "#1e2a78",
    fontWeight: "600",
    fontSize: 15,
  },

  // Estilo del boton de consulta
  boton: {
    backgroundColor: "#304ffe",
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#304ffe",
    shadowOpacity: 0.30,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },

  // Estilo del texto del boton de consulta
  botonTexto: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },

  // Contenedor del mensaje de resultado de la consulta
  resultadoBox: {
    marginTop: 18,
    borderRadius: 18,
    padding: 16,
  },

  // Estilo del texto del resultado de la consulta
  resultado: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: 15,
    lineHeight: 24,
  },

  // Contenedor de la seccion del calendario de restricciones
  calendario: {
    paddingHorizontal: 18,
    paddingBottom: 40,
  },

  // Titulo de la seccion del calendario
  subtitulo: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1e2a78",
    marginBottom: 18,
  },

  // Tarjeta individual de cada dia en el calendario
  diaCard: {
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#eef2ff",
    shadowColor: "#f4b400",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },

  // Fila superior de la tarjeta del dia con nombre y badge de estado
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  // Estilo del nombre del dia de la semana
  diaTitulo: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1e2a78",
  },

  // Estilo de la fecha en formato local
  fechaTexto: {
    color: "#7b819d",
    marginTop: 4,
    fontSize: 13,
  },

  // Badge verde que indica que no hay restriccion ese dia
  libreBadge: {
    backgroundColor: "#e9fff0",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  // Texto del badge de dia libre
  libreTexto: {
    color: "#1ea55b",
    fontWeight: "700",
    fontSize: 12,
  },

  // Badge azul que indica que hay restriccion ese dia
  restriccionBadge: {
    backgroundColor: "#eef2ff",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  // Texto del badge de restriccion
  restriccionTexto: {
    color: "#304ffe",
    fontWeight: "700",
    fontSize: 12,
  },

  // Estilo de la etiqueta de numeros restringidos
  label: {
    marginBottom: 14,
    fontWeight: "700",
    color: "#1e2a78",
    fontSize: 14,
  },

  // Contenedor de las cajas de numeros restringidos en fila
  numerosContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  // Caja amarilla individual de cada numero restringido
  numeroBox: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#f4b400",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    marginBottom: 10,
  },

  // Estilo del numero dentro de la caja
  numeroTexto: {
    fontWeight: "800",
    fontSize: 18,
    color: "#fff",
  },

  // Texto verde que se muestra cuando no hay restriccion ese dia
  libre: {
    color: "#1ea55b",
    fontWeight: "700",
    fontSize: 14,
  },

});