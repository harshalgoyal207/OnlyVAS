"use server";

export async function submitApplication(name: string, email: string, visitorId?: string) {
  const url = process.env.VISITOR_TRACKING_SCRIPT_URL;

  if (!url) {
    console.error("Missing VISITOR_TRACKING_SCRIPT_URL in .env");
    return { success: false, error: "Server configuration error. Please try again later." };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ type: "application", name, email, visitorId }),
    });

    if (!response.ok && response.type !== "opaqueredirect") {
      // Note: Google Apps Script may return a 302 redirect, which fetch handles,
      // but occasionally it responds opaquely depending on configuration.
      console.error("Google Script responded with status:", response.status);
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to submit application:", error);
    return { success: false, error: "Network error. Please try again." };
  }
}
