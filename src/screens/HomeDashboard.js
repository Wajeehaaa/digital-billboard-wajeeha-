// src/screens/HomeDashboard.js
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useUser } from "../context/UserContext";
import { Ionicons } from "@expo/vector-icons"; // make sure you installed expo/vector-icons

export default function HomeDashboard() {
  const navigation = useNavigation();
  const { user } = useUser();

  return (
    <View style={styles.container}>
      {/* 🔹 Profile Header Card */}
      <View style={styles.profileCard}>
        {/* Edit icon at top-right corner */}
        <TouchableOpacity
          style={styles.editCornerIcon}
          onPress={() => navigation.navigate("ProfileInfo")}
        >
          <Ionicons name="create-outline" size={22} color="#007AFF" />
        </TouchableOpacity>

        <View style={styles.profileTop}>
          <Image
            source={require("../assets/profile.jpg")}
            style={styles.profileImage}
          />
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
      </View>

      {/* 🔹 User Stats */}
      <View style={styles.infoGrid}>
        <View style={styles.infoCard}>
          <Ionicons name="megaphone-outline" size={22} color="#007AFF" />
          <Text style={styles.infoLabel}>Ads Planned</Text>
          <Text style={styles.infoValue}>{user.totalAds}</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="cash-outline" size={22} color="#007AFF" />
          <Text style={styles.infoLabel}>Total Spent</Text>
          <Text style={styles.infoValue}>{user.totalSpent}</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="calendar-outline" size={22} color="#007AFF" />
          <Text style={styles.infoLabel}>Next Schedule</Text>
          <Text style={styles.infoValue}>{user.nextSchedule}</Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="star-outline" size={22} color="#007AFF" />
          <Text style={styles.infoLabel}>Plan Type</Text>
          <Text style={styles.infoValue}>{user.planType}</Text>
        </View>
      </View>

      {/* 🔹 Navigation Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Planner")}
        >
          <Ionicons name="add-circle-outline" size={18} color="#fff" />
          <Text style={styles.buttonText}>Plan Your Ad</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("AdGenerator")}
        >
          <Ionicons name="sparkles-outline" size={18} color="#fff" />
          <Text style={styles.buttonText}>Generate Ad</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Schedule")}
        >
          <Ionicons name="time-outline" size={18} color="#fff" />
          <Text style={styles.buttonText}>My Schedule</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFF",
    padding: 20,
  },

  // Profile Card
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    position: "relative",
  },
  profileTop: {
    position: "relative",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  editCornerIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 5,
    elevation: 3,
    zIndex: 10,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginTop: 10,
  },
  userEmail: {
    fontSize: 14,
    color: "#777",
  },

  // Info Grid
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  infoCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoLabel: {
    fontSize: 13,
    color: "#555",
    marginTop: 5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 4,
    color: "#222",
  },

  // Buttons
  buttonContainer: {
    marginTop: 10,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 8,
  },
});
