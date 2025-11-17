import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AdCard from "./AdCard";

export default function ScheduleCalendar() {
  const mock = [
    { id: 1, title: "Morning Promo", time: "2025-10-01 09:00", status: "Scheduled" },
    { id: 2, title: "Lunch Deals", time: "2025-10-01 12:00", status: "Expired" },
  ];
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Schedule Timeline</Text>
      {mock.map((m) => <AdCard key={m.id} ad={m} />)}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 12, borderRadius: 12 },
  title: { fontWeight: "700", marginBottom: 8 },
});
