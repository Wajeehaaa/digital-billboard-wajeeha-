// src/screens/OnBoardingscreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function OnBoardingScreen({ navigation }) {
  const features = [
    { title: "Ad Upload", description: "Upload images, videos, or text ads quickly from your device.", icon: "cloud-upload", color: "#2563eb" },
    { title: "AI Ad Creation", description: "Generate creative ad visuals from a short text prompt.", icon: "auto-awesome", color: "#16a34a" },
    { title: "Smart Scheduling", description: "Book daily, weekly or monthly slots and manage timings easily.", icon: "calendar-today", color: "#db2777" },
    { title: "Reports & Payments", description: "Track your spend, revenue and approve invoices in one place.", icon: "pie-chart", color: "#f59e0b" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.outer} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to AI Billboard</Text>
        <Text style={styles.subtitle}>A simple platform to create, schedule & manage billboard ads.</Text>
      </View>

      <View style={styles.features}>
        {features.map((f, i) => (
          <View style={styles.card} key={i}>
            <View style={[styles.iconWrap, { backgroundColor: f.color + "22" }]}>
              <MaterialIcons name={f.icon} size={28} color={f.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{f.title}</Text>
              <Text style={styles.cardDesc}>{f.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.ctaWrap}>
        <TouchableOpacity style={styles.primary} onPress={() => navigation.reset({ index: 0, routes: [{ name: "HomeDashboard" }] })}>
          <Text style={styles.primaryText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ghost} onPress={() => navigation.reset({ index: 0, routes: [{ name: "HomeDashboard" }] })}>
          <Text style={styles.ghostText}>Skip for now</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  outer: { padding: 20, backgroundColor: "#f9fafb", flexGrow: 1 },
  header: { marginBottom: 18 },
  title: { fontSize: 26, fontWeight: "800", color: "#0f172a" },
  subtitle: { marginTop: 6, color: "#64748b", fontSize: 14 },
  features: { marginTop: 10 },
  card: { flexDirection: "row", backgroundColor: "#fff", padding: 14, borderRadius: 12, alignItems: "center", marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.04, shadowOffset: { width: 0, height: 1 }, shadowRadius: 4, elevation: 2, },
  iconWrap: { width: 56, height: 56, borderRadius: 12, alignItems: "center", justifyContent: "center", marginRight: 12 },
  cardTitle: { fontWeight: "700", fontSize: 16, color: "#0f172a" },
  cardDesc: { marginTop: 6, color: "#64748b", fontSize: 13 },
  ctaWrap: { marginTop: 20 },
  primary: { backgroundColor: "#2196F3", paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  primaryText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  ghost: { marginTop: 12, paddingVertical: 12, borderRadius: 12, alignItems: "center" },
  ghostText: { color: "#64748b" },
});
