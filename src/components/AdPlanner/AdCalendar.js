import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function AdCalendar({ selectedSlots = [], onChange }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [days, setDays] = useState([]);

  useEffect(() => generateDays(currentDate), [currentDate]);

  const generateDays = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let i = 1; i <= totalDays; i++) arr.push(new Date(year, month, i).toISOString().split("T")[0]);
    setDays(arr);
  };

  const toggleDate = (day) => {
    if (!day) return;
    const updated = selectedSlots.includes(day)
      ? selectedSlots.filter((d) => d !== day)
      : [...selectedSlots, day];
    onChange(updated);
  };

  const month = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>
          <MaterialIcons name="chevron-left" size={24} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerText}>{month} {year}</Text>
        <TouchableOpacity onPress={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}>
          <MaterialIcons name="chevron-right" size={24} color="#111" />
        </TouchableOpacity>
      </View>
      <View style={styles.weekdays}>
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
          <Text key={d} style={styles.weekday}>{d}</Text>
        ))}
      </View>
      <View style={styles.days}>
        {days.map((day, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.dayCell, selectedSlots.includes(day) && styles.selected]}
            onPress={() => toggleDate(day)}
          >
            <Text style={[styles.dayText, selectedSlots.includes(day) && styles.selectedText]}>
              {day ? parseInt(day.split("-")[2]) : ""}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", borderRadius: 12, padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  headerText: { fontSize: 18, fontWeight: "700" },
  weekdays: { flexDirection: "row", justifyContent: "space-around", marginTop: 10 },
  weekday: { fontWeight: "600", width: 40, textAlign: "center", color: "#6b7280" },
  days: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: 8 },
  dayCell: { width: "13%", aspectRatio: 1, justifyContent: "center", alignItems: "center", marginVertical: 4 },
  selected: { backgroundColor: "#2196F3", borderRadius: 8 },
  dayText: { fontSize: 15 },
  selectedText: { color: "#fff", fontWeight: "700" },
});
