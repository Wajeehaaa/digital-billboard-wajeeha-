import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
// If you plan to use Firebase later, import: import { sendPasswordResetEmail } from "firebase/auth";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Mock role handling — replace with Firebase login
    const role = email.includes("admin") ? "admin" : "user";
    const isFirstLogin = false;

    if (isFirstLogin) {
      navigation.replace("OnBoarding");
    } else if (role === "admin") {
      navigation.replace("AdminDashboard");
    } else {
      navigation.replace("Booking");
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert("Enter Email", "Please enter your email to reset password.");
      return;
    }

    // 🔹 MOCK FLOW (works now without backend)
    Alert.alert("Password Reset", `A reset link would be sent to ${email}`);

    // 🔹 FIREBASE FLOW (uncomment when Firebase is set up)
    /*
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert("Password Reset", "A reset link has been sent to your email.");
    } catch (err) {
      Alert.alert("Error", err.message);
    }
    */
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
      
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      
      {/* Forgot Password Link */}
      <TouchableOpacity onPress={handleForgotPassword}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>Don’t have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 14,
  },
  forgot: { alignSelf: "flex-end", color: "#2196F3", marginBottom: 20, fontWeight: "600" },
  button: {
    backgroundColor: "#2196F3",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  link: { textAlign: "center", color: "#2196F3", fontWeight: "600" },
});
