import React, { useState } from "react";
import { TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { generateAdImage } from "../../services/aiService"; // stub

export default function GenerateButton({ prompt = "Sample ad prompt", onComplete }) {
  const [loading, setLoading] = useState(false);
  const handleGenerate = async () => {
    try {
      setLoading(true);
      // call AI service - placeholder
      const img = await generateAdImage(prompt);
      setLoading(false);
      Alert.alert("Generated", "Preview updated (mock).");
      if (onComplete) onComplete(img);
    } catch (e) {
      setLoading(false);
      Alert.alert("Error", "AI generation failed");
    }
  };
  return (
    <TouchableOpacity onPress={handleGenerate} style={styles.btn}>
      <Text style={styles.text}>{loading ? "Generating..." : "Generate Ad (AI)"}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: "#0f62fe", padding: 14, borderRadius: 12, alignItems: "center", marginBottom: 12 },
  text: { color: "#fff", fontWeight: "600" },
});
