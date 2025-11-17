import React, { useState, useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import FileUpload from "../components/AdPlanner/FileUpload";
import AdCalendar from "../components/AdPlanner/AdCalendar";
import PricingCalculator from "../components/AdPlanner/PricingCalculator";

// 🔹 Define hourly slots
//    Mark peak hours. (Standard users cannot book these)
const TIME_SLOTS = [
  { id: 1, label: "12 AM – 6 AM", hours: 6, rate: 200, peak: false },
  { id: 2, label: "6 AM – 9 AM", hours: 3, rate: 500, peak: false },
  { id: 3, label: "9 AM – 12 PM", hours: 3, rate: 800, peak: false },
  { id: 4, label: "12 PM – 3 PM", hours: 3, rate: 1000, peak: true }, // peak
  { id: 5, label: "3 PM – 6 PM", hours: 3, rate: 900, peak: false },
  { id: 6, label: "6 PM – 9 PM", hours: 3, rate: 1200, peak: true }, // peak
  { id: 7, label: "9 PM – 12 AM", hours: 3, rate: 700, peak: false },
];

// 🔹 Booking tiers
const TIERS = [
  { id: "standard", label: "Standard", multiplier: 1.0, note: "Regular priority (no peak hours)" },
  { id: "premium", label: "Premium", multiplier: 1.5, note: "Priority scheduling + peak hours" },
];

export default function PlannerScreen({ navigation }) {
  const [selectedSlots, setSelectedSlots] = useState([]); // calendar dates
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null); // time slot
  const [selectedTier, setSelectedTier] = useState(TIERS[0]); // default Standard
  const [baseTotal, setBaseTotal] = useState(0);
  const [total, setTotal] = useState(0);
  const [fileUri, setFileUri] = useState(null);

  const computeBase = (dates, timeSlot) => {
    if (!timeSlot || !Array.isArray(dates) || dates.length === 0) return 0;
    return dates.length * timeSlot.hours * timeSlot.rate;
  };

  const computeTotal = (base, tier) => Math.round((base || 0) * (tier?.multiplier ?? 1));

  // Recalculate when any dependency changes
  useEffect(() => {
    const base = computeBase(selectedSlots, selectedTimeSlot);
    setBaseTotal(base);
    setTotal(computeTotal(base, selectedTier));
  }, [selectedSlots, selectedTimeSlot, selectedTier]);

  const handleSelectTimeSlot = (slot) => {
    if (selectedTier.id === "standard" && slot.peak) {
      Alert.alert(
        "Peak hours (Premium only)",
        "This time slot is a peak period and requires the Premium tier.\n\nSwitch to Premium to continue?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Switch to Premium",
            onPress: () => setSelectedTier(TIERS[1]),
          },
        ]
      );
      return;
    }
    setSelectedTimeSlot(slot);
  };

  const handleProceed = () => {
    if (!fileUri)
      return Alert.alert("Upload Required", "Please upload your ad content first.");
    if (selectedSlots.length === 0)
      return Alert.alert("No Dates", "Please select at least one date.");
    if (!selectedTimeSlot)
      return Alert.alert("No Time Slot", "Please select a time slot for your ad.");

    navigation.navigate("PaymentMethod", {
      // pass both base and tiered totals so we can show a clean breakdown later
      baseTotal,
      total,              // already includes tier multiplier
      tier: selectedTier.id,
      selection: {
        dates: selectedSlots,
        timeSlot: selectedTimeSlot,
        tier: selectedTier.id,
      },
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* 1️⃣ Upload Section */}
      <Text style={styles.sectionTitle}>1️⃣ Upload Your Ad</Text>
      <FileUpload onFileSelect={setFileUri} />

      {/* 2️⃣ Select Dates */}
      <Text style={styles.sectionTitle}>2️⃣ Select Date(s)</Text>
      <AdCalendar selectedSlots={selectedSlots} onChange={setSelectedSlots} />

      {/* 3️⃣ Select Time Slot */}
      <Text style={styles.sectionTitle}>3️⃣ Choose a Time Slot</Text>
      <View style={styles.legendRow}>
        <View style={[styles.dot, { backgroundColor: "#94a3b8" }]} />
        <Text style={styles.legendText}>Peak hours (Premium required)</Text>
      </View>
      <View style={styles.slotContainer}>
        {TIME_SLOTS.map((slot) => {
          const locked = selectedTier.id === "standard" && slot.peak;
          const active = selectedTimeSlot?.id === slot.id;
          return (
            <TouchableOpacity
              key={slot.id}
              style={[
                styles.slotButton,
                active && styles.slotButtonActive,
                locked && styles.slotButtonLocked,
              ]}
              onPress={() => handleSelectTimeSlot(slot)}
              activeOpacity={locked ? 1 : 0.8}
            >
              <Text
                style={[
                  styles.slotLabel,
                  active && styles.slotLabelActive,
                  locked && styles.slotLabelLocked,
                ]}
              >
                {slot.label} {slot.peak ? "• Peak" : ""}
              </Text>
              <Text
                style={[
                  styles.slotRate,
                  active && styles.slotLabelActive,
                  locked && styles.slotLabelLocked,
                ]}
              >
                {slot.hours} hrs × PKR {slot.rate.toLocaleString()} /hr
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 3.5️⃣ Booking Tier */}
      <Text style={styles.sectionTitle}>3️⃣ Choose Booking Tier</Text>
      <View style={styles.slotContainer}>
        {TIERS.map((t) => (
          <TouchableOpacity
            key={t.id}
            style={[
              styles.slotButton,
              selectedTier.id === t.id && styles.slotButtonActive,
            ]}
            onPress={() => setSelectedTier(t)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.slotLabel,
                selectedTier.id === t.id && styles.slotLabelActive,
              ]}
            >
              {t.label} {t.multiplier !== 1 ? `(+${Math.round((t.multiplier - 1) * 100)}%)` : ""}
            </Text>
            <Text
              style={[
                styles.slotRate,
                selectedTier.id === t.id && styles.slotLabelActive,
              ]}
            >
              {t.note}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 4️⃣ (Optional visual card) */}
      <Text style={styles.sectionTitle}>4️⃣ Price Calculation (Base Card)</Text>
      <PricingCalculator slots={selectedSlots} onPriceChange={() => {}} />

      {/* 5️⃣ Summary + Proceed */}
      <View style={styles.footer}>
        <Text style={styles.priceText}>Base: PKR {baseTotal.toLocaleString()}</Text>
        <Text style={styles.priceText}>
          Tier: {selectedTier.label} (×{selectedTier.multiplier})
        </Text>
        <Text style={[styles.priceText, { marginTop: 6 }]}>
          Total: <Text style={{ fontWeight: "800" }}>PKR {total.toLocaleString()}</Text>
        </Text>

        <TouchableOpacity style={styles.proceedBtn} onPress={handleProceed}>
          <Text style={styles.btnText}>Proceed to Payment</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  scrollContent: { padding: 16 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 12,
    color: "#111827",
  },
  legendRow: { flexDirection: "row", alignItems: "center", marginBottom: 8, marginTop: -4 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  legendText: { color: "#6b7280" },

  slotContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
  },
  slotButton: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    backgroundColor: "#f9fafb",
  },
  slotButtonActive: {
    backgroundColor: "#2196F3",
    borderColor: "#1e88e5",
  },
  slotButtonLocked: {
    opacity: 0.55,
  },
  slotLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  slotLabelActive: {
    color: "#fff",
  },
  slotLabelLocked: {
    color: "#94a3b8",
  },
  slotRate: {
    fontSize: 13,
    color: "#6b7280",
  },
  footer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  priceText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  proceedBtn: {
    backgroundColor: "#2196F3",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});

//Standard can’t book peak slots (12–3 PM & 6–9 PM) unless they switch to Premium.

//PaymentMethod shows a clear Base + Tier + Method fee breakdown and sends the final amount down the flow.