import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function UserActions({ onBlock, onDelete }) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={[styles.btn, styles.block]} onPress={onBlock}>
        <Text style={styles.text}>Block</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.delete]} onPress={onDelete}>
        <Text style={styles.text}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row" },
  btn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 8, marginRight: 8 },
  block: { backgroundColor: "#f59e0b" },
  delete: { backgroundColor: "#dc2626" },
  text: { color: "#fff", fontWeight: "600" },
});
