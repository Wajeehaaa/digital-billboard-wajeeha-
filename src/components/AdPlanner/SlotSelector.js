import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Text, FlatList } from "react-native";

const slots = [
  { id: "s1", label: "2025-10-01 09:00", duration: 15 },
  { id: "s2", label: "2025-10-01 09:15", duration: 30 },
  { id: "s3", label: "2025-10-01 10:00", duration: 60 },
];

export default function SlotSelector() {
  const [selected, setSelected] = useState(null);
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Pick a slot</Text>
      <FlatList
        data={slots}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelected(item.id)} style={[styles.slot, selected === item.id && styles.slotActive]}>
            <Text style={{ fontWeight: "600" }}>{item.label}</Text>
            <Text style={{ color: "#64748b" }}>{item.duration}s</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.btn}>
        <Text style={{ color: "#fff", fontWeight: "600" }}>Confirm slot</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontWeight: "700", marginBottom: 8 },
  slot: { padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#eef2ff", marginBottom: 8, backgroundColor: "#f8fafc" },
  slotActive: { borderColor: "#0f62fe", backgroundColor: "#eef6ff" },
  btn: { backgroundColor: "#0f62fe", padding: 12, borderRadius: 10, alignItems: "center", marginTop: 8 },
});
