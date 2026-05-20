// Importaciones principales de React y hooks necesarios
import React, { useEffect, useState } from 'react';

// Componentes de React Native para la interfaz
import { View, ActivityIndicator } from 'react-native';

// Contenedor principal de navegacion
import { NavigationContainer } from '@react-navigation/native';

// Navegadores: stack para pantallas apiladas y tabs para la barra inferior
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Funcion de Firebase para detectar cambios en el estado de autenticacion
import { onAuthStateChanged } from 'firebase/auth';

// Configuracion de Firebase con la instancia de autenticacion
import { auth } from './firebase/firebaseConfig';

// Libreria de iconos vectoriales
import { Ionicons } from "@expo/vector-icons";

// Importacion de todas las pantallas de la aplicacion
import Login from './componentes/Login';
import Registro from './componentes/Registro';
import Home from './componentes/Home';
import Perfil from './componentes/Perfil';
import PicoPlaca from './componentes/PicoPlaca';
import Examen from './componentes/Examen';
import Infracciones from './componentes/Infracciones';
import Logout from './componentes/Logout';
import Baner1 from './componentes/Baner1';
import Baner2 from './componentes/Baner2';
import Baner3 from './componentes/Baner3';
import Academias from './componentes/Academias';
import MisVehiculos from './componentes/MisVehiculos';

// Instancias de los navegadores de tabs y stack
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack de navegacion del Home que agrupa todas las pantallas internas
// Permite navegar entre Home y las demas pantallas sin salir del tab principal
function HomeStack() {
  return (
    <Stack.Navigator>
      {/* Pantalla principal del home */}
      <Stack.Screen
        name="HomeMain"
        component={Home}
        options={{ title: "Inicio" }}
      />

      {/* Pantallas de banners informativos */}
      <Stack.Screen name="Baner1" component={Baner1} />
      <Stack.Screen name="Baner2" component={Baner2} />
      <Stack.Screen name="Baner3" component={Baner3} />

      {/* Pantallas de funcionalidades principales */}
      <Stack.Screen name="Examen" component={Examen} />
      <Stack.Screen name="Infracciones" component={Infracciones} />
      <Stack.Screen name="Academias" component={Academias} />
      <Stack.Screen name="MisVehiculos" component={MisVehiculos} />
      <Stack.Screen name="PicoPlaca" component={PicoPlaca} />
    </Stack.Navigator>
  );
}

// Componente principal de la aplicacion
export default function App() {
  // Estado que almacena el usuario autenticado, null si no hay sesion activa
  const [usuario, setUsuario] = useState(null);

  // Estado que controla si la app esta verificando la sesion del usuario
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Suscripcion al estado de autenticacion de Firebase
    // Se ejecuta cada vez que el usuario inicia o cierra sesion
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);   // Guarda el usuario autenticado o null si no hay sesion
      setCargando(false); // Indica que ya termino de verificar la sesion
    });

    // Cancela la suscripcion cuando el componente se desmonta
    return unsubscribe;
  }, []);

  // Mientras se verifica el estado de autenticacion, muestra un indicador de carga
  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    // Contenedor principal que habilita la navegacion en toda la app
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // Oculta el header superior en todas las pantallas
          headerShown: false,

          // Iconos dinamicos segun la pantalla activa en la barra de tabs
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            // Asigna el icono correspondiente segun el nombre de la ruta
            if (route.name === "Home") iconName = "home";
            else if (route.name === "Perfil") iconName = "person";
            else if (route.name === "Logout") iconName = "log-out";

            return (
              <Ionicons name={iconName} size={size} color={color} />
            );
          },

          // Color del icono y texto cuando el tab esta activo
          tabBarActiveTintColor: "#1e2a78",

          // Color del icono y texto cuando el tab esta inactivo
          tabBarInactiveTintColor: "#999",

          // Estilos visuales de la barra de navegacion inferior
          tabBarStyle: {
            backgroundColor: "#fff",
            height: 70,
            borderTopWidth: 0,
            borderTopLeftRadius: 20,   // Bordes redondeados superiores
            borderTopRightRadius: 20,
            position: "absolute",      // Flota sobre el contenido
          },

          // Estilo del texto de las etiquetas en la barra de tabs
          tabBarLabelStyle: {
            fontSize: 12,
            marginBottom: 5,
          },
        })}
      >
        {/* Muestra las pantallas segun si el usuario tiene sesion activa o no */}
        {usuario ? (
          <>
            {/* Pantallas disponibles para usuarios autenticados */}

            {/* Tab de Home con diseno destacado y efecto flotante */}
            <Tab.Screen
              name="Home"
              component={HomeStack}
              options={{
                // Icono personalizado con fondo azul y efecto flotante
                tabBarIcon: ({ focused }) => (
                  <View
                    style={{
                      backgroundColor: "#1e2a78",
                      padding: 12,
                      borderRadius: 30,
                      marginBottom: 20, // Efecto flotante sobre la barra
                    }}
                  >
                    <Ionicons name="home" size={22} color="#fff" />
                  </View>
                ),
                tabBarLabel: "Inicio",
              }}
            />

            {/* Tab de perfil del usuario */}
            <Tab.Screen name="Perfil" component={Perfil} />

            {/* Tab para cerrar sesion */}
            <Tab.Screen name="Logout" component={Logout} />
          </>
        ) : (
          <>
            {/* Pantallas disponibles para usuarios sin sesion activa */}

            {/* Pantalla de inicio de sesion */}
            <Tab.Screen name="Login" component={Login} />

            {/* Pantalla de registro de nuevo usuario */}
            <Tab.Screen name="Registro" component={Registro} />
          </>
        )}
      </Tab.Navigator>
    </NavigationContainer>
  );
}