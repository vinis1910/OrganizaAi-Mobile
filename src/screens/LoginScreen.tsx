import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { useAuth } from "../contexts/AuthContext";

export default function LoginScreen() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setEmailError("");
    setPasswordError("");
    setGeneralError("");

    let hasError = false;

    if (!email.trim()) {
      setEmailError("Email é obrigatório.");
      hasError = true;
    }

    if (!password) {
      setPasswordError("Senha é obrigatória.");
      hasError = true;
    }

    if (hasError) return;

    try {
      setLoading(true);
      await login(email, password);
    } catch (error: any) {
      setGeneralError(error?.response?.data?.message || "Falha no login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput placeholder="Email" value={email} onChangeText={setEmail} placeholderTextColor="#aaa" style={[styles.input, emailError ? styles.inputError : null]} />
      {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

      <TextInput placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#aaa" style={[styles.input, passwordError ? styles.inputError : null]} />
      {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

      {generalError ? <Text style={styles.errorText}>{generalError}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Entrando..." : "Entrar"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark,
    padding: 24,
    justifyContent: "center",
  },
  title: {
    color: colors.white,
    fontSize: 28,
    marginBottom: 32,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 8,
    color: colors.white,
    marginBottom: 8,
  },
  inputError: {
    borderColor: "red",
    borderWidth: 1,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 4,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    marginTop: 16,
  },
  buttonText: {
    color: colors.white,
    textAlign: "center",
    fontWeight: "bold",
  },
});
