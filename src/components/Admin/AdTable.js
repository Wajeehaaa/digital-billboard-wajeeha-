import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AdTable() {
  const rows = [{ id: 1, name: "Ad A", status: "Pending" }, { id: 2, name: "Ad B", status: "Approved" }];
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Ads</Text>
      {rows.map((r) => (
        <View key={r.id} style={styles.row}>
          <Text style={{ fontWeight: "600" }}>{r.name}</Text>
          <Text style={{ color: "#64748b" }}>{r.status}</Text>
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 12 },
  title: { fontWeight: "700", marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8 },
});
