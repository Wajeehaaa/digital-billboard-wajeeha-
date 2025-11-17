import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";

export default function TextAdInput({ onChange }) {
  const [text, setText] = useState("");

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Text-based Ad</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter ad text (e.g. '50% off shoes today only!')"
        value={text}
        onChangeText={(val) => {
          setText(val);
          if (onChange) onChange(val);
        }}
        multiline
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 12 },
  label: { fontWeight: "600", marginBottom: 8 },
  input: {
    backgroundColor: "#f1f5f9",
    padding: 10,
    borderRadius: 8,
    minHeight: 80,
    textAlignVertical: "top",
  },
});
