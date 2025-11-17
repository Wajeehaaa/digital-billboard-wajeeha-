// firebase.js (stub)
// Replace with actual Firebase config and functions.
// For Snack/demo: these functions are mocked.

export async function signIn(email, password) {
  // Replace: use firebase.auth().signInWithEmailAndPassword(...)
  if (!email || !password) throw new Error("Invalid credentials");
  // Mock: success
  return { uid: "user_mock_id", email };
}

export async function signUp({ name, email, password }) {
  if (!email || !password) throw new Error("Invalid data");
  return { uid: "new_user_mock", email, name };
}

export async function signOut() {
  return true;
}
