import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ChartView() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Performance (mock)</Text>
      <View style={styles.visual}>
        <Text style={{ color: "#94a3b8" }}>Chart area — integrate recharts or web chart later</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 12 },
  title: { fontWeight: "700", marginBottom: 8 },
  visual: { height: 140, borderRadius: 10, borderWidth: 1, borderColor: "#e6eefc", alignItems: "center", justifyContent: "center" },
});
