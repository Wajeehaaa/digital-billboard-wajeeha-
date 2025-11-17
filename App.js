// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import "./src/services/firebase";


// ✅ Context
import { UserProvider } from "./src/context/UserContext";

// ✅ Screens
import WelcomeScreen from "./src/screens/WelcomeScreen";
import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import OnBoardingScreen from "./src/screens/OnBoardingscreen";
import HomeDashboard from "./src/screens/HomeDashboard";
import PlannerScreen from "./src/screens/PlannerScreen";
import AdGeneratorScreen from "./src/screens/AdGeneratorScreen";
import ScheduleScreen from "./src/screens/ScheduleScreen";
import BookingScreen from "./src/screens/BookingScreen";
import PaymentMethodScreen from "./src/screens/PaymentMethodScreen";
import PaymentDetailsScreen from "./src/screens/PaymentDetailsScreen";
import PaymentSuccessScreen from "./src/screens/PaymentSuccessScreen";
import AdminDashboard from "./src/screens/AdminDashboard";
import ProfileInfoScreen from "./src/screens/ProfileInfoScreen";
import SelectScreen from "./src/screens/SelectScreen";
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: true,
            headerTitleAlign: "center",
            headerStyle: { backgroundColor: "#2196F3" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "700" },
          }}
        >
          {/* --- AUTH FLOW --- */}
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Select" component={SelectScreen} options={{ title: "Select Option" }} />
          <Stack.Screen name="Signup" component={SignupScreen} options={{ title: "Create Account" }} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: "Forgot Password" }} />
          <Stack.Screen name="OnBoarding" component={OnBoardingScreen} options={{ title: "Getting Started" }} />

          {/* --- MAIN DASHBOARD --- */}
          <Stack.Screen name="HomeDashboard" component={HomeDashboard} options={{ title: "Dashboard" }} />

          {/* --- CORE USER SCREENS --- */}
          <Stack.Screen name="Planner" component={PlannerScreen} options={{ title: "Ad Planner" }} />
          <Stack.Screen name="AdGenerator" component={AdGeneratorScreen} options={{ title: "AI Ad Generator" }} />
          <Stack.Screen name="Schedule" component={ScheduleScreen} options={{ title: "My Schedule" }} />
          <Stack.Screen name="Booking" component={BookingScreen} options={{ title: "My Bookings" }} />

          {/* --- PAYMENT FLOW --- */}
          <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} options={{ title: "Select Payment Method" }} />
          <Stack.Screen name="PaymentDetails" component={PaymentDetailsScreen} options={{ title: "Payment Details" }} />
          <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ title: "Payment Successful" }} />

          {/* --- ADMIN & PROFILE --- */}
          <Stack.Screen name="AdminDashboard" component={AdminDashboard} options={{ title: "Admin Dashboard" }} />
          <Stack.Screen name="ProfileInfo" component={ProfileInfoScreen} options={{ title: "Profile Information" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
}
