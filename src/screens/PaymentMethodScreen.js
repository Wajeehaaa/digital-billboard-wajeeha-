import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from "react-native";
import { MaterialIcons, FontAwesome5, FontAwesome } from "@expo/vector-icons";

export default function PaymentMethodScreen({ navigation, route }) {
  // from PlannerScreen
  const baseTotal = route?.params?.baseTotal ?? 0; // before tier multiplier
  const tieredTotal = route?.params?.total ?? 0;   // after tier multiplier
  const tier = route?.params?.tier ?? null;
  const [selected, setSelected] = useState(null);

  // method fees (%)
  const feeMap = {
    card: 0.02,       // 2% card processing
    easypaisa: 0.01,  // 1% wallet fee
    jazzcash: 0.01,   // 1% wallet fee
    bank: 0.0,        // free
  };

  const paymentMethods = [
    {
      id: "card",
      name: "Credit / Debit Card",
      icon: <MaterialIcons name="credit-card" size={26} color="#2563eb" />,
      desc: "Pay securely using your Visa, MasterCard, or other cards.",
    },
    {
      id: "easypaisa",
      name: "Easypaisa",
      icon: <FontAwesome5 name="money-bill-wave" size={22} color="#22c55e" />,
      desc: "Use your Easypaisa mobile wallet for instant payments.",
    },
    {
      id: "jazzcash",
      name: "JazzCash",
      icon: <FontAwesome5 name="mobile-alt" size={22} color="#f59e0b" />,
      desc: "Pay conveniently with your JazzCash account.",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: <FontAwesome name="bank" size={24} color="#6b7280" />,
      desc: "Transfer directly from your bank account.",
    },
  ];

  const selectedFeePct = selected ? (feeMap[selected] ?? 0) : 0;
  const methodFee = useMemo(() => Math.round(tieredTotal * selectedFeePct), [tieredTotal, selectedFeePct]);
  const finalTotal = useMemo(() => tieredTotal + methodFee, [tieredTotal, methodFee]);

  const handleContinue = () => {
    if (!selected) {
      Alert.alert("Select Payment Method", "Please choose a payment method to continue.");
      return;
    }
    // pass the final amount (tiered total + method fee) into details
    navigation.navigate("PaymentDetails", { method: selected, total: finalTotal, tier });
  };

  const showInfo = (type) => {
    switch (type) {
      case "terms":
        Alert.alert(
          "Terms of Service",
          "By using this app, you agree to follow our platform rules and payment policies to ensure safe transactions."
        );
        break;
      case "privacy":
        Alert.alert(
          "Privacy Policy",
          "We value your privacy and ensure your personal data and payment details are securely handled."
        );
        break;
      case "support":
        Alert.alert(
          "Contact Support",
          "For help or queries, reach out via:\n\n📧 support@digitalbillboard.ai\n📞 +92 300 1234567"
        );
        break;
      default:
        break;
    }
  };

  const tierName = tier ? String(tier).toUpperCase() : null;
  const tierAdj = tieredTotal - baseTotal;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.headerBox}>
          <Text style={styles.title}>Select Payment Method</Text>
          <Text style={styles.amountText}>Base: PKR {Number(baseTotal).toLocaleString()}</Text>
          {tier && (
            <Text style={styles.subText}>
              Tier: {tierName} {tierAdj >= 0 ? `(+PKR ${tierAdj.toLocaleString()})` : ``}
            </Text>
          )}
          <Text style={[styles.amountText, { marginTop: 6 }]}>
            Subtotal: PKR {Number(tieredTotal).toLocaleString()}
          </Text>
          <Text style={styles.subText}>Choose your preferred payment option to proceed.</Text>
        </View>

        {/* Payment Options */}
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.methodBox,
              selected === method.id && styles.selectedBox,
            ]}
            onPress={() => setSelected(method.id)}
            activeOpacity={0.8}
          >
            <View style={styles.methodLeft}>
              {method.icon}
              <View style={styles.methodTextContainer}>
                <Text style={styles.methodName}>{method.name}</Text>
                <Text numberOfLines={2} style={styles.methodDesc}>{method.desc}</Text>
              </View>
            </View>
            {selected === method.id && (
              <MaterialIcons name="check-circle" size={22} color="#2563eb" />
            )}
          </TouchableOpacity>
        ))}

        {/* Live breakdown (after method selection) */}
        <View style={styles.breakdown}>
          <Text style={styles.breakdownTitle}>Pricing Breakdown</Text>
          <View style={styles.lineRow}>
            <Text style={styles.lineLabel}>Base</Text>
            <Text style={styles.lineValue}>PKR {Number(baseTotal).toLocaleString()}</Text>
          </View>
          <View style={styles.lineRow}>
            <Text style={styles.lineLabel}>Tier ({tierName || "—"})</Text>
            <Text style={styles.lineValue}>
              {tierAdj >= 0 ? "+" : ""}PKR {Number(tierAdj).toLocaleString()}
            </Text>
          </View>
          <View style={styles.lineRow}>
            <Text style={styles.lineLabel}>Payment Method Fee {selected ? `(${Math.round(selectedFeePct*100)}%)` : ""}</Text>
            <Text style={styles.lineValue}>
              {selected ? `PKR ${Number(methodFee).toLocaleString()}` : "—"}
            </Text>
          </View>
          <View style={[styles.lineRow, styles.totalRow]}>
            <Text style={[styles.lineLabel, styles.totalLabel]}>Total</Text>
            <Text style={[styles.lineValue, styles.totalValue]}>
              PKR {Number(finalTotal).toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By proceeding, you agree to our{" "}
            <Text style={styles.linkText} onPress={() => showInfo("privacy")}>
              Privacy Policy
            </Text>{" "}
            and{" "}
            <Text style={styles.linkText} onPress={() => showInfo("terms")}>
              Terms of Service
            </Text>.
          </Text>

          <TouchableOpacity onPress={() => showInfo("support")}>
            <Text style={styles.helpText}>Need Help? Contact Support</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9fafb" },
  container: { padding: 20, paddingBottom: 40 },
  headerBox: { marginBottom: 20, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "800", color: "#111827" },
  amountText: { fontSize: 16, color: "#2563eb", fontWeight: "700", marginTop: 4 },
  subText: { color: "#6b7280", fontSize: 14, textAlign: "center", marginTop: 4 },

  methodBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  selectedBox: { borderColor: "#2563eb", backgroundColor: "#eff6ff" },
  methodLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  methodTextContainer: { marginLeft: 12, flexShrink: 1 },
  methodName: { fontSize: 16, fontWeight: "600", color: "#111827" },
  methodDesc: { fontSize: 13, color: "#6b7280", marginTop: 2 },

  breakdown: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  breakdownTitle: { fontWeight: "700", marginBottom: 8, color: "#111827" },
  lineRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 3 },
  lineLabel: { color: "#374151" },
  lineValue: { color: "#111827", fontWeight: "700" },
  totalRow: { marginTop: 6, borderTopWidth: 1, borderTopColor: "#e5e7eb", paddingTop: 8 },
  totalLabel: { fontSize: 16 },
  totalValue: { fontSize: 16 },

  continueBtn: {
    marginTop: 20,
    backgroundColor: "#2563eb",
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
  },
  continueText: { color: "#fff", fontSize: 17, fontWeight: "700" },

  footer: { marginTop: 30, alignItems: "center" },
  footerText: { fontSize: 13, color: "#6b7280", textAlign: "center", marginBottom: 8 },
  linkText: { color: "#2563eb", fontWeight: "600", textDecorationLine: "underline" },
  helpText: { color: "#2563eb", fontWeight: "600", fontSize: 14, textDecorationLine: "underline" },
});
