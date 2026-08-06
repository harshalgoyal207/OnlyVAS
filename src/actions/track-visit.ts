"use server";

export async function trackVisitAction(data: {
  visitorId: string;
  userAgent: string;
  screenResolution: string;
  language: string;
  ip: string;
  location: string;
  url: string;
  referrer: string;
}) {
  console.log("trackVisitAction called on server:", data.visitorId);
  const url = process.env.VISITOR_TRACKING_SCRIPT_URL;

  if (!url) {
    console.error("Missing VISITOR_TRACKING_SCRIPT_URL in .env");
    return { success: false };
  }

  try {
    const payload = {
      type: "visit",
      ...data,
      timestamp: new Date().toISOString(),
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok && response.type !== "opaqueredirect") {
      console.error("Google Script responded with status:", response.status);
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to track visit:", error);
    return { success: false };
  }
}
