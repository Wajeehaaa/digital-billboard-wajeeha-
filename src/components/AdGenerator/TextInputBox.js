import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";

export default function TextInputBox({ onChange }) {
  const [text, setText] = useState("");
  return (
    <View style={styles.card}>
      <TextInput
        placeholder="Write a short description for your ad (e.g. 'Fresh bakery deals, bright colors, logo top-right')"
        multiline
        style={styles.input}
        value={text}
        onChangeText={(t) => {
          setText(t);
          if (onChange) onChange(t);
        }}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: 12, borderRadius: 12, backgroundColor: "#fff", marginBottom: 12 },
  input: { minHeight: 100, textAlignVertical: "top" },
});
