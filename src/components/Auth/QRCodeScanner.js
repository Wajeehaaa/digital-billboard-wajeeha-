// src/components/Auth/QRCodeScanner.js
import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function QRCodeScanner({ onScanned }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [ready, setReady] = useState(false);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!permission || !permission.granted) requestPermission();
  }, [permission, requestPermission]);

  const handleBarcode = useCallback(({ data }) => {
    if (scanned) return;
    setScanned(true);
    Alert.alert("QR scanned", data, [{ text: "Continue", onPress: () => onScanned?.(data) }]);
  }, [scanned, onScanned]);

  if (!permission) {
    return <View style={styles.center}><ActivityIndicator /><Text style={{ marginTop: 8 }}>Requesting camera permission…</Text></View>;
  }
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 12 }}>We need your permission to use the camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.btn}><Text style={styles.btnText}>Grant Permission</Text></TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.scannerBox}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          onCameraReady={() => setReady(true)}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={scanned ? undefined : handleBarcode}
        />
        {!ready && (
          <View style={styles.overlay}>
            <ActivityIndicator color="#fff" />
            <Text style={{ color: "#fff", marginTop: 6 }}>Starting camera…</Text>
          </View>
        )}
      </View>
      <TouchableOpacity onPress={() => setScanned(false)} style={[styles.btn, { marginTop: 14 }]}>
        <Text style={styles.btnText}>Scan again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  container: { flex: 1, padding: 18, backgroundColor: "#fff", alignItems: "center" },
  scannerBox: { width: "100%", height: 360, borderRadius: 12, overflow: "hidden", backgroundColor: "#000" },
  overlay: { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.25)" },
  btn: { backgroundColor: "#0f62fe", padding: 12, borderRadius: 10, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "600" },
});
