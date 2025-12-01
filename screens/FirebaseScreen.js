// screens/FirebaseScreen.js
import React, { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import {
  GluestackUIProvider,
  VStack,
  Box,
  Heading,
  Input,
  InputField,
  Button,
  ButtonText,
  HStack,
  Text,
  Icon,
} from "@gluestack-ui/themed";
import { db } from "../firebaseConfig";
import { ref, set, onValue, remove, update, push } from "firebase/database";
import { User, Edit3, Trash2, Plus } from "lucide-react-native";
import config from "../gluestack-ui.config";

export default function FirebaseScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState({});
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const usersRef = ref(db, "usuarios/");
    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      setUsers(data || {});
    });
  }, []);

  const handleSubmit = async () => {
    if (username.trim() === "" || email.trim() === "") {
      alert("Por favor, completa todos los campos");
      return;
    }

    if (editId) {
      await update(ref(db, "usuarios/" + editId), {
        username,
        email,
      });
      alert("✅ Registro actualizado");
      setEditId(null);
    } else {
      const newUserRef = push(ref(db, "usuarios/"));
      await set(newUserRef, { username, email });
      alert("✅ Datos enviados correctamente");
    }

    setUsername("");
    setEmail("");
  };

  const handleDelete = async (id) => {
    await remove(ref(db, "usuarios/" + id));
    alert("🗑️ Registro eliminado");
  };

  const handleEdit = (id, user) => {
    setUsername(user.username);
    setEmail(user.email);
    setEditId(id);
  };

  return (
    <GluestackUIProvider config={config}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Box bg="$white" p="$5" borderRadius="$2xl" shadow="$4">
          <Heading size="lg" mb="$4" color="$violet700">
            CRUD con Firebase Realtime
          </Heading>

          <Input mb="$3">
            <InputField
              placeholder="Nombre de usuario"
              value={username}
              onChangeText={setUsername}
            />
          </Input>

          <Input mb="$3">
            <InputField
              placeholder="Correo electrónico"
              value={email}
              onChangeText={setEmail}
            />
          </Input>

          <Button bg="$violet700" onPress={handleSubmit}>
            <Icon as={editId ? Edit3 : Plus} color="$white" mr="$2" />
            <ButtonText color="$white">
              {editId ? "Actualizar" : "Enviar"}
            </ButtonText>
          </Button>
        </Box>

        {/* Lista de usuarios */}
        <VStack mt="$5" space="3">
          {Object.keys(users).map((key) => (
            <Box
              key={key}
              bg="$violet100"
              p="$4"
              borderRadius="$lg"
              shadow="$1"
              flexDirection="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <HStack alignItems="center">
                <Icon as={User} color="$violet700" mr="$2" />
                <VStack>
                  <Text bold>{users[key].username}</Text>
                  <Text>{users[key].email}</Text>
                </VStack>
              </HStack>
              <HStack space="2">
                <Button bg="$violet700" size="sm" onPress={() => handleEdit(key, users[key])}>
                  <Icon as={Edit3} color="$white" />
                </Button>
                <Button bg="$rose600" size="sm" onPress={() => handleDelete(key)}>
                  <Icon as={Trash2} color="$white" />
                </Button>
              </HStack>
            </Box>
          ))}
        </VStack>
      </ScrollView>
    </GluestackUIProvider>
  );
}
