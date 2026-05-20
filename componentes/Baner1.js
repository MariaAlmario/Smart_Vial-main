import React from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";

export default function Baner1() {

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

      {/* 🔥 HERO */}
      <View style={styles.hero}>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200",
          }}
          style={styles.heroImage}
        />

        <View style={styles.overlay} />

        <View style={styles.heroContent}>

          <Text style={styles.logo}>
            Smart Vial
          </Text>

          <Text style={styles.heroTitle}>
            Nuevos Exámenes CALE
          </Text>

        </View>

      </View>

      {/* 🔥 CARD PRINCIPAL */}
      <View style={styles.mainCard}>

        <View style={styles.badge}>

          <Text style={styles.badgeText}>
            Actualización 2026
          </Text>

        </View>

        <Text style={styles.cardTitle}>
          ¿Qué son los CALE?
        </Text>

        <Text style={styles.texto}>
          El proceso para sacar o
          renovar la licencia de
          conducción en Colombia
          podría encarecerse por la
          implementación de los
          Centros de Apoyo Logístico
          y de Evaluación CALE,
          encargados de las pruebas
          teórica y práctica.
        </Text>

        <Text style={styles.texto}>
          Aunque buscan mayor rigor,
          transparencia y seguridad
          vial, también implican
          nuevos costos para los
          aspirantes, por lo que se
          recomienda prepararse muy
          bien antes de presentar las
          evaluaciones.
        </Text>

      </View>

      {/* 🔥 INFO */}
      <View style={styles.infoCard}>

        <View style={styles.iconBox}>
          <Text style={styles.icon}>
            📘
          </Text>
        </View>

        <View style={styles.infoContent}>

          <Text style={styles.infoTitle}>
            Evaluaciones Oficiales
          </Text>

          <Text style={styles.infoText}>
            Los CALE aplicarán las
            pruebas teóricas y
            prácticas que determinarán
            si el aspirante domina las
            normas de tránsito, la
            seguridad vial y las
            habilidades de conducción.
          </Text>

        </View>

      </View>

      {/* 🔥 COSTOS ACTUALES */}
      <View style={styles.card}>

        <View style={styles.cardHeader}>

          <View style={styles.smallDot} />

          <Text style={styles.subTitulo}>
            Costos Actuales
          </Text>

        </View>

        <Text style={styles.texto}>
          Actualmente, el curso de
          conducción B1 cuesta entre
          $1.100.000 y $1.300.000 e
          incluye varios trámites
          oficiales.
        </Text>

        <Text style={styles.texto}>
          Sumando exámenes médicos y
          derechos de licencia, el
          valor total para carro ronda
          los $1.762.900 y para moto
          cerca de $1.300.000.
        </Text>

      </View>

      {/* 🔥 COSTOS CON CALE */}
      <View style={styles.card}>

        <View style={styles.cardHeader}>

          <View style={styles.smallDot} />

          <Text style={styles.subTitulo}>
            Costos con CALE
          </Text>

        </View>

        <Text style={styles.texto}>
          Cuando entren en
          funcionamiento los CALE,
          los aspirantes deberán pagar
          por separado los exámenes
          teóricos y prácticos.
        </Text>

        {/* 🔥 LISTA */}
        <View style={styles.priceBox}>

          <Text style={styles.priceLabel}>
             Examen teórico
          </Text>

          <Text style={styles.price}>
            $108.589
          </Text>

        </View>

        <View style={styles.priceBox}>

          <Text style={styles.priceLabel}>
             Examen práctico
          </Text>

          <Text style={styles.price}>
            $512.512 - $582.221
          </Text>

        </View>

      </View>

      {/* 🔥 RECOMENDACIÓN */}
      <View style={styles.tipCard}>

        <Text style={styles.tipTitle}>
          Recomendación
        </Text>

        <Text style={styles.tipText}>
          Prepararte correctamente
          antes de presentar los
          exámenes puede ayudarte a
          evitar reprobar y generar
          costos adicionales en el
          proceso de licenciamiento.
        </Text>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },

  // 🔥 HERO
  hero: {
    height: 240,

    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,

    overflow: "hidden",

    justifyContent: "flex-end",
  },

  heroImage: {
    position: "absolute",

    width: "100%",
    height: "100%",

    resizeMode: "cover",
  },

  overlay: {
    position: "absolute",

    width: "100%",
    height: "100%",

    backgroundColor:
      "rgba(10,20,40,0.45)",
  },

  heroContent: {
    paddingHorizontal: 24,

    paddingBottom: 70,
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
    color:
      "rgba(255,255,255,0.92)",

    marginTop: 10,

    lineHeight: 24,

    fontSize: 15,
  },

  // 🔥 CARD PRINCIPAL
  mainCard: {
    backgroundColor: "#fff",

    marginHorizontal: 18,

    marginTop: -30,

    borderRadius: 34,

    padding: 24,

    borderWidth: 1,
    borderColor: "#eef2ff",

    shadowColor: "#304ffe",

    shadowOpacity: 0.10,

    shadowRadius: 12,

    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 6,
  },

  badge: {
    alignSelf: "flex-start",

    backgroundColor: "#eef2ff",

    paddingVertical: 8,
    paddingHorizontal: 14,

    borderRadius: 20,

    marginBottom: 18,
  },

  badgeText: {
    color: "#304ffe",

    fontWeight: "700",

    fontSize: 12,
  },

  cardTitle: {
    fontSize: 26,

    fontWeight: "800",

    color: "#1e2a78",

    marginBottom: 18,
  },

  texto: {
    color: "#555",

    fontSize: 15,

    lineHeight: 28,

    marginBottom: 16,
  },

  // 🔥 INFO CARD
  infoCard: {
    backgroundColor: "#fff",

    marginHorizontal: 18,

    marginTop: 20,

    borderRadius: 30,

    padding: 22,

    flexDirection: "row",

    borderWidth: 1,
    borderColor: "#eef2ff",

    shadowColor: "#304ffe",

    shadowOpacity: 0.08,

    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 5,
  },

  iconBox: {
    width: 65,
    height: 65,

    borderRadius: 22,

    backgroundColor: "#eef2ff",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 16,
  },

  icon: {
    fontSize: 30,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    color: "#1e2a78",

    fontWeight: "800",

    fontSize: 18,

    marginBottom: 10,
  },

  infoText: {
    color: "#555",

    lineHeight: 24,

    fontSize: 14,
  },

  // 🔥 CARDS
  card: {
    backgroundColor: "#fff",

    marginHorizontal: 18,

    marginTop: 20,

    borderRadius: 30,

    padding: 24,

    borderWidth: 1,
    borderColor: "#eef2ff",

    shadowColor: "#304ffe",

    shadowOpacity: 0.08,

    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 5,
  },

  cardHeader: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 18,
  },

  smallDot: {
    width: 12,
    height: 12,

    borderRadius: 10,

    backgroundColor: "#304ffe",

    marginRight: 12,
  },

  subTitulo: {
    fontSize: 20,

    fontWeight: "800",

    color: "#1e2a78",
  },

  // 🔥 PRECIOS
  priceBox: {
    backgroundColor: "#f8f9ff",

    borderRadius: 22,

    borderWidth: 1,
    borderColor: "#eef2ff",

    paddingVertical: 18,
    paddingHorizontal: 18,

    marginTop: 10,
  },

  priceLabel: {
    color: "#1e2a78",

    fontWeight: "700",

    marginBottom: 10,

    fontSize: 15,
  },

  price: {
    color: "#0f9d58",

    fontWeight: "800",

    fontSize: 20,
  },

  // 🔥 TIP
  tipCard: {
    backgroundColor: "#f4b400",

    marginHorizontal: 18,

    marginTop: 22,

    marginBottom: 80,

    borderRadius: 30,

    padding: 24,
  },

  tipTitle: {
    color: "#1e2a78",

    fontWeight: "800",

    fontSize: 22,

    marginBottom: 14,
  },

  tipText: {
    color:
      "rgba(255,255,255,0.92)",

    lineHeight: 26,

    fontSize: 15,
  },

});