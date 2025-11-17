import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function ScheduleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Schedule</Text>
      <Text style={styles.subtitle}>
        Track your scheduled ads and their status
      </Text>

      <View style={styles.placeholder}>
        <MaterialIcons name="calendar-today" size={60} color="#db2777" />
        <Text style={styles.placeholderText}>
          Schedule Calendar Placeholder
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9fafb" },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 8, color: "#111827" },
  subtitle: { fontSize: 14, color: "#6b7280", marginBottom: 20 },
  placeholder: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  placeholderText: { color: "#6b7280", marginTop: 8 },
});
