import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";

export default function StartScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>organizaAI</Text>
      <Text style={styles.subtitle}>Acompanhe as despesas facilmente com seu assistente financeiro pessoal</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Login" as never)}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register" as never)} style={{ marginTop: 16 }}>
        <Text style={{ color: colors.primary }}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    fontSize: 32,
    color: colors.primary,
    fontWeight: "bold",
    marginBottom: 12,
  },
  subtitle: {
    color: colors.light,
    textAlign: "center",
    marginBottom: 48,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginBottom: 12,
  },
  registerButton: {
    backgroundColor: "#555",
  },
  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },
});
