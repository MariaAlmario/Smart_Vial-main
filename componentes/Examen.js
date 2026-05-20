import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";

import preguntas from "../assets/data/preguntas.json";

const TOTAL_PREGUNTAS = 10;

export default function Examen() {

  const [quiz, setQuiz] = useState([]);

  const [index, setIndex] =
    useState(0);

  const [respuestas, setRespuestas] =
    useState([]);

  const [finalizado, setFinalizado] =
    useState(false);

  useEffect(() => {
    generarSimulacro();
  }, []);

  const generarSimulacro = () => {

    const mezcladas =
      [...preguntas].sort(
        () => Math.random() - 0.5
      );

    setQuiz(
      mezcladas.slice(
        0,
        TOTAL_PREGUNTAS
      )
    );
  };

  const reiniciarExamen = () => {

    generarSimulacro();

    setIndex(0);

    setRespuestas([]);

    setFinalizado(false);
  };

  const responder = (
    opcionIndex
  ) => {

    const actual =
      quiz[index];

    const nuevaRespuesta = {

      pregunta:
        actual.pregunta,

      respuestaUsuario:
        actual.opciones[
          opcionIndex
        ],

      correcta:
        actual.opciones[
          actual.correcta
        ],

      esCorrecta:
        opcionIndex ===
        actual.correcta,

      categoria:
        actual.categoria,
    };

    const nuevasRespuestas = [
      ...respuestas,
      nuevaRespuesta,
    ];

    setRespuestas(
      nuevasRespuestas
    );

    if (
      index + 1 <
      quiz.length
    ) {

      setIndex(index + 1);

    } else {

      setFinalizado(true);
    }
  };

  // 🔥 CARGANDO
  if (quiz.length === 0) {

    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>
          Generando simulacro...
        </Text>
      </View>
    );
  }

  // 🔥 RESULTADOS
  if (finalizado) {

    const correctas =
      respuestas.filter(
        (r) => r.esCorrecta
      ).length;

    const porcentaje =
      (
        (correctas /
          quiz.length) *
        100
      ).toFixed(1);

    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={
          false
        }
      >
        <StatusBar
          barStyle="light-content"
        />

        {/* HERO */}
        <View style={styles.hero}>

          {/* 🔥 IMAGEN CENTRAL */}
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200',
            }}
            style={styles.heroImage}
          />

          {/* OVERLAY */}
          <View style={styles.overlay} />

          <View style={styles.heroContent}>

            <Text style={styles.logo}>
              Smart Vial
            </Text>

            <Text style={styles.heroTitle}>
              Resultado Final
            </Text>

            <Text style={styles.heroSubtitle}>
              Analiza tus respuestas y
              fortalece tus conocimientos
              de conducción
            </Text>

          </View>

        </View>

        {/* CARD */}
        <View style={styles.resultCard}>

          <Text style={styles.resultado}>
            {porcentaje}%
          </Text>

          <Text style={styles.resultadoTexto}>
            {correctas} de {quiz.length}
            respuestas correctas
          </Text>

          <View style={styles.statsRow}>

            <View style={styles.statBox}>
              <Text style={styles.statNumero}>
                {correctas}
              </Text>

              <Text style={styles.statTexto}>
                Correctas
              </Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumero}>
                {
                  quiz.length -
                  correctas
                }
              </Text>

              <Text style={styles.statTexto}>
                Incorrectas
              </Text>
            </View>

          </View>

          <TouchableOpacity
            style={styles.retryBtn}
            activeOpacity={0.9}
            onPress={
              reiniciarExamen
            }
          >
            <Text style={styles.retryText}>
              Reintentar examen
            </Text>
          </TouchableOpacity>

        </View>

        {/* REVISION */}
        <Text style={styles.reviewTitle}>
          Revisión detallada
        </Text>

        {respuestas.map(
          (r, i) => (

            <View
              key={i}
              style={styles.reviewCard}
            >
              <Text
                style={
                  styles.reviewQuestion
                }
              >
                {i + 1}. {r.pregunta}
              </Text>

              <Text
                style={[
                  styles.reviewAnswer,
                  {
                    color:
                      r.esCorrecta
                        ? "#1ea55b"
                        : "#ff4d4f",
                  },
                ]}
              >
                Tu respuesta:
                {" "}
                {
                  r.respuestaUsuario
                }
              </Text>

              {!r.esCorrecta && (

                <Text
                  style={
                    styles.correcta
                  }
                >
                  Correcta:
                  {" "}
                  {r.correcta}
                </Text>
              )}

            </View>
          )
        )}
      </ScrollView>
    );
  }

  // 🔥 PREGUNTA ACTUAL
  const actual =
    quiz[index];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >
      <StatusBar
        barStyle="light-content"
      />

      {/* HERO */}
      <View style={styles.hero}>

        {/* 🔥 IMAGEN GRANDE */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200',
          }}
          style={styles.heroImage}
        />

        {/* OVERLAY OSCURO */}
        <View style={styles.overlay} />

        <View style={styles.heroContent}>

          <Text style={styles.logo}>
            Smart Vial
          </Text>

          <Text style={styles.heroTitle}>
            Simulacro de Conducción
          </Text>

          <Text style={styles.heroSubtitle}>
            Prepárate para el examen
            real con preguntas tipo
            tránsito
          </Text>

        </View>

      </View>

      {/* PROGRESO */}
      <View style={styles.progressContainer}>

        <View style={styles.progressTop}>

          <Text style={styles.progressText}>
            Pregunta {index + 1}
          </Text>

          <Text style={styles.progressText}>
            {quiz.length}
          </Text>

        </View>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${
                  ((index + 1) /
                    quiz.length) *
                  100
                }%`,
              },
            ]}
          />
        </View>

      </View>

      {/* CARD */}
      <View style={styles.card}>

        <Text style={styles.category}>
          {actual.categoria}
        </Text>

        <Text style={styles.pregunta}>
          {actual.pregunta}
        </Text>

        {actual.imagen && (

          <Image
            source={{
              uri:
                actual.imagen,
            }}
            style={styles.imagen}
          />
        )}

        {/* OPCIONES */}
        {actual.opciones.map(
          (op, i) => (

            <TouchableOpacity
              key={i}
              style={styles.optionBtn}
              activeOpacity={0.9}
              onPress={() =>
                responder(i)
              }
            >
              <View
                style={
                  styles.optionCircle
                }
              >
                <Text
                  style={
                    styles.optionLetter
                  }
                >
                  {
                    String.fromCharCode(
                      65 + i
                    )
                  }
                </Text>
              </View>

              <Text
                style={
                  styles.optionText
                }
              >
                {op}
              </Text>

            </TouchableOpacity>
          )
        )}

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f8ff",
  },

  loadingText: {
    fontSize: 16,
    color: "#1e2a78",
    fontWeight: "700",
  },

  // 🔥 HERO
  hero: {
    height: 290,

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
    backgroundColor:
      "rgba(16,24,40,0.58)",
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
    fontSize: 32,
    fontWeight: "800",
  },

  heroSubtitle: {
    color:
      "rgba(255,255,255,0.92)",

    marginTop: 10,

    lineHeight: 24,

    fontSize: 15,
  },

  // 🔥 PROGRESO
  progressContainer: {
    marginHorizontal: 20,
    marginTop: -25,

    backgroundColor: "#fff",

    borderRadius: 22,

    padding: 18,

    shadowColor: "#304ffe",

    shadowOpacity: 0.12,

    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 6,
  },

  progressTop: {
    flexDirection: "row",
    justifyContent:
      "space-between",

    marginBottom: 10,
  },

  progressText: {
    color: "#1e2a78",
    fontWeight: "700",
    fontSize: 13,
  },

  progressBar: {
    height: 10,
    backgroundColor: "#eef2ff",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#304ffe",
    borderRadius: 10,
  },

  // 🔥 CARD
  card: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: 22,

    borderRadius: 30,

    padding: 22,

    marginBottom: 40,

    shadowColor: "#304ffe",

    shadowOpacity: 0.1,

    shadowRadius: 12,

    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 6,
  },

  category: {
    alignSelf: "flex-start",

    backgroundColor: "#eef2ff",

    color: "#304ffe",

    paddingHorizontal: 14,
    paddingVertical: 7,

    borderRadius: 12,

    fontWeight: "700",

    fontSize: 12,

    marginBottom: 18,
  },

  pregunta: {
    fontSize: 21,
    color: "#1e2a78",
    fontWeight: "800",

    lineHeight: 32,

    marginBottom: 20,
  },

  imagen: {
    width: "100%",
    height: 190,

    resizeMode: "contain",

    borderRadius: 20,

    marginBottom: 20,

    backgroundColor: "#f8f9ff",
  },

  // 🔥 OPCIONES
  optionBtn: {
    backgroundColor: "#fff",

    borderWidth: 1,
    borderColor: "#eef2ff",

    borderRadius: 22,

    padding: 16,

    marginBottom: 14,

    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#304ffe",

    shadowOpacity: 0.04,

    shadowRadius: 6,

    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  optionCircle: {
    width: 38,
    height: 38,

    borderRadius: 20,

    backgroundColor: "#304ffe",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 14,
  },

  optionLetter: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },

  optionText: {
    flex: 1,

    color: "#1e2a78",

    fontSize: 15,

    fontWeight: "600",

    lineHeight: 24,
  },

  // 🔥 RESULTADOS
  resultCard: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    marginTop: -35,

    borderRadius: 30,

    padding: 26,

    alignItems: "center",

    shadowColor: "#304ffe",

    shadowOpacity: 0.1,

    shadowRadius: 12,

    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 6,
  },

  resultado: {
    fontSize: 52,
    fontWeight: "900",
    color: "#1e2a78",
  },

  resultadoTexto: {
    marginTop: 10,

    color: "#676360",

    fontSize: 15,

    textAlign: "center",
  },

  statsRow: {
    flexDirection: "row",

    marginTop: 26,

    gap: 14,
  },

  statBox: {
    backgroundColor: "#f8f9ff",

    borderRadius: 20,

    paddingVertical: 18,
    paddingHorizontal: 26,

    alignItems: "center",
  },

  statNumero: {
    fontSize: 24,
    fontWeight: "800",
    color: "#304ffe",
  },

  statTexto: {
    marginTop: 6,

    color: "#676360",

    fontWeight: "600",
  },

  retryBtn: {
    backgroundColor: "#f4b400",

    width: "100%",

    marginTop: 28,

    paddingVertical: 16,

    borderRadius: 18,

    alignItems: "center",

    shadowColor: "#f4b400",

    shadowOpacity: 0.35,

    shadowRadius: 8,

    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 5,
  },

  retryText: {
    color: "#1e2a78",

    fontWeight: "800",

    fontSize: 15,
  },

  reviewTitle: {
    fontSize: 24,

    fontWeight: "800",

    color: "#1e2a78",

    marginHorizontal: 22,

    marginTop: 30,
    marginBottom: 14,
  },

  reviewCard: {
    backgroundColor: "#fff",

    marginHorizontal: 20,

    borderRadius: 22,

    padding: 18,

    marginBottom: 14,

    shadowColor: "#304ffe",

    shadowOpacity: 0.06,

    shadowRadius: 6,

    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 3,
  },

  reviewQuestion: {
    color: "#1e2a78",

    fontWeight: "700",

    fontSize: 15,

    lineHeight: 24,
  },

  reviewAnswer: {
    marginTop: 10,

    fontWeight: "700",

    fontSize: 14,
  },

  correcta: {
    marginTop: 6,

    color: "#1ea55b",

    fontWeight: "700",
  },
});