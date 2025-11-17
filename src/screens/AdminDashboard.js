import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function AdminDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile & Settings</Text>
      <Text style={styles.subtitle}>Manage your account and preferences</Text>

      <View style={styles.card}>
        <MaterialIcons name="person" size={40} color="#2196F3" />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john@example.com</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.action}>
        <MaterialIcons name="lock" size={24} color="#6b7280" />
        <Text style={styles.actionText}>Change Password</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.action}>
        <MaterialIcons name="notifications" size={24} color="#6b7280" />
        <Text style={styles.actionText}>Notifications</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.action, { marginTop: 30 }]}
        onPress={() => navigation.replace("Welcome")}
      >
        <MaterialIcons name="logout" size={24} color="#ef4444" />
        <Text style={[styles.actionText, { color: "#ef4444" }]}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9fafb" },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 8, color: "#111827" },
  subtitle: { fontSize: 14, color: "#6b7280", marginBottom: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 24,
  },
  name: { fontSize: 16, fontWeight: "700", color: "#111827" },
  email: { fontSize: 13, color: "#6b7280" },
  action: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  actionText: { marginLeft: 12, fontSize: 15, color: "#111827" },
});
