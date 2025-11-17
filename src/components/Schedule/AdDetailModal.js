import React from "react";
import { Modal, View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function AdDetailsModal({ visible, onClose, ad }) {
  if (!ad) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>{ad.title}</Text>
          <Text style={styles.text}>Time: {ad.time}</Text>
          <Text style={styles.text}>Status: {ad.status}</Text>

          <TouchableOpacity style={styles.btn} onPress={onClose}>
            <Text style={styles.btnText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "#00000066", justifyContent: "center", alignItems: "center" },
  card: { backgroundColor: "#fff", padding: 20, borderRadius: 12, width: "80%" },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  text: { marginBottom: 6 },
  btn: { marginTop: 12, backgroundColor: "#0f62fe", padding: 12, borderRadius: 10, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "600" },
});
