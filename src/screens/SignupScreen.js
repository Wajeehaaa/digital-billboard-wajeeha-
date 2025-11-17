// src/screens/SignupScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useUser } from "../context/UserContext";

export default function SignupScreen({ navigation }) {
  const { loginUser } = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    if (!name || !email || !password) {
      Alert.alert("Missing Info", "Please fill out all fields before signing up.");
      return;
    }
    const newUser = {
      name,
      email,
      totalAds: 0,
      totalSpent: "PKR 0",
      nextSchedule: "N/A",
      planType: "Free",
    };
    loginUser(newUser);
    navigation.reset({ index: 0, routes: [{ name: "HomeDashboard" }] });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account ✨</Text>
      <Text style={styles.subtitle}>Join and start scheduling your ads</Text>

      <View style={styles.inputContainer}>
        <MaterialIcons name="person" size={20} color="#6b7280" />
        <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#9ca3af" value={name} onChangeText={setName} />
      </View>

      <View style={styles.inputContainer}>
        <MaterialIcons name="email" size={20} color="#6b7280" />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#9ca3af" keyboardType="email-address" value={email} onChangeText={setEmail} />
      </View>

      <View style={styles.inputContainer}>
        <MaterialIcons name="lock" size={20} color="#6b7280" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#9ca3af" secureTextEntry value={password} onChangeText={setPassword} />
      </View>

      <TouchableOpacity style={[styles.button, { backgroundColor: "#2196F3" }]} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>
          Already have an account? <Text style={{ color: "#2196F3" }}>Login</Text>
        </Text>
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
  button: { padding: 14, borderRadius: 10, alignItems: "center", marginBottom: 12 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  link: { marginTop: 8, textAlign: "center", color: "#374151" },
});
