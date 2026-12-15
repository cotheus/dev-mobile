import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { doc, setDoc, arrayUnion } from "firebase/firestore";
import { db } from "../services/firebase";
import { useAuth } from "../hooks/useAuth";

export default function DetailsScreen({ route }) {
  const { item } = route.params;
  const { user } = useAuth();
  const [salvo, setSalvo] = useState(false);

  const favoritar = async () => {
    if (!user) return Alert.alert("Erro", "Faça login.");
    try {
      await setDoc(
        doc(db, "users", user.uid),
        { favoritos: arrayUnion(item.id) },
        { merge: true },
      );
      setSalvo(true);
      Alert.alert("Salvo", "Item adicionado aos favoritos!");
    } catch (e) {
      Alert.alert("Erro", e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{item.title}</Text>
      <Text style={styles.corpo}>{item.body}</Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={favoritar}
        disabled={salvo}
      >
        <Text style={styles.botaoTexto}>
          {salvo ? "★ Favoritado" : "☆ Favoritar"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#f2f4f7" },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2a44",
    marginBottom: 12,
  },
  corpo: { fontSize: 16, color: "#38425a", lineHeight: 24 },
  botao: {
    backgroundColor: "#2f6fed",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 24,
  },
  botaoTexto: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
