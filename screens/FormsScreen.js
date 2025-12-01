import React, { useState } from 'react';
import { ScrollView, Pressable, Linking } from 'react-native';
import {
  VStack,
  Text,
  FormControl,
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicatorWrapper,
  SelectDragIndicator,
  SelectItem,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Switch,
  Textarea,
  TextareaInput,
  Button,
  ButtonText,
  Box,
  HStack,
  Icon,
  Link,
} from '@gluestack-ui/themed';
import {
  Checkbox,
  CheckboxIndicator,
  CheckboxLabel,
  CheckboxIcon,
  Radio,
  RadioGroup,
  RadioIndicator,
  RadioIcon,
  RadioLabel,
} from '@gluestack-ui/themed';
import { CheckIcon, ChevronDownIcon, CircleIcon, Link2Icon, PlusIcon, MinusIcon } from 'lucide-react-native';

export default function FormsScreen() {
  // --- Estados ---
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [textColor, setTextColor] = useState('#000');
  const [message, setMessage] = useState('Presióname para cambiar el color del texto');
  const [experience, setExperience] = useState('');
  const [career, setCareer] = useState('');
  const [sliderValue, setSliderValue] = useState(50);
  const [isEnabled, setIsEnabled] = useState(false);
  const [comment, setComment] = useState('');
  const [counter, setCounter] = useState(0); // componente creado

  // --- Checkbox ---
  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((item) => item !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: '#f7f7f7' }}>
      <VStack space="md" p="$5">

        {/* Título principal */}
        <Box bg="$blue700" p="$3" rounded="$xl" mb="$4">
          <Text color="white" fontSize="$2xl" fontWeight="$bold" textAlign="center">
            Formulario de Componentes Gluestack UI
          </Text>
        </Box>

        {/* ---------- CHECKBOX GROUP ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" mb="$2" color="$blue700">
            Selecciona tus intereses
          </Text>

          <Checkbox
            isChecked={selectedInterests.includes('tecnologia')}
            onChange={() => toggleInterest('tecnologia')}
          >
            <CheckboxIndicator>
              <CheckboxIcon as={CheckIcon} />
            </CheckboxIndicator>
            <CheckboxLabel>Tecnología</CheckboxLabel>
          </Checkbox>

          <Checkbox
            isChecked={selectedInterests.includes('musica')}
            onChange={() => toggleInterest('musica')}
          >
            <CheckboxIndicator>
              <CheckboxIcon as={CheckIcon} />
            </CheckboxIndicator>
            <CheckboxLabel>Música</CheckboxLabel>
          </Checkbox>

          <Checkbox
            isChecked={selectedInterests.includes('deporte')}
            onChange={() => toggleInterest('deporte')}
          >
            <CheckboxIndicator>
              <CheckboxIcon as={CheckIcon} />
            </CheckboxIndicator>
            <CheckboxLabel>Deporte</CheckboxLabel>
          </Checkbox>

          <Text mt="$3" fontSize="$sm" color="$blue500">
            Intereses seleccionados: {selectedInterests.join(', ') || 'Ninguno'}
          </Text>
        </Box>

        {/* ---------- PRESSABLE ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
            Botón Presionable
          </Text>

          <Pressable
            onPressIn={() => setTextColor('#007bff')}
            onPressOut={() => setTextColor('#000')}
            onPress={() => setMessage('¡Gracias por presionar!')}
          >
            <Text style={{ color: textColor, marginTop: 10, fontSize: 16 }}>
              {message}
            </Text>
          </Pressable>
        </Box>

        {/* ---------- LINK + ICON ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700" mb="$2">
            Enlace con Ícono
          </Text>

          <Link
            onPress={() => Linking.openURL('https://github.com/')}
            isExternal
            alignItems="center"
            flexDirection="row"
          >
            <Icon as={Link2Icon} color="$blue600" mr="$2" />
            <Text color="$blue600" fontSize="$md" fontWeight="$semibold">
              Ir a GitHub
            </Text>
          </Link>

          <Text mt="$3" fontSize="$sm" color="$blue500">
            (Este enlace abre GitHub en tu navegador)
          </Text>
        </Box>

        {/* ---------- RADIO GROUP ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
            Nivel de Experiencia
          </Text>

          <FormControl>
            <RadioGroup value={experience} onChange={setExperience}>
              <Radio value="principiante">
                <RadioIndicator mr="$2">
                  <RadioIcon as={CircleIcon} />
                </RadioIndicator>
                <RadioLabel>Principiante</RadioLabel>
              </Radio>

              <Radio value="intermedio">
                <RadioIndicator mr="$2">
                  <RadioIcon as={CircleIcon} />
                </RadioIndicator>
                <RadioLabel>Intermedio</RadioLabel>
              </Radio>

              <Radio value="avanzado">
                <RadioIndicator mr="$2">
                  <RadioIcon as={CircleIcon} />
                </RadioIndicator>
                <RadioLabel>Avanzado</RadioLabel>
              </Radio>
            </RadioGroup>

            <Text mt="$3" fontSize="$sm" color="$blue500">
              Seleccionado: {experience || 'Ninguno'}
            </Text>
          </FormControl>
        </Box>

        {/* ---------- SELECT CONTROLADO ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
            Selecciona tu carrera
          </Text>

          <FormControl>
            <Select selectedValue={career} onValueChange={(value) => setCareer(value)}>
              <SelectTrigger>
                <SelectInput placeholder="Elige una opción" />
                <SelectIcon as={ChevronDownIcon} />
              </SelectTrigger>

              <SelectPortal>
                <SelectBackdrop />
                <SelectContent>
                  <SelectDragIndicatorWrapper>
                    <SelectDragIndicator />
                  </SelectDragIndicatorWrapper>
                  <SelectItem label="Ingeniería en TIC" value="tic" />
                  <SelectItem label="Ingeniería Industrial" value="industrial" />
                  <SelectItem label="Ingeniería Mecatrónica" value="mecatronica" />
                </SelectContent>
              </SelectPortal>
            </Select>

            <Text mt="$3" fontSize="$sm" color="$blue500">
              Carrera seleccionada: {career || 'Ninguna'}
            </Text>
          </FormControl>
        </Box>

        {/* ---------- SLIDER ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
            Nivel de Satisfacción
          </Text>

          <FormControl>
            <Text mb="$2">Selecciona un valor entre 0 y 100:</Text>
            <Slider
              defaultValue={50}
              minValue={0}
              maxValue={100}
              onChange={(value) => setSliderValue(Math.floor(value))}
            >
              <SliderTrack>
                <SliderFilledTrack />
              </SliderTrack>
              <SliderThumb />
            </Slider>

            <Text mt="$3" fontSize="$sm" color="$blue500">
              Valor actual: {sliderValue}
            </Text>
          </FormControl>
        </Box>

        {/* ---------- SWITCH ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
            Notificaciones
          </Text>

          <FormControl>
            <Switch value={isEnabled} onValueChange={setIsEnabled} />
            <Text mt="$3" fontSize="$sm" color="$blue500">
              Estado: {isEnabled ? 'Activadas' : 'Desactivadas'}
            </Text>
          </FormControl>
        </Box>

        {/* ---------- TEXTAREA ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2" mb="$4">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
            Comentarios o Sugerencias
          </Text>

          <FormControl>
            <Textarea>
              <TextareaInput
                placeholder="Escribe aquí tus comentarios..."
                value={comment}
                onChangeText={(text) => setComment(text)}
              />
            </Textarea>

            <Text mt="$3" fontSize="$sm" color={comment ? '$green600' : '$blue500'}>
              {comment ? 'Comentario registrado.' : 'Aún no has escrito nada.'}
            </Text>
          </FormControl>
        </Box>

        {/* ---------- COMPONENTE CREADO (Contador) ---------- */}
        <Box bg="white" p="$4" rounded="$lg" shadow="$2">
          <Text fontSize="$lg" fontWeight="$bold" color="$blue700">
            Contador (Componente agregado)
          </Text>

          <HStack alignItems="center" justifyContent="center" mt="$3" space="lg">
            <Button bg="$blue600" onPress={() => setCounter(counter - 1)}>
              <Icon as={MinusIcon} color="white" />
            </Button>

            <Text fontSize="$2xl" fontWeight="$bold" color="$blue600">
              {counter}
            </Text>

            <Button bg="$blue600" onPress={() => setCounter(counter + 1)}>
              <Icon as={PlusIcon} color="white" />
            </Button>
          </HStack>
        </Box>

        {/* ---------- BOTÓN FINAL ---------- */}
        <Button
          mt="$6"
          mb="$8"
          bg="$blue600"
          rounded="$full"
          onPress={() => alert('Formulario enviado con éxito')}
        >
          <ButtonText color="white" fontWeight="$bold">
            Enviar Formulario
          </ButtonText>
        </Button>
      </VStack>
    </ScrollView>
  );
}
