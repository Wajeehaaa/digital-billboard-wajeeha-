// aiService.js (stub)
// Implement server-side AI generation & moderation endpoints.
// Example: call your FastAPI / Flask endpoint that runs Stable Diffusion.

export async function generateAdImage(prompt) {
  // Placeholder: return an online placeholder image or data URI
  // Replace with fetch(...) to your AI backend.
  return "https://picsum.photos/800/450";
}

export async function moderateContent(imageUriOrText) {
  // Return { safe: true } or { safe: false, reason: "" }
  return { safe: true };
}
