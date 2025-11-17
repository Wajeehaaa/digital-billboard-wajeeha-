import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function StatusBadge({ status }) {
  const color = status === "Scheduled" ? "#0f62fe" : status === "Pending" ? "#f59e0b" : "#64748b";
  return (
    <View style={[styles.badge, { backgroundColor: color + "22" }]}>
      <Text style={{ color }}>{status}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
});
