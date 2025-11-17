import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function AdGeneratorScreen({ navigation }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedAd, setGeneratedAd] = useState(null);

  // Simulated AI generation (replace later with real API call)
  const handleGenerate = async () => {
    if (!prompt.trim()) return alert("Please enter a prompt to generate your ad.");

    setLoading(true);
    setGeneratedAd(null);

    setTimeout(() => {
      setGeneratedAd({
        title: "AI-Generated Ad",
        description: `“${prompt}”\n\nYour ad creative includes a catchy headline, strong CTA, and image layout optimized for digital billboards.`,
        suggestion: "Tip: You can edit this ad or upload your own creative next.",
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* 🔙 Back Arrow */}

        {/* 🔹 Header */}
        <Text style={styles.header}>Generate an Ad with AI 🤖</Text>
        <Text style={styles.subText}>
          Describe your ad idea — our AI will help you create engaging billboard content.
        </Text>

        {/* 🔹 Input Field */}
        <View style={styles.inputBox}>
          <TextInput
            style={styles.textInput}
            placeholder="e.g. Create an ad for a new summer clothing sale..."
            value={prompt}
            onChangeText={setPrompt}
            multiline
          />
        </View>

        {/* 🔹 Generate Button */}
        <TouchableOpacity
          style={styles.generateBtn}
          onPress={handleGenerate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <MaterialIcons name="auto-awesome" size={20} color="#fff" />
              <Text style={styles.btnText}>Generate Ad</Text>
            </>
          )}
        </TouchableOpacity>

        {/* 🔹 Generated Ad Preview */}
        {generatedAd && (
          <View style={styles.previewBox}>
            <Text style={styles.adTitle}>{generatedAd.title}</Text>
            <Text style={styles.adDescription}>{generatedAd.description}</Text>
            <Text style={styles.adSuggestion}>{generatedAd.suggestion}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  container: {
    padding: 20,
  },
  backButton: {
    marginBottom: 10,
    padding: 6,
  },
  header: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 6,
  },
  subText: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 20,
  },
  inputBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  textInput: {
    minHeight: 100,
    fontSize: 15,
    color: "#111827",
    textAlignVertical: "top",
  },
  generateBtn: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    marginLeft: 8,
  },
  previewBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  adTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  adDescription: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 8,
    lineHeight: 22,
  },
  adSuggestion: {
    fontSize: 13,
    color: "#6b7280",
  },
});
