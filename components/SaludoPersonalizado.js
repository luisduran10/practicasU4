import React, { useState, useEffect } from 'react';
import { VStack, Text, Box } from '@gluestack-ui/themed';

export default function SaludoPersonalizado() {
  const [saludo, setSaludo] = useState('');

  useEffect(() => {
    const hora = new Date().getHours();
    if (hora < 12) {
      setSaludo('Buenos días');
    } else if (hora < 18) {
      setSaludo('Buenas tardes');
    } else {
      setSaludo('Buenas noches');
    }
  }, []);

  return (
    <Box bg="$blue50" p="$4" rounded="$lg" alignItems="center" mt="$4">
      <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
        {saludo}, usuario 
      </Text>
      <Text fontSize="$sm" color="$coolGray700">
        Esperamos que estés disfrutando la app.
      </Text>
    </Box>
  );
}
