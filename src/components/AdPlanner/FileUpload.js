import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { MaterialIcons } from "@expo/vector-icons";
import { Video } from "expo-av";

export default function FileUpload({ onFileSelect }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileType, setFileType] = useState(null);

  const pickFile = async () => {
    // Ask for permission
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Denied",
        "You need to allow gallery access to upload ads."
      );
      return;
    }

    try {
      // ✅ Open gallery WITHOUT editing mode
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: false, // no crop screen
        quality: 1,
        selectionLimit: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setSelectedFile(asset.uri);
        setFileType(asset.type);
        if (onFileSelect) onFileSelect(asset.uri);
      }
    } catch (error) {
      console.log("Error picking file:", error);
      Alert.alert("Error", "Something went wrong while selecting the file.");
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFileType(null);
    if (onFileSelect) onFileSelect(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Upload Your Ad Content</Text>

      {selectedFile ? (
        <>
          {fileType === "video" ? (
            <Video
              source={{ uri: selectedFile }}
              rate={1.0}
              volume={1.0}
              isMuted={false}
              resizeMode="cover"
              shouldPlay={false}
              useNativeControls
              style={styles.preview}
            />
          ) : (
            <Image source={{ uri: selectedFile }} style={styles.preview} />
          )}

          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#f43f5e" }]} onPress={removeFile}>
              <MaterialIcons name="delete" size={20} color="#fff" />
              <Text style={styles.actionText}>Remove</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#2196F3" }]}
              onPress={pickFile}
            >
              <MaterialIcons name="refresh" size={20} color="#fff" />
              <Text style={styles.actionText}>Change</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <View style={styles.placeholder}>
            <MaterialIcons name="insert-photo" size={40} color="#9ca3af" />
            <Text style={styles.placeholderText}>No file selected</Text>
          </View>

          <TouchableOpacity style={styles.uploadBtn} onPress={pickFile}>
            <MaterialIcons name="upload-file" size={20} color="#fff" />
            <Text style={styles.uploadText}>Choose from Gallery</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 2,
  },
  label: { fontSize: 16, fontWeight: "700", marginBottom: 12, color: "#111827" },
  preview: { width: "100%", height: 180, borderRadius: 10, marginBottom: 12 },
  placeholder: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: "#f9fafb",
  },
  placeholderText: { color: "#9ca3af", marginTop: 6 },
  uploadBtn: {
    flexDirection: "row",
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  uploadText: { color: "#fff", fontWeight: "700", marginLeft: 8 },

  // ✅ For Remove / Change buttons
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionBtn: {
    flexDirection: "row",
    flex: 1,
    marginHorizontal: 4,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
});
