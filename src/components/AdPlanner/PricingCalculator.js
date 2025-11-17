import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

/**
 * Simple pricing model:
 *  - Base rate per selected day = 500 PKR
 *  - Weekly multiplier = 5
 *  - Monthly multiplier = 20
 *
 * Props:
 *  - slots: array of selected date strings
 *  - onPriceChange: function(total)
 */
export default function PricingCalculator({ slots = [], onPriceChange = () => {} }) {
  const [plan, setPlan] = useState("daily");
  const [total, setTotal] = useState(0);

  // Defensive array check
  const safeSlots = Array.isArray(slots) ? slots : [];

  useEffect(() => {
    const perSlot = 500;
    const base = safeSlots.length * perSlot;
    let multiplier = 1;
    if (plan === "weekly") multiplier = 5;
    if (plan === "monthly") multiplier = 20;

    const computed = base * multiplier;
    setTotal(computed);
    try {
      onPriceChange(computed);
    } catch (err) {
      console.log("onPriceChange failed", err);
    }
  }, [safeSlots.length, plan]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Duration</Text>

      <View style={styles.row}>
        {["daily", "weekly", "monthly"].map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.btn, plan === p && styles.btnActive]}
            onPress={() => setPlan(p)}
          >
            <Text style={[styles.btnText, plan === p && styles.btnTextActive]}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.priceBox}>
        <Text style={styles.priceLabel}>Calculated Price</Text>
        <Text style={styles.priceValue}>PKR {Number(total || 0).toFixed(0)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: { fontSize: 16, fontWeight: "700", color: "#111827", marginBottom: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  btn: {
    flex: 1,
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
  },
  btnActive: { backgroundColor: "#2196F3" },
  btnText: { color: "#111827", fontWeight: "700" },
  btnTextActive: { color: "#fff" },
  priceBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: { fontSize: 15, color: "#6b7280" },
  priceValue: { fontSize: 18, fontWeight: "800", color: "#111827" },
});
