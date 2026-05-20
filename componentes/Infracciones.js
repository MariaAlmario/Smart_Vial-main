// Importacion de React y hook para manejo de estado
import React, { useState } from 'react';

// Componentes de React Native utilizados en la pantalla de busqueda de infracciones
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Image,
  ImageBackground,
} from 'react-native';

// Datos locales de infracciones almacenados en un archivo JSON
import infracciones from '../assets/data/infracciones.json';

// Componente principal de la pantalla de consulta de infracciones
export default function BuscarInfraccion() {

  // Estado para el codigo de infraccion ingresado por el usuario
  const [codigo, setCodigo] = useState('');

  // Estado que almacena el resultado de la busqueda, null si no hay resultado
  const [resultado, setResultado] = useState(null);

  // Funcion que busca una infraccion en el archivo JSON segun el codigo ingresado
  const buscarInfraccion = () => {

    // Compara el codigo ingresado con los codigos del JSON ignorando mayusculas y minusculas
    const busqueda = infracciones.find(
      (item) => item.codigo.toUpperCase() === codigo.toUpperCase()
    );

    // Guarda el resultado encontrado o null si no existe
    setResultado(busqueda || null);
  };

  // Funcion que retorna un color segun la categoria de la infraccion
  // Cada letra representa una categoria con diferente nivel de gravedad
  const getColor = (codigo) => {

    // Obtiene la primera letra del codigo para determinar la categoria
    const letra = codigo.charAt(0);

    switch (letra) {
      case 'A': return '#2ecc71';  // Verde: infracciones leves
      case 'B': return '#3498db';  // Azul
      case 'C': return '#f1c40f';  // Amarillo
      case 'D': return '#e67e22';  // Naranja
      case 'E': return '#e74c3c';  // Rojo: infracciones graves
      case 'F': return '#9b59b6';  // Morado
      case 'G': return '#95a5a6';  // Gris
      case 'H': return '#34495e';  // Gris oscuro
      default:  return '#304ffe';  // Azul por defecto para codigos no reconocidos
    }
  };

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

        {/* Imagen de fondo del hero con estilos de borde redondeado */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200',
          }}
          style={styles.heroBg}
          imageStyle={styles.heroBgImage}
        >

          {/* Capa oscura semitransparente sobre la imagen para mejorar la legibilidad */}
          <View style={styles.overlay} />

          {/* Nombre de la aplicacion */}
          <Text style={styles.logo}>Smart Vial</Text>

          {/* Titulo principal de la pantalla */}
          <Text style={styles.heroTitle}>Consulta de infracciones</Text>

        </ImageBackground>
      </View>

      {/* Tarjeta principal que contiene el formulario de busqueda y el resultado */}
      <View style={styles.card}>

        {/* Etiqueta del campo de busqueda */}
        <Text style={styles.label}>Código de infracción</Text>

        {/* Campo de texto para ingresar el codigo de infraccion */}
        <TextInput
          placeholder="Ej: C14"
          placeholderTextColor="#999"
          value={codigo}
          onChangeText={setCodigo}
          autoCapitalize="characters"  // Fuerza mayusculas automaticamente
          style={styles.input}
        />

        {/* Boton que ejecuta la busqueda de la infraccion */}
        <TouchableOpacity
          style={styles.boton}
          activeOpacity={0.9}
          onPress={buscarInfraccion}
        >
          <Text style={styles.botonTexto}>Buscar infracción</Text>
        </TouchableOpacity>

        {/* Muestra el resultado si se encontro la infraccion */}
        {resultado ? (

          // Tarjeta del resultado con borde izquierdo de color segun la categoria
          <View
            style={[
              styles.resultadoCard,
              { borderLeftColor: getColor(resultado.codigo) },
            ]}
          >

            {/* Etiqueta con el codigo de la infraccion encontrada */}
            <View style={styles.codigoBox}>
              <Text style={styles.codigo}>{resultado.codigo}</Text>
            </View>

            {/* Descripcion detallada de la infraccion */}
            <Text style={styles.descripcion}>{resultado.descripcion}</Text>

            {/* Fila con informacion adicional de tipo de infraccion y valor de la multa */}
            <View style={styles.infoRow}>

              {/* Columna con el tipo de infraccion */}
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Tipo</Text>
                <Text style={styles.infoValor}>{resultado.tipo}</Text>
              </View>

              {/* Columna con el valor de la multa */}
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Multa</Text>
                <Text style={styles.multa}>{resultado.valor_multa}</Text>
              </View>

            </View>

          </View>

        ) : codigo !== '' && (

          // Mensaje que se muestra cuando el codigo ingresado no existe en el JSON
          <View style={styles.noCard}>
            <Text style={styles.noEncontrado}>
              No se encontró la infracción ingresada
            </Text>
          </View>
        )}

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

  // Contenedor del hero con margen inferior
  hero: {
    marginBottom: 15,
  },

  // Fondo del hero con imagen y padding para el contenido textual
  heroBg: {
    paddingTop: 70,
    paddingBottom: 70,
    paddingHorizontal: 28,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
  },

  // Estilo aplicado directamente a la imagen de fondo del hero
  heroBgImage: {
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  // Capa oscura semitransparente que cubre toda la imagen del hero
  overlay: {
    ...StyleSheet.absoluteFillObject,  // Ocupa todo el espacio del contenedor padre
    backgroundColor: 'rgba(15,25,80,0.82)',
  },

  // Estilo de una imagen decorativa opcional en el hero
  signal: {
    position: 'absolute',
    width: 90,
    height: 90,
    right: 30,
    bottom: 35,
    opacity: 0.18,
    zIndex: 2,
  },

  // Estilo del nombre de la aplicacion en el hero
  logo: {
    color: '#f4b400',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    zIndex: 5,
  },

  // Estilo del titulo principal del hero
  heroTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    zIndex: 5,
  },

  // Estilo del subtitulo del hero, actualmente no se renderiza en el componente
  heroSubtitle: {
    color: 'rgba(255,255,255,0.88)',
    marginTop: 12,
    fontSize: 15,
    lineHeight: 24,
    zIndex: 5,
  },

  // Tarjeta principal del formulario con sombra y bordes redondeados
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 18,
    marginTop: -35,       // Superpone la tarjeta sobre el hero
    borderRadius: 30,
    padding: 24,
    shadowColor: '#304ffe',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    marginBottom: 40,
  },

  // Estilo de la etiqueta del campo de busqueda
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e2a78',
    marginBottom: 10,
  },

  // Estilo del campo de texto para ingresar el codigo de infraccion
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

  // Estilo del boton de busqueda
  boton: {
    backgroundColor: '#f4b400',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 22,
    shadowColor: '#f4b400',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },

  // Estilo del texto dentro del boton de busqueda
  botonTexto: {
    color: '#1e2a78',
    fontSize: 15,
    fontWeight: '800',
  },

  // Tarjeta que muestra el resultado de la busqueda con borde izquierdo de color
  resultadoCard: {
    marginTop: 28,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 22,
    borderLeftWidth: 8,    // Borde de color que indica la categoria de la infraccion
    shadowColor: '#304ffe',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },

  // Contenedor de la etiqueta del codigo de infraccion
  codigoBox: {
    alignSelf: 'flex-start',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 14,
    marginBottom: 15,
  },

  // Estilo del texto del codigo de infraccion
  codigo: {
    fontSize: 20,
    fontWeight: '800',
    color: '#304ffe',
  },

  // Estilo del texto de descripcion de la infraccion
  descripcion: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
    marginBottom: 22,
  },

  // Fila que contiene las columnas de tipo y multa
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  // Columna individual dentro de la fila de informacion
  infoItem: {
    width: '48%',
    backgroundColor: '#f8f9ff',
    borderRadius: 18,
    padding: 16,
  },

  // Estilo de la etiqueta de cada columna de informacion
  infoLabel: {
    fontSize: 12,
    color: '#777',
    marginBottom: 8,
  },

  // Estilo del valor de la columna de tipo de infraccion
  infoValor: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e2a78',
  },

  // Estilo del valor de la multa resaltado en amarillo
  multa: {
    fontSize: 16,
    fontWeight: '800',
    color: '#f4b400',
  },

  // Tarjeta que se muestra cuando no se encuentra la infraccion buscada
  noCard: {
    marginTop: 25,
    backgroundColor: '#fff4f4',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#ffd6d6',
  },

  // Estilo del mensaje de infraccion no encontrada
  noEncontrado: {
    textAlign: 'center',
    color: '#d63031',
    fontWeight: '600',
    fontSize: 14,
  },
});