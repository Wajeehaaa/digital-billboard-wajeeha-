// src/navigation/AppNavigator.js (optional if you use App.js directly)
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import OnBoardingScreen from "../screens/OnBoardingscreen";
import HomeDashboard from "../screens/HomeDashboard";
import PlannerScreen from "../screens/PlannerScreen";
import AdGeneratorScreen from "../screens/AdGeneratorScreen";
import ScheduleScreen from "../screens/ScheduleScreen";
import BookingScreen from "../screens/BookingScreen";
import PaymentMethodScreen from "../screens/PaymentMethodScreen";
import PaymentDetailsScreen from "../screens/PaymentDetailsScreen";
import PaymentSuccessScreen from "../screens/PaymentSuccessScreen";
import AdminDashboard from "../screens/AdminDashboard";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";
import SelectScreen from "../screens/SelectScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: "center",
        headerStyle: { backgroundColor: "#2196F3" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "700" },
      }}
      initialRouteName="Welcome"
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Select" component={SelectScreen} options={{ title: "Select Option" }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
      <Stack.Screen name="Signup" component={SignupScreen} options={{ title: "Create Account" }} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: "Forgot Password" }} />
      <Stack.Screen name="OnBoarding" component={OnBoardingScreen} options={{ title: "Getting Started" }} />

      <Stack.Screen name="HomeDashboard" component={HomeDashboard} options={{ headerShown: false }} />
      <Stack.Screen name="Planner" component={PlannerScreen} options={{ title: "Ad Planner" }} />
      <Stack.Screen name="AdGenerator" component={AdGeneratorScreen} options={{ title: "AI Ad Generator" }} />
      <Stack.Screen name="Schedule" component={ScheduleScreen} options={{ title: "My Schedule" }} />
      <Stack.Screen name="Booking" component={BookingScreen} options={{ title: "My Bookings" }} />

      <Stack.Screen name="Payment" component={() => null} options={{ title: "Payment" }} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} options={{ title: "Select Payment Method" }} />
      <Stack.Screen name="PaymentDetails" component={PaymentDetailsScreen} options={{ title: "Payment Details" }} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ title: "Payment Success" }} />

      <Stack.Screen name="AdminDashboard" component={AdminDashboard} options={{ title: "Admin Dashboard" }} />
    </Stack.Navigator>
  );
}
