import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { useApi } from "../hooks/useApi";

const URL_API = "https://jsonplaceholder.typicode.com/posts";

export default function DashboardScreen({ navigation }) {
  const { data, loading, error } = useApi(URL_API);
  const [filtro, setFiltro] = useState("");

  const listaFiltrada = data.filter((item) =>
    item.title.toLowerCase().includes(filtro.toLowerCase()),
  );

  if (loading) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#2f6fed" />
        <Text style={styles.carregando}>Carregando dados...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>Erro: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Destinos</Text>

      <TextInput
        style={styles.filtro}
        placeholder="Filtrar por título..."
        value={filtro}
        onChangeText={setFiltro}
      />

      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Detalhes", { item })}
          >
            <Text style={styles.cardTitulo}>{item.title}</Text>
            <Text style={styles.cardTexto} numberOfLines={2}>
              {item.body}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f2f4f7" },
  centro: { flex: 1, justifyContent: "center", alignItems: "center" },
  carregando: { marginTop: 12, color: "#5a6478" },
  erro: { color: "#c0392b", fontSize: 16 },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2a44",
    marginBottom: 12,
  },
  filtro: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#d3dae6",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  cardTitulo: { fontWeight: "bold", fontSize: 16, color: "#1f2a44" },
  cardTexto: { color: "#5a6478", marginTop: 6 },
});
