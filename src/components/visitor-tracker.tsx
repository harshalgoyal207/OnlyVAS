"use client";

import { useEffect } from "react";
import { trackVisitAction } from "@/actions/track-visit";

export default function VisitorTracker() {
  useEffect(() => {
    const trackVisitor = async () => {
      try {
        // 1. Check if we already have a visitor ID
        let visitorId = localStorage.getItem("onlyvas_visitor_id");
        const hasTrackedThisSession = sessionStorage.getItem("onlyvas_session_tracked");

        // Temporarily commented out for testing so it logs every time!
        // if (hasTrackedThisSession) {
        //   return;
        // }
        console.log("VisitorTracker: Starting tracking...");

        // If no visitor ID exists, create one
        if (!visitorId) {
          visitorId = crypto.randomUUID();
          localStorage.setItem("onlyvas_visitor_id", visitorId);
        }

        // 2. Gather device data
        const userAgent = navigator.userAgent;
        const screenResolution = `${window.screen.width}x${window.screen.height}`;
        const language = navigator.language;

        // 3. Try to get IP and location (using a free API)
        let ip = "Unknown";
        let location = "Unknown";
        
        try {
          // Use ipapi.co to get ip and location
          const geoRes = await fetch(`https://ipapi.co/json/`);
          if (geoRes.ok) {
            const geoData = await geoRes.json();
            ip = geoData.ip || "Unknown";
            location = `${geoData.city}, ${geoData.country_name}`;
          }
        } catch (e) {
          console.warn("Failed to fetch IP", e);
        }

        // 4. Send to our server action
        await trackVisitAction({
          visitorId,
          userAgent,
          screenResolution,
          language,
          ip,
          location,
          url: window.location.href,
          referrer: document.referrer,
        });

        // Mark as tracked for this session so we don't spam the API on every page reload
        sessionStorage.setItem("onlyvas_session_tracked", "true");
      } catch (error) {
        console.error("Error tracking visitor:", error);
      }
    };

    // Run after a short delay so it doesn't block main render
    const timer = setTimeout(trackVisitor, 1000);
    return () => clearTimeout(timer);
  }, []);

  return null; // This component renders nothing
}
