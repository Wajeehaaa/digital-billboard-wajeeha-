// SelectScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

const SelectScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/background.jpg")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.questionText}>Continue As?</Text>

      {/* USER */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Signup")}
      >
        <Text style={styles.buttonText}>User</Text>
      </TouchableOpacity>

      {/* ADMIN */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AdminDashboard")}
      >
        <Text style={styles.buttonText}>Admin</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F3FF", // light lavender
    padding: 20,

    // elegant border frame
    borderWidth: 3,
    borderColor: "#DDD6FE",
    borderRadius: 20,
    margin: 12,
  },

  logo: {
    width: 200,
    height: 200,
    marginBottom: 40,
    opacity: 0.95,
  },

  questionText: {
    fontSize: 26,
    marginBottom: 20,
    fontWeight: "800",
    color: "#5B21B6", // deep purple
    letterSpacing: 0.8,
  },

  button: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#7C3AED", // main purple
    paddingVertical: 16,
    width: "80%",
    borderRadius: 18,
    alignItems: "center",
    marginVertical: 12,

    // smooth modern shadows
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },

  buttonText: {
    fontSize: 18,
    color: "#5B21B6",
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
export default SelectScreen;
