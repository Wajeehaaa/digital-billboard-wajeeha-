// WelcomeScreen.js
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Animated,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const BACKGROUND = require("../assets/background.jpg");

export default function WelcomeScreen({ navigation }) {
  const fadeTitle = useRef(new Animated.Value(0)).current;
  const fadeSubtitle = useRef(new Animated.Value(0)).current;
  const buttonY = useRef(new Animated.Value(20)).current;
  const fadeButtons = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeTitle, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(fadeSubtitle, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(fadeButtons, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.spring(buttonY, { toValue: 0, friction: 8, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <ImageBackground source={BACKGROUND} style={styles.background} resizeMode="cover">
      <View style={styles.overlay} />

      <View style={styles.center}>
        <MaterialIcons name="smart-display" size={80} color="#2196F3" />

        <Animated.Text style={[styles.title, { opacity: fadeTitle }]}>
          AI-Enhanced Digital Billboard
        </Animated.Text>

        <Animated.Text style={[styles.subtitle, { opacity: fadeSubtitle }]}>
          Smart ad planning • QR login • AI-driven creatives
        </Animated.Text>

        <Animated.View
          style={{
            opacity: fadeButtons,
            transform: [{ translateY: buttonY }],
            width: "100%",
          }}
        >
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#2196F3" }]}
            onPress={() => navigation.navigate("Select")}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: "100%", height: "100%" },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.55)" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 28 },
  title: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#ccc",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 8,
    elevation: 3,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
