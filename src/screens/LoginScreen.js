// src/screens/LoginScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useUser } from "../context/UserContext";

export default function LoginScreen({ navigation }) {
  const { loginUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = () => {
    // mock: login and set user
    const role = email.includes("admin") ? "admin" : "user";
    loginUser({
      name: role === "admin" ? "Admin" : "User",
      email,
      totalAds: 3,
      totalSpent: "PKR 25,000",
      nextSchedule: "10 Oct 2025, 5:00 PM",
      planType: role === "admin" ? "Admin" : "Premium Plan",
    });
    if (role === "admin") {
      navigation.reset({ index: 0, routes: [{ name: "AdminDashboard" }] });
    } else {
      navigation.reset({ index: 0, routes: [{ name: "HomeDashboard" }] });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <View style={styles.inputContainer}>
        <MaterialIcons name="email" size={20} color="#6b7280" />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#9ca3af" keyboardType="email-address" value={email} onChangeText={setEmail} />
      </View>

      <View style={styles.inputContainer}>
        <MaterialIcons name="lock" size={20} color="#6b7280" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#9ca3af" secureTextEntry value={password} onChangeText={setPassword} />
      </View>

      <TouchableOpacity><Text style={styles.forgot}>Forgot password?</Text></TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: "#2196F3" }]} onPress={onLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>Don’t have an account? <Text style={{ color: "#2196F3" }}>Create one</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#fff", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 6, color: "#111827" },
  subtitle: { fontSize: 14, color: "#6b7280", marginBottom: 20 },
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#f3f4f6", padding: 12, borderRadius: 10, marginBottom: 12 },
  input: { marginLeft: 8, flex: 1 },
  forgot: { textAlign: "right", color: "#2196F3", marginBottom: 16 },
  button: { padding: 14, borderRadius: 10, alignItems: "center", marginBottom: 12 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  link: { marginTop: 8, textAlign: "center", color: "#374151" },
});
