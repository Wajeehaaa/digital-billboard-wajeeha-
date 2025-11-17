import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { MaterialIcons, FontAwesome5, FontAwesome } from "@expo/vector-icons";

export default function PaymentDetailsScreen({ navigation, route }) {
  const { method, total, tier } = route.params;
  const [form, setForm] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    phoneNumber: "",
    accountNo: "",
    bankName: "",
  });

  const handleChange = (key, value) => setForm({ ...form, [key]: value });

  // Validation helpers
  const validateCardNumber = (num) => /^\d{16}$/.test(num.replace(/\s/g, ""));
  const validateExpiry = (exp) => /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(exp);
  const validateCVV = (cvv) => /^[0-9]{3,4}$/.test(cvv);
  const validatePhone = (num) => /^03\d{9}$/.test(num);
  const validateAccount = (num) => /^\d{8,20}$/.test(num);
  const validateBankName = (name) => name.trim().length > 2;

  const handleConfirm = () => {
    let valid = false;

    switch (method) {
      case "card":
        valid =
          validateCardNumber(form.cardNumber) &&
          validateExpiry(form.expiry) &&
          validateCVV(form.cvv);
        if (!valid) {
          Alert.alert(
            "Invalid Card Info",
            "Please enter a valid 16-digit card number, correct expiry (MM/YY), and 3-4 digit CVV."
          );
          return;
        }
        break;

      case "easypaisa":
      case "jazzcash":
        valid = validatePhone(form.phoneNumber);
        if (!valid) {
          Alert.alert(
            "Invalid Mobile Number",
            "Enter a valid 11-digit Pakistani mobile number starting with 03."
          );
          return;
        }
        break;

      case "bank":
        valid = validateAccount(form.accountNo) && validateBankName(form.bankName);
        if (!valid) {
          Alert.alert(
            "Invalid Bank Info",
            "Enter a valid account number (8-20 digits) and a correct bank name."
          );
          return;
        }
        break;

      default:
        Alert.alert("Error", "Invalid payment method selected.");
        return;
    }

    navigation.replace("PaymentSuccess", { method, total, tier });
  };

  const renderFields = () => {
    switch (method) {
      case "card":
        return (
          <>
            <Text style={styles.label}>Card Number</Text>
            <TextInput
              placeholder="1234 5678 9012 3456"
              keyboardType="number-pad"
              style={styles.input}
              maxLength={19}
              value={form.cardNumber}
              onChangeText={(v) =>
                handleChange(
                  "cardNumber",
                  v.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim()
                )
              }
            />

            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>Expiry (MM/YY)</Text>
                <TextInput
                  placeholder="MM/YY"
                  style={styles.input}
                  maxLength={5}
                  value={form.expiry}
                  onChangeText={(v) => handleChange("expiry", v)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>CVV</Text>
                <TextInput
                  placeholder="123"
                  keyboardType="number-pad"
                  secureTextEntry
                  style={styles.input}
                  maxLength={4}
                  value={form.cvv}
                  onChangeText={(v) => handleChange("cvv", v)}
                />
              </View>
            </View>

            <Text style={styles.helper}>
              Your card information is securely encrypted.
            </Text>
          </>
        );

      case "easypaisa":
        return (
          <>
            <Text style={styles.label}>Easypaisa Mobile Number</Text>
            <TextInput
              placeholder="03XXXXXXXXX"
              keyboardType="phone-pad"
              style={styles.input}
              maxLength={11}
              value={form.phoneNumber}
              onChangeText={(v) =>
                handleChange("phoneNumber", v.replace(/\D/g, ""))
              }
            />
            <Text style={styles.helper}>
              Ensure your Easypaisa wallet is active and has sufficient balance.
            </Text>
          </>
        );

      case "jazzcash":
        return (
          <>
            <Text style={styles.label}>JazzCash Mobile Number</Text>
            <TextInput
              placeholder="03XXXXXXXXX"
              keyboardType="phone-pad"
              style={styles.input}
              maxLength={11}
              value={form.phoneNumber}
              onChangeText={(v) =>
                handleChange("phoneNumber", v.replace(/\D/g, ""))
              }
            />
            <Text style={styles.helper}>
              Ensure this number is registered with JazzCash and has sufficient
              funds.
            </Text>
          </>
        );

      case "bank":
        return (
          <>
            <Text style={styles.label}>Bank Account Number</Text>
            <TextInput
              placeholder="Enter account number"
              keyboardType="number-pad"
              style={styles.input}
              maxLength={20}
              value={form.accountNo}
              onChangeText={(v) =>
                handleChange("accountNo", v.replace(/\D/g, ""))
              }
            />

            <Text style={styles.label}>Bank Name</Text>
            <TextInput
              placeholder="HBL, UBL, Meezan, etc."
              style={styles.input}
              value={form.bankName}
              onChangeText={(v) => handleChange("bankName", v)}
            />

            <Text style={styles.helper}>
              Ensure your bank supports online transfers.
            </Text>
          </>
        );

      default:
        return <Text>Invalid payment method.</Text>;
    }
  };

  const getIcon = () => {
    switch (method) {
      case "card":
        return <MaterialIcons name="credit-card" size={36} color="#2563eb" />;
      case "easypaisa":
        return <FontAwesome5 name="money-bill-wave" size={34} color="#22c55e" />;
      case "jazzcash":
        return <FontAwesome5 name="mobile-alt" size={34} color="#f59e0b" />;
      case "bank":
        return <FontAwesome name="bank" size={34} color="#6b7280" />;
      default:
        return null;
    }
  };

  const methodTitle =
    method === "card"
      ? "Credit / Debit Card"
      : method === "easypaisa"
      ? "Easypaisa"
      : method === "jazzcash"
      ? "JazzCash"
      : "Bank Transfer";

  // Footer popups (match PaymentMethodScreen behavior)
  const showInfo = (type) => {
    switch (type) {
      case "privacy":
        Alert.alert(
          "Privacy Policy",
          "We value your privacy and ensure your personal data and payment details are securely handled."
        );
        break;
      case "terms":
        Alert.alert(
          "Terms of Service",
          "By using this app, you agree to follow our platform rules and payment policies to ensure safe transactions."
        );
        break;
      case "refund":
        Alert.alert(
          "Refund Policy",
          "Refunds are processed according to our policy. If you have any issues, please contact support."
        );
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {getIcon()}
        <Text style={styles.title}>Pay with {methodTitle}</Text>
        <Text style={styles.amount}>Amount: PKR {total.toLocaleString()}</Text>
        {tier ? <Text style={styles.amount}>Tier: {String(tier).toUpperCase()}</Text> : null}
      </View>

      <View style={styles.formBox}>{renderFields()}</View>

      <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
        <Text style={styles.confirmText}>Confirm Payment</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          By proceeding, you agree to our{" "}
          <Text style={styles.link} onPress={() => showInfo("privacy")}>
            Privacy Policy
          </Text>
          ,{" "}
          <Text style={styles.link} onPress={() => showInfo("terms")}>
            Terms of Service
          </Text>
          , and{" "}
          <Text style={styles.link} onPress={() => showInfo("refund")}>
            Refund Policy
          </Text>
          .
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 20 },
  header: { alignItems: "center", marginBottom: 20 },
  title: { fontSize: 22, fontWeight: "800", color: "#111827", marginTop: 8 },
  amount: { fontSize: 18, color: "#2563eb", fontWeight: "600", marginTop: 6 },
  formBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  label: { fontSize: 15, fontWeight: "600", color: "#111827", marginBottom: 6 },
  input: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    fontSize: 15,
    marginBottom: 12,
  },
  helper: { fontSize: 13, color: "#6b7280", marginBottom: 6 },
  row: { flexDirection: "row" },
  confirmBtn: {
    backgroundColor: "#2563eb",
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  confirmText: { color: "#fff", fontSize: 17, fontWeight: "700" },
  footer: { marginBottom: 30 },
  footerText: { fontSize: 13, color: "#6b7280", textAlign: "center" },
  link: { color: "#2563eb", textDecorationLine: "underline", fontWeight: "600" },
});
