// src/screens/ProfileInfoScreen.js
import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ToastAndroid,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { MaterialIcons } from "@expo/vector-icons";
import { useUser } from "../context/UserContext";

export default function ProfileInfoScreen({ navigation }) {
  const { userInfo, loading, updateUserInfo } = useUser();

  // toast animation (used for iOS; Android uses ToastAndroid)
  const toastAnim = useRef(new Animated.Value(100)).current; // start off-screen
  const [showToast, setShowToast] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    avatar: null,
  });

  useEffect(() => {
    if (!loading && userInfo) {
      setForm({
        name: userInfo.name ?? "",
        email: userInfo.email ?? "",
        phone: userInfo.phone ?? "",
        address: userInfo.address ?? "",
        avatar: userInfo.avatar ?? null,
      });
    }
  }, [loading, userInfo]);

  const handleChange = (key, value) => setForm((s) => ({ ...s, [key]: value }));

  const pickImage = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permissions required",
          "Permission to access photos is required to update your profile picture."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        handleChange("avatar", result.assets[0].uri);
      }
    } catch (err) {
      console.warn("Image pick error", err);
      Alert.alert("Error", "Could not pick the image. Try again.");
    }
  };

  const isValidEmail = (e) =>
    !!e && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

  // show iOS animated toast
  const showAnimatedToast = (message = "Changes saved successfully!") => {
    setShowToast(true);
    toastAnim.setValue(100); // reset start
    Animated.timing(toastAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // hide after delay
    setTimeout(() => {
      Animated.timing(toastAnim, {
        toValue: 100,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowToast(false);
      });
    }, 1700);
  };

  const handleSave = async () => {
    if (!form.name || form.name.trim().length < 2) {
      Alert.alert(
        "Invalid name",
        "Please enter a valid full name (min 2 characters)."
      );
      return;
    }
    if (!isValidEmail(form.email)) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }
    if (
      form.phone &&
      !/^0?\d{9,12}$/.test(form.phone.replace(/\s/g, ""))
    ) {
      Alert.alert("Invalid phone", "Please enter a valid phone number.");
      return;
    }

    try {
      await updateUserInfo({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone?.trim() ?? "",
        address: form.address?.trim() ?? "",
        avatar: form.avatar ?? null,
      });

      // show success (platform-specific)
      if (Platform.OS === "android") {
        // native toast on Android
        ToastAndroid.showWithGravity(
          "Changes saved successfully!",
          ToastAndroid.SHORT,
          ToastAndroid.BOTTOM
        );
        // give native toast a moment, then go back
        setTimeout(() => navigation.goBack(), 900);
      } else {
        // iOS / others: show animated toast
        showAnimatedToast("Changes saved successfully!");
        setTimeout(() => navigation.goBack(), 2000);
      }
    } catch (err) {
      console.warn("Save error", err);
      Alert.alert("Error", "Could not save profile. Try again.");
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.profileHeader}>
            <TouchableOpacity onPress={pickImage}>
              {form.avatar ? (
                <Image source={{ uri: form.avatar }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <MaterialIcons name="person" size={64} color="#2563eb" />
                </View>
              )}
            </TouchableOpacity>

            <Text style={styles.profileTitle}>Profile Information</Text>
            <Text style={styles.helperText}>Tap the avatar to change picture</Text>
          </View>

          <View style={styles.formBox}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={form.name}
              onChangeText={(v) => handleChange("name", v)}
              placeholder="e.g. Wajeeha Imran"
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={form.email}
              onChangeText={(v) => handleChange("email", v)}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Phone</Text>
            <TextInput
              style={styles.input}
              value={form.phone}
              onChangeText={(v) => handleChange("phone", v)}
              placeholder="0300xxxxxxx"
              keyboardType="phone-pad"
            />

            <Text style={styles.label}>Address</Text>
            <TextInput
              style={styles.input}
              value={form.address}
              onChangeText={(v) => handleChange("address", v)}
              placeholder="City, Country"
            />

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* iOS Animated Toast (only renders when showToast true) */}
      {showToast && Platform.OS !== "android" && (
        <Animated.View
          style={[
            styles.toast,
            { transform: [{ translateY: toastAnim }] },
          ]}
          pointerEvents="none"
        >
          <MaterialIcons name="check-circle" size={22} color="#fff" />
          <Text style={styles.toastText}>Changes saved successfully!</Text>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { flex: 1, backgroundColor: "#f9fafb" },
  scrollContent: { padding: 16, paddingBottom: 30 },
  profileHeader: { alignItems: "center", marginBottom: 24 },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#2563eb",
  },
  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#2563eb",
  },
  profileTitle: { fontSize: 22, fontWeight: "700", color: "#111827", marginTop: 4 },
  helperText: { fontSize: 12, color: "#6b7280", marginTop: 4 },
  formBox: { backgroundColor: "#fff", padding: 16, borderRadius: 12, elevation: 2 },
  label: { fontSize: 14, fontWeight: "600", color: "#111827", marginTop: 12, marginBottom: 6 },
  input: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    fontSize: 16,
  },
  saveBtn: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    alignItems: "center",
  },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "700" },

  // toast
  toast: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#22c55e",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 8,
  },
  toastText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
    marginLeft: 8,
  },
});
