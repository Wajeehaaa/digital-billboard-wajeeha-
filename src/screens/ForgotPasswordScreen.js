import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import * as Font from "expo-font";
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";

const ForgotPasswordScreen = () => {
  const navigation = useNavigation();

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  const otpRefs = Array(4)
    .fill()
    .map(() => useRef(null));

  // Load Fonts
  useEffect(() => {
    Font.loadAsync({
      MontserratRegular: require("../../assets/fonts/Montserrat-Regular.ttf"),
      MontserratBold: require("../../assets/fonts/Montserrat-Bold.ttf"),
      MontserratSemiBold: require("../../assets/fonts/Montserrat-SemiBold.ttf"),
    }).then(() => setFontsLoaded(true));
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  // ---------------- DUMMY OTP LOGIC ----------------
  const GENERATED_OTP = "1234";

  const sendOtp = () => {
    if (mobile.trim() === "" || mobile.length < 10) {
      Alert.alert("Alert", "Please enter a valid mobile number");
      return;
    }
    setOtpSent(true);
    Alert.alert("OTP Sent", "Dummy OTP is 1234");
  };

  const verifyOtp = () => {
    const full = otp.join("");
    if (full === GENERATED_OTP) {
      setModalVisible(true);
    } else {
      Alert.alert("Error", "Wrong OTP. Try 1234");
    }
  };

  const updatePassword = () => {
    if (!newPassword.trim()) {
      Alert.alert("Error", "Enter new password");
      return;
    }

    Alert.alert("Success", "Password updated (dummy)");
    setModalVisible(false);
    navigation.goBack();
  };

  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== "" && index < 3) {
      otpRefs[index + 1].current.focus();
    }
  };

  // --------------------------------------------------

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={require("../Images/1st_rm.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          Enter your mobile number to receive OTP
        </Text>

        {/* PHONE INPUT */}
        <View style={styles.inputRow}>
          <Icon name="phone" size={24} color="#6B7280" />
          <Text style={styles.prefix}>+92</Text>
          <TextInput
            placeholder="3001234567"
            value={mobile}
            maxLength={10}
            keyboardType="numeric"
            onChangeText={(t) => setMobile(t.replace(/[^0-9]/g, ""))}
            style={styles.input}
          />
        </View>

        {/* OTP INPUT */}
        {otpSent && (
          <View style={styles.otpRow}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={otpRefs[index]}
                maxLength={1}
                keyboardType="numeric"
                value={digit}
                onChangeText={(v) => handleOtpChange(v, index)}
                style={styles.otpBox}
              />
            ))}
          </View>
        )}

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={otpSent ? verifyOtp : sendOtp}
        >
          <Text style={styles.buttonText}>
            {otpSent ? "Verify OTP" : "Send OTP"}
          </Text>
        </TouchableOpacity>

        {/* RESET PASSWORD MODAL */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Create New Password</Text>
              <TextInput
                placeholder="Enter new password"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
                style={styles.modalInput}
              />

              <TouchableOpacity style={styles.modalButton} onPress={updatePassword}>
                <Text style={styles.modalButtonText}>Update Password</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 180,
    height: 180,
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontFamily: "MontserratBold",
    color: "#1F2937",
    marginBottom: 5,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#6B7280",
    fontFamily: "MontserratRegular",
    marginBottom: 30,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 15,
    width: "100%",
    height: 55,
    marginBottom: 20,
  },

  prefix: {
    marginLeft: 10,
    fontSize: 16,
    fontFamily: "MontserratSemiBold",
    color: "#4B5563",
  },

  input: {
    flex: 1,
    paddingLeft: 10,
    fontSize: 16,
    fontFamily: "MontserratRegular",
  },

  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: 25,
  },

  otpBox: {
    width: 55,
    height: 55,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    textAlign: "center",
    fontSize: 20,
    fontFamily: "MontserratSemiBold",
    color: "#1F2937",
    elevation: 2,
  },

  button: {
    width: "100%",
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
    elevation: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "MontserratSemiBold",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "85%",
    backgroundColor: "white",
    padding: 25,
    borderRadius: 20,
    elevation: 5,
  },

  modalTitle: {
    fontSize: 20,
    fontFamily: "MontserratBold",
    color: "#1F2937",
    marginBottom: 15,
  },

  modalInput: {
    width: "100%",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 12,
    fontSize: 16,
    fontFamily: "MontserratRegular",
    marginBottom: 20,
  },

  modalButton: {
    width: "100%",
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
  },

  modalButtonText: {
    color: "white",
    fontFamily: "MontserratSemiBold",
    fontSize: 16,
  },
});
