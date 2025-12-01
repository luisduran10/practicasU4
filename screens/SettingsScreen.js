import React, { useState } from 'react';
import {
  VStack,
  Text,
  Switch,
  HStack,
  Button,
} from '@gluestack-ui/themed';
import { useNavigation } from '@react-navigation/native';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const navigation = useNavigation();

  return (
    <VStack p="$5" space="lg">
      <Text size="2xl" bold>
        Configuración
      </Text>

      <HStack alignItems="center" space="md">
        <Text>Modo oscuro:</Text>
        <Switch
          value={darkMode}
          onValueChange={() => setDarkMode(!darkMode)}
        />
      </HStack>

      <HStack alignItems="center" space="md">
        <Text>Notificaciones:</Text>
        <Switch defaultValue={true} />
      </HStack>

      <Button mt="$5" onPress={() => navigation.navigate('Profile')}>
        Ir al Perfil
      </Button>
    </VStack>
  );
}
