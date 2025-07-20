import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getUserFromToken(): Promise<{ name: string; email: string; sub: string } | null> {
  try {
    const token = await AsyncStorage.getItem("access_token");
    if (!token) return null;

    const payloadBase64 = token.split(".")[1];
    const decoded = JSON.parse(atob(payloadBase64));

    return {
      name: decoded.name,
      email: decoded.email,
      sub: decoded.sub,
    };
  } catch (error) {
    console.error("Erro ao decodificar token:", error);
    return null;
  }
}
