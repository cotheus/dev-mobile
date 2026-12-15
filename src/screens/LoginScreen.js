import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useAuth } from "../hooks/useAuth";

export default function LoginScreen() {
  const { login, register, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Atenção", "Preencha e-mail e senha.");
      return;
    }
    if (isRegister) {
      if (!name.trim()) return Alert.alert("Atenção", "Informe seu nome.");
      await register(email, password, name);
    } else {
      await login(email, password);
    }
    if (error) Alert.alert("Erro", error);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🌎 Guia Turístico</Text>
      <Text style={styles.subtitulo}>
        {isRegister ? "Criar conta" : "Entrar"}
      </Text>

      {isRegister && (
        <>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder="Seu nome"
            value={name}
            onChangeText={setName}
          />
        </>
      )}

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="email@exemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="******"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botaoTexto}>
            {isRegister ? "Cadastrar" : "Entrar"}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsRegister(!isRegister)}>
        <Text style={styles.link}>
          {isRegister
            ? "Já tenho conta — Entrar"
            : "Não tenho conta — Cadastrar"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#f2f4f7",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1f2a44",
  },
  subtitulo: {
    fontSize: 16,
    textAlign: "center",
    color: "#5a6478",
    marginBottom: 24,
  },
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
  link: { textAlign: "center", color: "#2f6fed", marginTop: 16 },
});
