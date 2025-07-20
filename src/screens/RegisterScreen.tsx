import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { colors } from "../theme/colors";
import { useNavigation } from "@react-navigation/native";
import { registerRequest } from "../services/AuthService";

export default function RegisterScreen() {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setError("");
    if (!name || !phone || !email || !password) {
      setError("Preencha todos os campos.");
      return;
    }

    try {
      setLoading(true);
      await registerRequest({ name, phone, email, password });
      navigation.navigate("Login" as never); // redireciona para login
    } catch (err: any) {
      setError(err?.response?.data?.message || "Erro ao registrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>

      <TextInput placeholder="Nome" value={name} onChangeText={setName} style={styles.input} placeholderTextColor="#aaa" />
      <TextInput placeholder="Celular" value={phone} onChangeText={setPhone} style={styles.input} placeholderTextColor="#aaa" keyboardType="phone-pad" />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} placeholderTextColor="#aaa" keyboardType="email-address" />
      <TextInput placeholder="Senha" value={password} onChangeText={setPassword} style={styles.input} placeholderTextColor="#aaa" secureTextEntry />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? <ActivityIndicator color={colors.white} /> : "Cadastrar"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.dark, padding: 24, justifyContent: "center" },
  title: { fontSize: 28, color: colors.white, marginBottom: 32, textAlign: "center" },
  input: {
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 8,
    color: colors.white,
    marginBottom: 12,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    marginTop: 16,
  },
  buttonText: { color: colors.white, textAlign: "center", fontWeight: "bold" },
  error: { color: "red", textAlign: "center", marginTop: 8 },
});
