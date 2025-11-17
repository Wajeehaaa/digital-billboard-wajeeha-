import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ReportSummary({ totalAds = 10, activeAds = 6, revenue = 5000 }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Summary</Text>
      <View style={styles.row}>
        <Text>Total Ads:</Text>
        <Text style={styles.value}>{totalAds}</Text>
      </View>
      <View style={styles.row}>
        <Text>Active Ads:</Text>
        <Text style={styles.value}>{activeAds}</Text>
      </View>
      <View style={styles.row}>
        <Text>Revenue:</Text>
        <Text style={styles.value}>PKR {revenue}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontWeight: "700", marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  value: { fontWeight: "600" },
});
