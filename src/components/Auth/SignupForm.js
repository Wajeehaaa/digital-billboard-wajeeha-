import React, { useState } from "react";
import { View, TextInput, StyleSheet, TouchableOpacity, Text, Alert } from "react-native";
import { signUp } from "../../services/firebase"; // stubbed

export default function SignupForm({ onBack, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleCreate = async () => {
    try {
      await signUp({ name, email, password });
      onSuccess();
    } catch (e) {
      Alert.alert("Signup failed", e.message || "Try again");
    }
  };
  return (
    <View style={styles.container}>
      <TextInput placeholder="Full name" style={styles.input} value={name} onChangeText={setName} />
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.primary} onPress={handleCreate}>
        <Text style={styles.primaryText}>Create account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBack} style={{ marginTop: 12 }}>
        <Text style={{ color: "#64748b" }}>Back to login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  input: { backgroundColor: "#f1f5f9", padding: 12, borderRadius: 10, marginVertical: 8 },
  primary: { backgroundColor: "#0f62fe", padding: 14, borderRadius: 10, alignItems: "center", marginTop: 12 },
  primaryText: { color: "#fff", fontWeight: "600" },
});
