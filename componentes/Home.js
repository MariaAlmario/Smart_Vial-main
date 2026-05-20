// Importacion de React y hooks para manejo de estado, referencias y efectos
import React, { useEffect, useRef, useState } from 'react';

// Componentes de React Native utilizados en la pantalla principal
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Image,
  ScrollView,
} from 'react-native';

// Componente que respeta las areas seguras del dispositivo como el notch
import { SafeAreaView } from 'react-native-safe-area-context';

// Obtiene el ancho de la pantalla del dispositivo para calcular el tamano del slider
const { width } = Dimensions.get('window');

// Ancho de cada banner del slider, equivale al 90% del ancho de la pantalla
const SLIDER_WIDTH = width * 0.90;

// Datos de los banners que se muestran en el slider de la pantalla principal
// Cada banner tiene titulo, descripcion, imagen, colores y ruta de navegacion
const banners = [
  {
    id: '1',
    titulo: 'Mas dificultad ',
    descripcion: 'Nuevos exámenes de conducción',
    boton: 'Ver más',
    imagen: 'https://cdn-icons-png.flaticon.com/128/15532/15532224.png',
    color1: '#1e2a78',
    color2: '#304ffe',
    ruta: 'Baner1',
  },
  {
    id: '2',
    titulo: '¿Pico y placa?',
    descripcion: 'Consulta restricciones y próximos días',
    boton: 'Consultar',
    imagen: 'https://cdn-icons-png.flaticon.com/128/4924/4924519.png',
    color1: '#f4b400',
    color2: '#ffcb2f',
    ruta: 'Baner2',
  },
  {
    id: '3',
    titulo: 'Gestiona documentos',
    descripcion: 'Todo en un solo lugar',
    boton: 'Abrir',
    imagen: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    color1: '#1e2a78',
    color2: '#1f2937',
    ruta: 'Baner3',
  },
];

// Datos de las opciones del grid de funcionalidades
// Cada opcion tiene titulo, imagen y ruta de navegacion
const opciones = [
  {
    id: '1',
    titulo: 'Infracciones',
    imagen: 'https://cdn-icons-png.flaticon.com/512/2333/2333368.png',
    ruta: 'Infracciones',
  },
  {
    id: '2',
    titulo: 'Examen',
    imagen: 'https://cdn-icons-png.flaticon.com/128/3277/3277169.png',
    ruta: 'Examen',
  },
  {
    id: '3',
    titulo: 'Pico y Placa',
    imagen: 'https://cdn-icons-png.flaticon.com/128/9856/9856906.png',
    ruta: 'PicoPlaca',
  },
  {
    id: '4',
    titulo: 'Academias',
    imagen: 'https://cdn-icons-png.flaticon.com/128/3063/3063822.png',
    ruta: 'Academias',
  },
  {
    id: '5',
    titulo: 'Mis Vehiculos',
    imagen: 'https://cdn-icons-png.flaticon.com/128/1768/1768214.png',
    ruta: 'MisVehiculos',
  },
];

// Componente principal de la pantalla de inicio
export default function Home({ navigation }) {

  // Estado que indica el indice del banner activo en el slider
  const [active, setActive] = useState(0);

  // Referencia al FlatList del slider para controlar el desplazamiento programaticamente
  const flatRef = useRef();

  // Efecto que implementa el desplazamiento automatico del slider cada 3.5 segundos
  useEffect(() => {
    const interval = setInterval(() => {

      // Calcula el indice del siguiente banner de forma ciclica
      const next = (active + 1) % banners.length;

      // Desplaza el slider al siguiente banner con animacion
      flatRef.current?.scrollToOffset({
        offset: next * (SLIDER_WIDTH + 12),
        animated: true,
      });

      // Actualiza el estado del banner activo
      setActive(next);

    }, 3500);

    // Limpia el intervalo cuando el componente se desmonta o el estado cambia
    return () => clearInterval(interval);

  }, [active]);

  // Funcion que renderiza cada banner individual dentro del slider
  const renderBanner = ({ item }) => (
    <View
      style={[
        styles.banner,
        { backgroundColor: item.color1 },  // Aplica el color de fondo segun el banner
      ]}
    >
      {/* Circulo decorativo de fondo con color secundario del banner */}
      <View
        style={[
          styles.circle,
          { backgroundColor: item.color2 },
        ]}
      />

      {/* Contenido textual y boton del banner */}
      <View style={styles.bannerContent}>
        <Text style={styles.bannerTitle}>{item.titulo}</Text>
        <Text style={styles.bannerDesc}>{item.descripcion}</Text>

        {/* Boton que navega a la pantalla correspondiente al banner */}
        <TouchableOpacity
          style={styles.bannerBtn}
          onPress={() => navigation.navigate(item.ruta)}
        >
          <Text style={styles.bannerBtnText}>{item.boton}</Text>
        </TouchableOpacity>
      </View>

      {/* Imagen ilustrativa del banner posicionada en la esquina inferior derecha */}
      <Image
        source={{ uri: item.imagen }}
        style={styles.bannerImage}
        resizeMode="contain"
      />
    </View>
  );

  return (

    // Contenedor seguro que respeta las areas del sistema operativo
    <SafeAreaView style={styles.container}>

      {/* Configura el estilo de la barra de estado del dispositivo */}
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >

        {/* Encabezado con el nombre y eslogan de la aplicacion */}
        <View style={styles.header}>
          <Text style={styles.title}>Smart Vial</Text>
          <Text style={styles.subtitle}>Tu mano derecha en la vía</Text>
        </View>

        {/* Slider horizontal de banners con desplazamiento automatico */}
        <FlatList
          ref={flatRef}
          data={banners}
          renderItem={renderBanner}
          horizontal                          // Orientacion horizontal del listado
          pagingEnabled={false}
          snapToInterval={SLIDER_WIDTH + 12}  // Distancia de ajuste entre banners
          decelerationRate="fast"             // Velocidad de frenado al soltar el slider
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 15,
          }}
          // Separador de 12 puntos entre cada banner
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
          // Actualiza el banner activo cuando el usuario deja de desplazar el slider
          onMomentumScrollEnd={(e) => {
            const index = Math.round(
              e.nativeEvent.contentOffset.x / (SLIDER_WIDTH + 12)
            );
            setActive(index);
          }}
        />

        {/* Indicadores de posicion del slider, uno por cada banner */}
        <View style={styles.dots}>
          {banners.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === active && styles.dotActive,  // Resalta el punto del banner activo
              ]}
            />
          ))}
        </View>

        {/* Seccion de acceso rapido a las funcionalidades principales de la app */}
        <View style={styles.sectionContainer}>

          {/* Encabezado de la seccion de funcionalidades */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Funcionalidades</Text>
            <Text style={styles.sectionSubtitle}>
              Accede rápidamente a todas las herramientas
            </Text>
          </View>

          {/* Grid de tarjetas con acceso directo a cada funcionalidad */}
          <View style={styles.grid}>
            {opciones.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                activeOpacity={0.9}
                onPress={() => navigation.navigate(item.ruta)}
              >
                {/* Contenedor circular del icono de la funcionalidad */}
                <View style={styles.iconContainer}>
                  <Image
                    source={{ uri: item.imagen }}
                    style={styles.iconoImg}
                    resizeMode="contain"
                  />
                </View>

                {/* Nombre de la funcionalidad debajo del icono */}
                <Text style={styles.texto}>{item.titulo}</Text>
              </TouchableOpacity>
            ))}
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Definicion de los estilos visuales de todos los componentes de la pantalla
const styles = StyleSheet.create({

  // Contenedor principal con fondo claro
  container: {
    flex: 1,
    backgroundColor: '#f5f8ff',
  },

  // Encabezado superior con nombre y eslogan de la app
  header: {
    paddingHorizontal: 22,
    paddingTop: 5,
    paddingBottom: 14,
  },

  // Estilo del nombre principal de la aplicacion
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1e2a78',
  },

  // Estilo del eslogan debajo del nombre
  subtitle: {
    fontSize: 14,
    color: '#676360',
    marginTop: 4,
  },

  // Estilo de cada banner del slider con sombra y bordes redondeados
  banner: {
    width: SLIDER_WIDTH,
    height: 165,
    borderRadius: 30,
    padding: 22,
    overflow: 'hidden',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 7,
  },

  // Circulo decorativo de fondo posicionado en la esquina superior derecha del banner
  circle: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    right: -70,
    top: -50,
    opacity: 0.22,
  },

  // Contenedor del texto y boton dentro del banner, ocupa el 60% del ancho
  bannerContent: {
    width: '60%',
    zIndex: 2,
  },

  // Estilo del titulo del banner
  bannerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },

  // Estilo de la descripcion del banner
  bannerDesc: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 19,
  },

  // Estilo del boton de accion dentro del banner
  bannerBtn: {
    marginTop: 18,
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },

  // Estilo del texto del boton del banner
  bannerBtnText: {
    color: '#1e2a78',
    fontWeight: '800',
    fontSize: 13,
  },

  // Imagen ilustrativa posicionada en la esquina inferior derecha del banner
  bannerImage: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 110,
    height: 110,
  },

  // Contenedor de los puntos indicadores del slider
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 24,
  },

  // Estilo base de cada punto indicador
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d4dbff',
    marginHorizontal: 5,
  },

  // Estilo del punto indicador activo, mas ancho y de color azul
  dotActive: {
    width: 22,
    backgroundColor: '#304ffe',
  },

  // Contenedor de la seccion de funcionalidades con fondo amarillo semitransparente
  sectionContainer: {
    backgroundColor: '#f4b30097',
    marginHorizontal: 16,
    borderRadius: 30,
    paddingTop: 20,
    paddingBottom: 25,
    shadowColor: '#304ffe',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  // Contenedor del encabezado de la seccion de funcionalidades
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  // Estilo del titulo de la seccion de funcionalidades
  sectionTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#1e2a78',
  },

  // Estilo del subtitulo de la seccion de funcionalidades
  sectionSubtitle: {
    color: '#1e2a78',
    marginTop: 4,
    fontSize: 13,
  },

  // Contenedor del grid de tarjetas en dos columnas
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',              // Permite que las tarjetas pasen a la siguiente fila
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },

  // Estilo de cada tarjeta de funcionalidad en el grid
  card: {
    width: '47%',                  // Dos columnas con un pequeno espacio entre ellas
    backgroundColor: '#fff',
    marginBottom: 18,
    borderRadius: 26,
    paddingVertical: 28,
    alignItems: 'center',
    shadowColor: '#304ffe',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 7,
  },

  // Contenedor circular del icono dentro de cada tarjeta
  iconContainer: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#eef2ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  // Estilo de la imagen del icono dentro del contenedor circular
  iconoImg: {
    width: 42,
    height: 42,
  },

  // Estilo del texto del nombre de la funcionalidad
  texto: {
    fontSize: 15,
    color: '#1e2a78',
    fontWeight: '700',
    textAlign: 'center',
  },
});