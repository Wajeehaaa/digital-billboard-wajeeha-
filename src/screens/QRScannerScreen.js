// src/screens/QRScannerScreen.js
import React from "react";
import { View, StyleSheet } from "react-native";
import QRCodeScanner from "../components/Auth/QRCodeScanner";

export default function QRScannerScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <QRCodeScanner
        onScanned={(data) => {
          console.log("QR scanned:", data);
          navigation.reset({ index: 0, routes: [{ name: "HomeDashboard" }] });
        }}
      />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: "#fff" } });
