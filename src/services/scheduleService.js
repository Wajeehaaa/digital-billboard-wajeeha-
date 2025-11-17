// scheduleService.js (stub)
// Replace with real scheduling API calls (server-side)
export async function bookSlot(adId, slot) {
  // returns booking confirmation
  return { success: true, bookingId: "bk_mock_123" };
}

export async function getSlots() {
  return [{ id: "s1", label: "2025-10-01 09:00" }];
}
