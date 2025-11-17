import React from "react";
import { View, Text, StyleSheet } from "react-native";
import StatusBadge from "./StatusBadge";

export default function AdCard({ ad }) {
  return (
    <View style={styles.item}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: "700" }}>{ad.title}</Text>
        <Text style={{ color: "#64748b", marginTop: 6 }}>{ad.time}</Text>
      </View>
      <StatusBadge status={ad.status} />
    </View>
  );
}
const styles = StyleSheet.create({
  item: { flexDirection: "row", alignItems: "center", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#eef2ff", marginBottom: 8, backgroundColor: "#f8fafc" },
});
