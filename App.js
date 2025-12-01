import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GluestackUIProvider } from './gluestack-ui-provider';
import FormsScreen from './screens/FormsScreen';
import ProfileScreen from './screens/ProfileScreen';
import DisplayScreen from './screens/DisplayScreen';
import FirebaseScreen from "./screens/FirebaseScreen";



const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <GluestackUIProvider>
      <NavigationContainer>
        <Drawer.Navigator initialRouteName="Forms">
          <Drawer.Screen
            name="Forms"
            component={FormsScreen}
            options={{ title: 'Formulario' }}
          />
          <Drawer.Screen
            name="Profile"
            component={ProfileScreen}
            options={{ title: 'Perfil' }}
          />
          <Drawer.Screen name="Display" component={DisplayScreen} />

          <Drawer.Screen
            name="Firebase"
            component={FirebaseScreen}
            options={{ title: "Usuarios Firebase" }}
          />


        </Drawer.Navigator>
      </NavigationContainer>
    </GluestackUIProvider>
  );
}
