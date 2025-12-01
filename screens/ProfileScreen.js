import React from 'react';
import {
  VStack,
  HStack,
  Text,
  Box,
  Avatar,
  AvatarFallbackText,
  AvatarImage,
  AvatarBadge,
  Image,
  Icon,
  ScrollView,
  Pressable,
  LinearGradient,
} from '@gluestack-ui/themed';
import { User, Settings } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import SaludoPersonalizado from '../components/SaludoPersonalizado';

export default function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={['#EAF2FF', '#FFFFFF']}
      start={[0, 0]}
      end={[1, 1]}
      style={{ flex: 1 }}
    >
      <ScrollView flex={1} contentContainerStyle={{ padding: 24 }}>
        <VStack flex={1} space="lg">
          {/* Encabezado */}
          <HStack justifyContent="space-between" alignItems="center">
            <HStack alignItems="center" space="sm">
              <Icon as={User} size="xl" color="$blue700" />
              <Text fontSize="$xl" fontWeight="$bold" color="$blue700">
                Perfil del Usuario
              </Text>
            </HStack>
            <Icon as={Settings} size="lg" color="$blue700" />
          </HStack>

          {/* Avatar con tarjeta */}
          <Box
            bg="$white"
            p="$4"
            rounded="$2xl"
            shadowColor="$blue500"
            shadowOffset={{ width: 0, height: 3 }}
            shadowOpacity={0.25}
            shadowRadius={6}
            alignItems="center"
            borderWidth={1}
            borderColor="$blue200"
          >
            <Avatar
              size="xl"
              borderWidth={2}
              borderColor="$blue600"
              shadowColor="$blue500"
              shadowOffset={{ width: 0, height: 4 }}
            >
              <AvatarFallbackText>LAD</AvatarFallbackText>
              <AvatarImage
                source={{
                  uri: 'https://randomuser.me/api/portraits/men/75.jpg',
                }}
                alt="Foto de perfil"
              />
              <AvatarBadge />
            </Avatar>
          </Box>

          {/* Grid simulada con nested */}
          <Box
            bg="#E5EDFF"
            p="$4"
            rounded="$xl"
            shadowColor="$blue300"
            shadowOffset={{ width: 0, height: 3 }}
            shadowOpacity={0.3}
          >
            <VStack space="md" mt="$2">
              {/* Fila 1 */}
              <HStack justifyContent="center" space="lg">
                {[
                  'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
                  'https://cdn-icons-png.flaticon.com/512/1077/1077012.png',
                  'https://cdn-icons-png.flaticon.com/512/847/847969.png',
                ].map((uri, index) => (
                  <Pressable key={index}>
                    <Image
                      size="md"
                      alt={`Imagen ${index + 1}`}
                      borderRadius="$2xl"
                      borderWidth={1}
                      borderColor="$blue200"
                      source={{ uri }}
                    />
                  </Pressable>
                ))}
              </HStack>

              {/* Nested fila 2 */}
              <HStack justifyContent="center" space="lg">
                {[
                  'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
                  'https://cdn-icons-png.flaticon.com/512/4140/4140048.png',
                  'https://cdn-icons-png.flaticon.com/512/145/145867.png',
                ].map((uri, index) => (
                  <Pressable key={index}>
                    <Image
                      size="md"
                      alt={`Imagen ${index + 4}`}
                      borderRadius="$2xl"
                      borderWidth={1}
                      borderColor="$blue200"
                      source={{ uri }}
                    />
                  </Pressable>
                ))}
              </HStack>
            </VStack>
          </Box>

          {/* Información adicional */}
          <Box
            bg="$blue50"
            p="$4"
            rounded="$lg"
            shadowColor="$blue300"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.4}
          >
            <Text fontWeight="$bold" color="$blue700" mb="$2">
            Información Adicional del Usuario:
          </Text>
          <Text>Estado donde vive: Aguascalientes</Text>
          <Text>Rol: Ing. en Tecnologías de la información y comunicaiones</Text>
          </Box>

          {/* Componente creado */}
          <SaludoPersonalizado />
        </VStack>
      </ScrollView>
    </LinearGradient>
  );
}
