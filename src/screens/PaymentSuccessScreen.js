import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function PaymentSuccessScreen({ navigation, route }) {
  const { method, total, tier } = route.params;

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const confettiCount = 20;
  const confettiAnims = useRef(
    Array.from({ length: confettiCount }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();

    confettiAnims.forEach((anim, i) => {
      Animated.timing(anim, {
        toValue: height,
        duration: 1500 + Math.random() * 1000,
        useNativeDriver: true,
        delay: i * 50,
      }).start();
    });
  }, []);

  const methodLabel =
    method === "card"
      ? "Credit / Debit Card"
      : method === "easypaisa"
      ? "Easypaisa"
      : method === "jazzcash"
      ? "JazzCash"
      : "Bank Transfer";

  const colors = ["#2563eb", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <SafeAreaView style={styles.container}>
      {confettiAnims.map((anim, i) => {
        const left = Math.random() * width;
        const rotate = anim.interpolate({
          inputRange: [0, height],
          outputRange: ["0deg", `${360 + Math.random() * 360}deg`],
        });
        return (
          <Animated.View
            key={i}
            style={{
              position: "absolute",
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: colors[i % colors.length],
              top: -20,
              left,
              transform: [{ translateY: anim }, { rotate }],
            }}
          />
        );
      })}

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <MaterialIcons name="check-circle" size={120} color="#22c55e" />
      </Animated.View>

      <Text style={styles.title}>Payment Successful!</Text>
      <Text style={styles.subtitle}>
        Your payment via <Text style={styles.method}>{methodLabel}</Text> was completed successfully.
      </Text>

      <View style={styles.detailsBox}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Payment Method:</Text>
          <Text style={styles.value}>{methodLabel}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Amount Paid:</Text>
          <Text style={styles.value}>PKR {Number(total || 0).toLocaleString()}</Text>
        </View>
        {tier ? (
          <View style={styles.detailRow}>
            <Text style={styles.label}>Booking Tier:</Text>
            <Text style={styles.value}>{String(tier).toUpperCase()}</Text>
          </View>
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() => navigation.navigate("HomeDashboard")}
      >
        <Text style={styles.homeBtnText}>Back to Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.viewAdsBtn}
        onPress={() => navigation.navigate("Planner")}
      >
        <Text style={styles.viewAdsText}>View My Ads</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f9fafb", padding: 20 },
  title: { fontSize: 24, fontWeight: "800", color: "#2563eb", marginTop: 16 },
  subtitle: { fontSize: 16, color: "#111827", textAlign: "center", marginVertical: 12 },
  method: { fontWeight: "700", color: "#2563eb" },
  detailsBox: { width: "100%", backgroundColor: "#fff", borderRadius: 12, padding: 16, marginBottom: 30, shadowColor: "#000", shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 2 },
  detailRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  label: { fontSize: 15, color: "#6b7280", fontWeight: "600" },
  value: { fontSize: 15, fontWeight: "700", color: "#111827" },
  homeBtn: { width: "100%", backgroundColor: "#2563eb", paddingVertical: 16, borderRadius: 12, alignItems: "center", marginBottom: 12 },
  homeBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  viewAdsBtn: { width: "100%", borderWidth: 1, borderColor: "#2563eb", paddingVertical: 16, borderRadius: 12, alignItems: "center" },
  viewAdsText: { color: "#2563eb", fontSize: 16, fontWeight: "700" },
});
