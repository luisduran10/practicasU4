import React, { useState, useEffect } from 'react';
import {
  GluestackUIProvider,
  Center,
  VStack,
  HStack,
  Box,
  Heading,
  Text,
  Button,
  ButtonText,
  Icon,
  Image,
  Badge,
  BadgeText,
  BadgeIcon,
} from '@gluestack-ui/themed';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, Animated } from 'react-native';
import { ShoppingCart, Heart, XCircle, Star, CheckCircle } from 'lucide-react-native';
import config from '../gluestack-ui.config';

export default function DisplayScreen() {
  const [showToast, setShowToast] = useState(false);
  const fadeAnim = new Animated.Value(0);

  const data = [
    { cliente: 'Rajesh Kumar', unidades: 10, costo: '$130', status: 'Disponible' },
    { cliente: 'Priya Sharma', unidades: 12, costo: '$210', status: 'Agotado' },
    { cliente: 'Rohit Verma', unidades: 8, costo: '$170', status: 'Disponible' },
    { cliente: 'Anita Singh', unidades: 6, costo: '$140', status: 'Disponible' },
    { cliente: 'Deepak Yadav', unidades: 14, costo: '$250', status: 'Agotado' },
  ];

  const handleAddToCart = () => {
    setShowToast(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Oculta el toast después de 3 segundos
    setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(() => setShowToast(false));
    }, 3000);
  };

  return (
    <GluestackUIProvider config={config}>
      <Box flex={1}>
        {/* --- TOAST personalizado centrado --- */}
        {showToast && (
          <Animated.View
            style={{
              position: 'absolute',
              top: '40%',
              left: '5%',
              right: '5%',
              opacity: fadeAnim,
              zIndex: 100,
            }}
          >
            <Box
              bg="$green100"
              borderRadius="$lg"
              p="$4"
              borderWidth={1}
              borderColor="$green500"
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
              shadowColor="#000"
              shadowOpacity={0.3}
              shadowRadius={4}
              style={{ elevation: 6 }}
            >
              <Icon as={CheckCircle} color="$green700" size="md" mr="$3" />
              <VStack>
                <Heading size="sm" color="$green800">
                  ¡Éxito!
                </Heading>
                <Text color="$green800">
                  Tu producto se agregó al carrito correctamente. ¡Gracias!
                </Text>
              </VStack>
            </Box>
          </Animated.View>
        )}

        {/* --- CONTENIDO PRINCIPAL --- */}
        <LinearGradient
          colors={['#7b2ff7', '#f107a3']}
          style={{ flex: 1, padding: 16 }}
        >
          <ScrollView
            contentContainerStyle={{ alignItems: 'center', paddingBottom: 40 }}
            showsVerticalScrollIndicator={false}
          >
            <VStack space="xl" alignItems="center" width="90%">
              {/* --- CARD PRINCIPAL DEL PRODUCTO --- */}
              <Box
                bg="$white"
                borderRadius="$2xl"
                p="$5"
                w="100%"
                maxWidth={380}
                mt="$4"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 4,
                }}
              >
                {/* --- BADGE (Nuevo + Ícono) --- */}
                <HStack justifyContent="flex-end" mb="$2">
                  <Badge bg="$violet200" borderRadius="$full" px="$3" py="$1">
                    <BadgeIcon as={Star} color="$violet800" mr="$1" />
                    <BadgeText color="$violet800" bold>
                      Nuevo
                    </BadgeText>
                  </Badge>
                </HStack>

                {/* --- Imagen del producto --- */}
                <Center>
                  <Image
                    source={require('../assets/descarga.jpg')}
                    alt="Abrigo para invierno"
                    height={200}
                    width="100%"
                    borderRadius="$xl"
                    mb="$4"
                  />
                </Center>

                {/* --- Texto descriptivo --- */}
                <Text color="$violet600" mb="$1" fontWeight="$bold">
                  Fashion Clothing
                </Text>

                <Heading size="md" color="$black" mb="$2">
                  Abrigo impermeable
                </Heading>

                <Text size="sm" mb="$5" color="$textDark700">
                  Ideal para situaciones donde el clima se encuentre en bajas temperaturas.
                </Text>

                {/* --- Botones con íconos --- */}
                <HStack space="md">
                  <Button
                    flex={1}
                    bg="$violet700"
                    rounded="$lg"
                    onPress={handleAddToCart}
                  >
                    <Icon as={ShoppingCart} color="$white" size="sm" mr="$2" />
                    <ButtonText color="$white">Agregar</ButtonText>
                  </Button>
                  <Button
                    flex={1}
                    variant="outline"
                    borderColor="$violet700"
                    rounded="$lg"
                  >
                    <Icon as={Heart} color="$violet700" size="sm" mr="$2" />
                    <ButtonText color="$violet700">Favorito</ButtonText>
                  </Button>
                </HStack>
              </Box>

              {/* --- CARD con TABLA de ventas --- */}
              <Box
                bg="$white"
                borderRadius="$2xl"
                p="$5"
                w="100%"
                maxWidth={380}
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 4,
                }}
              >
                <Heading size="md" textAlign="center" mb="$4" color="$violet700">
                  Tabla de Ventas
                </Heading>

                {/* Encabezados */}
                <HStack
                  bg="$violet200"
                  justifyContent="space-between"
                  p="$3"
                  rounded="$md"
                  mb="$2"
                >
                  <Text bold flex={1} textAlign="left" color="$violet900">
                    Cliente
                  </Text>
                  <Text bold flex={1} textAlign="center" color="$violet900">
                    Unidades
                  </Text>
                  <Text bold flex={1} textAlign="right" color="$violet900">
                    Costo
                  </Text>
                  <Text bold flex={1} textAlign="center" color="$violet900">
                    ST
                  </Text>
                </HStack>

                {/* Filas */}
                {data.map((row, index) => (
                  <HStack
                    key={index}
                    justifyContent="space-between"
                    p="$3"
                    rounded="$md"
                    mb="$1"
                    bg={index % 2 === 0 ? '$violet50' : '$backgroundLight0'}
                  >
                    <Text flex={1} textAlign="left">
                      {row.cliente}
                    </Text>
                    <Text flex={1} textAlign="center">
                      {row.unidades}
                    </Text>
                    <Text flex={1} textAlign="right">
                      {row.costo}
                    </Text>
                    <Center flex={1}>
                      {row.status === 'Disponible' ? (
                        <Icon as={ShoppingCart} color="$violet700" size="xs" />
                      ) : (
                        <Icon as={XCircle} color="$rose700" size="xs" />
                      )}
                    </Center>
                  </HStack>
                ))}
              </Box>
            </VStack>
          </ScrollView>
        </LinearGradient>
      </Box>
    </GluestackUIProvider>
  );
}
