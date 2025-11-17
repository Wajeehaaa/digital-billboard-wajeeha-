import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function ApprovalButtons({ onApprove, onReject }) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={[styles.btn, styles.approve]} onPress={onApprove}>
        <Text style={styles.text}>Approve</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.reject]} onPress={onReject}>
        <Text style={styles.text}>Reject</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "flex-end", marginTop: 8 },
  btn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginLeft: 8 },
  approve: { backgroundColor: "#16a34a" },
  reject: { backgroundColor: "#dc2626" },
  text: { color: "#fff", fontWeight: "600" },
});
