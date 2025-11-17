import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function UserTable() {
  const users = [{ id: 1, name: "Ali", role: "Advertiser" }, { id: 2, name: "Sara", role: "Admin" }];
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Users</Text>
      {users.map((u) => (
        <View key={u.id} style={styles.row}>
          <Text>{u.name}</Text>
          <Text style={{ color: "#64748b" }}>{u.role}</Text>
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
