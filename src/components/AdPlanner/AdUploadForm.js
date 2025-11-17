import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function AdUploadForm() {
  const [image, setImage] = useState(null);
  const [headline, setHeadline] = useState("");

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
    if (!res.cancelled) setImage(res.uri);
  };

  const upload = () => {
    // placeholder: validate + upload
    if (!headline) return Alert.alert("Validation", "Add a headline");
    if (!image) return Alert.alert("Validation", "Pick an image");
    Alert.alert("Uploaded", "Ad uploaded locally (mock). Proceed to slot & pricing.");
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Upload Ad</Text>
      <TextInput placeholder="Headline" style={styles.input} value={headline} onChangeText={setHeadline} />
      <TouchableOpacity style={styles.pickBtn} onPress={pickImage}>
        <Text style={styles.pickText}>{image ? "Change image" : "Pick image"}</Text>
      </TouchableOpacity>
      {image && <Image source={{ uri: image }} style={styles.preview} />}
      <TouchableOpacity style={styles.submitBtn} onPress={upload}>
        <Text style={{ color: "#fff", fontWeight: "600" }}>Upload</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontWeight: "700", marginBottom: 8 },
  input: { backgroundColor: "#f1f5f9", padding: 10, borderRadius: 8, marginBottom: 8 },
  pickBtn: { padding: 12, borderRadius: 8, alignItems: "center", backgroundColor: "#eef2ff", marginBottom: 8 },
  pickText: { color: "#0f62fe", fontWeight: "600" },
  preview: { width: "100%", height: 160, borderRadius: 10, marginBottom: 8 },
  submitBtn: { backgroundColor: "#0f62fe", padding: 12, borderRadius: 10, alignItems: "center" },
});
