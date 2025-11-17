import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const MOCK_BOOKINGS = [
  {
    id: "b1",
    title: "Morning Promo",
    date: "2025-10-01",
    time: "09:00 - 09:30",
    status: "Active",
    price: 1200,
    endsAt: Date.now() + 1000 * 60 * 60 * 2,
  },
  {
    id: "b2",
    title: "Lunch Specials",
    date: "2025-10-02",
    time: "12:00 - 12:30",
    status: "Scheduled",
    price: 900,
    endsAt: Date.now() + 1000 * 60 * 60 * 26,
  },
];

function formatTimeRemaining(ms) {
  if (ms <= 0) return "00:00:00";
  const totalSeconds = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

export default function BookingScreen({ navigation }) {
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const activeBooking = useMemo(
    () => bookings.find((b) => b.status === "Active") || bookings[0],
    [bookings]
  );

  const timeRemaining = activeBooking ? Math.max(activeBooking.endsAt - now, 0) : 0;
  const totalAmount = useMemo(() => bookings.reduce((s, b) => s + (b.price || 0), 0), [bookings]);

  const handlePayNow = () => {
    if (totalAmount <= 0) {
      Alert.alert("Nothing to pay", "You have no unpaid bookings.");
      return;
    }
    navigation.navigate("PaymentMethod", { total: totalAmount });
  };

  const renderBooking = ({ item }) => (
    <View style={styles.bookingCard}>
      <View style={{ flex: 1 }}>
        <Text style={styles.bookingTitle}>{item.title}</Text>
        <Text style={styles.bookingMeta}>
          {item.date} • {item.time}
        </Text>
        <Text style={styles.bookingStatus}>{item.status}</Text>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.bookingPrice}>PKR {item.price}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.outer}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Bookings</Text>
          <Text style={styles.subtitle}>Quick summary of active slots and charges</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <MaterialIcons name="account-circle" size={36} color="#6b7280" />
        </TouchableOpacity>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Time Remaining</Text>
          <Text style={styles.summaryValue}>{formatTimeRemaining(timeRemaining)}</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Charges</Text>
          <Text style={[styles.summaryValue, { color: "#2196F3" }]}>PKR {totalAmount}</Text>
        </View>
      </View>

      <View style={styles.listWrap}>
        <Text style={styles.sectionTitle}>Upcoming & Active</Text>
        <FlatList
          data={bookings}
          keyExtractor={(i) => i.id}
          renderItem={renderBooking}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          contentContainerStyle={{ paddingBottom: 12 }}
        />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate("Planner")}>
          <MaterialIcons name="event-note" size={20} color="#fff" />
          <Text style={styles.actionText}>Manage Bookings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#16a34a" }]} onPress={() => navigation.navigate("Schedule")}>
          <MaterialIcons name="calendar-today" size={20} color="#fff" />
          <Text style={styles.actionText}>View Schedule</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#f59e0b" }]} onPress={handlePayNow}>
          <MaterialIcons name="paid" size={20} color="#fff" />
          <Text style={styles.actionText}>Pay Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, backgroundColor: "#f9fafb", padding: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 18 },
  title: { fontSize: 22, fontWeight: "800", color: "#0f172a" },
  subtitle: { marginTop: 4, color: "#64748b" },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 18 },
  summaryCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  summaryLabel: { color: "#64748b", fontSize: 13 },
  summaryValue: { marginTop: 8, fontSize: 20, fontWeight: "800", color: "#0f172a" },
  listWrap: { marginBottom: 12 },
  sectionTitle: { fontWeight: "700", color: "#0f172a", marginBottom: 8 },
  bookingCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#eef2ff",
  },
  bookingTitle: { fontWeight: "700", fontSize: 15 },
  bookingMeta: { color: "#64748b", marginTop: 6 },
  bookingStatus: { marginTop: 6, color: "#9ca3af", fontSize: 12 },
  bookingPrice: { fontWeight: "700", color: "#0f172a" },
  actions: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionBtn: {
    flex: 1,
    backgroundColor: "#2196F3",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 4,
    flexDirection: "row",
    justifyContent: "center",
  },
  actionText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 8,
  },
});
