import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function AdPreviewBox({ imageUri }) {
  // show placeholder if no imageUri
  return (
    <View style={styles.card}>
      <Text style={{ fontWeight: "700", marginBottom: 8 }}>Preview</Text>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.preview} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={{ color: "#64748b" }}>Your ad preview will appear here</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 12 },
  preview: { width: "100%", height: 200, borderRadius: 12 },
  placeholder: { height: 200, borderRadius: 12, borderWidth: 1, borderColor: "#e2e8f0", alignItems: "center", justifyContent: "center" },
});
