import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { useAuth } from "../hooks/useAuth";

export default function ProfileScreen() {
  const { user, logout, getUserProfile } = useAuth();
  const [nome, setNome] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    (async () => {
      if (user) {
        const perfil = await getUserProfile(user.uid);
        if (perfil) {
          setNome(perfil.name || "");
          setBio(perfil.bio || "");
        }
      }
      setLoading(false);
    })();
  }, [user]);

  const salvar = async () => {
    setSalvando(true);
    try {
      await setDoc(
        doc(db, "users", user.uid),
        { name: nome, bio },
        { merge: true },
      );
      Alert.alert("Sucesso", "Perfil atualizado!");
    } catch (e) {
      Alert.alert("Erro", e.message);
    } finally {
      setSalvando(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#2f6fed" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perfil</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={styles.input}
        value={bio}
        onChangeText={setBio}
        multiline
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={salvar}
        disabled={salvando}
      >
        {salvando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botaoTexto}>Salvar Perfil</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSair} onPress={logout}>
        <Text style={styles.botaoSairTexto}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#f2f4f7" },
  centro: { flex: 1, justifyContent: "center", alignItems: "center" },
  titulo: { fontSize: 22, fontWeight: "bold", color: "#1f2a44" },
  email: { color: "#5a6478", marginBottom: 16 },
  label: {
    fontWeight: "600",
    color: "#38425a",
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#d3dae6",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  botao: {
    backgroundColor: "#2f6fed",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 24,
  },
  botaoTexto: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  botaoSair: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#c0392b",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  botaoSairTexto: { color: "#c0392b", fontWeight: "bold", fontSize: 16 },
});
