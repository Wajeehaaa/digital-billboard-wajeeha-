// src/screens/PaymentScreen.js
import React from "react";
import PaymentMethodScreen from "./PaymentMethodScreen";

export default function PaymentScreen(props) {
  // Reuse the same UI so Payment opens directly on method selection
  return <PaymentMethodScreen {...props} />;
}
