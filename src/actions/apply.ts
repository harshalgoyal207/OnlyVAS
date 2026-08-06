"use server";

export async function submitApplication(name: string, email: string, visitorId?: string) {
  const applyUrl = process.env.GOOGLE_SCRIPT_URL;
  const trackUrl = process.env.VISITOR_TRACKING_SCRIPT_URL;

  if (!applyUrl) {
    console.error("Missing GOOGLE_SCRIPT_URL in .env");
    return { success: false, error: "Server configuration error. Please try again later." };
  }

  try {
    const response = await fetch(applyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email }),
    });

    if (!response.ok && response.type !== "opaqueredirect") {
      console.error("Google Script responded with status:", response.status);
    }

    if (trackUrl && visitorId) {
      fetch(trackUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ type: "application", name, email, visitorId }),
      }).catch(e => console.error("Failed to update tracking sheet:", e));
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to submit application:", error);
    return { success: false, error: "Network error. Please try again." };
  }
}
