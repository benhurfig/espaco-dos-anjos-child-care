/* This module never reads form values. It is not loaded by existing pages. */
(function (root) {
  "use strict";
  const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const CANONICAL = "https://www.espacodosanjoschildcare.com/enrollment/";

  function attributionFrom(search) {
    const params = new URLSearchParams(search);
    return Object.fromEntries(CAMPAIGN_KEYS.filter(key => params.get(key)?.trim()).map(key => [key, params.get(key)]));
  }

  function requestDestination(search) {
    const destination = new URL("https://www.smartimateapp.com/family-request/");
    destination.searchParams.set("company", "espaco-dos-anjos-child-care");
    Object.entries(attributionFrom(search)).forEach(([key, value]) => destination.searchParams.set(key, value));
    return destination.href;
  }

  function safeCampaign(value) {
    const text = String(value || "").slice(0, 100);
    // Campaign labels are the only free-form analytics field. Do not forward
    // email addresses, telephone-like strings, URLs or arbitrary query data.
    return /^[\p{L}\p{N} _.-]+$/u.test(text) && !/\d[\d ()+.-]{7,}\d/.test(text) ? text : "";
  }

  function createTracker({ config, win, doc, attribution, language }) {
    let consent = false;
    let gaReady = false;
    let metaReady = false;
    const gaEvents = new Set();
    const metaEvents = new Set();
    const gaId = /^G-[A-Z0-9]{6,20}$/.test(config.GA4_MEASUREMENT_ID || "") ? config.GA4_MEASUREMENT_ID : "";
    const pixelId = /^\d{5,30}$/.test(config.META_PIXEL_ID || "") ? config.META_PIXEL_ID : "";
    const campaignConfig = Object.fromEntries(Object.entries({
      campaign_source: attribution.utm_source, campaign_medium: attribution.utm_medium,
      campaign_name: attribution.utm_campaign, campaign_content: attribution.utm_content,
      campaign_term: attribution.utm_term
    }).map(([key, value]) => [key, safeCampaign(value)]).filter(([, value]) => value));
    const allowedHost = win.location.hostname === "www.espacodosanjoschildcare.com";
    const enabled = () => consent && !win.navigator.globalPrivacyControl && allowedHost;
    const params = () => {
      const value = { page_type: "enrollment", language: language() === "pt" ? "pt" : "en" };
      const source = String(attribution.utm_source || "").toLowerCase();
      const medium = String(attribution.utm_medium || "").toLowerCase();
      if (/^(facebook|instagram|meta|fb|ig)$/.test(source) && /^(paid_social|paid-social|paidsocial|cpc|ppc|paid|ads)$/.test(medium)) value.lead_source = "meta_ads";
      const campaign = safeCampaign(attribution.utm_campaign);
      if (campaign) value.campaign_name = campaign;
      return value;
    };
    const appendScript = (id, src) => {
      if (doc.getElementById(id)) return;
      const script = doc.createElement("script");
      script.id = id; script.async = true; script.src = src;
      doc.head.appendChild(script);
    };
    const initialize = () => {
      if (!enabled()) return;
      if (gaId && !gaReady) {
        win.dataLayer = win.dataLayer || [];
        win.gtag = win.gtag || function () { win.dataLayer.push(arguments); };
        win.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        win.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        win.gtag("js", new Date());
        win.gtag("config", gaId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: CANONICAL, page_referrer: "", page_title: "Enrollment | Espaço dos Anjos Child Care", linker: { domains: ["smartimateapp.com", "www.smartimateapp.com"] }, ...campaignConfig });
        appendScript("enrollment-ga4", `https://www.googletagmanager.com/gtag/js?id=${gaId}`);
        gaReady = true;
      }
      if (pixelId && !metaReady) {
        // A preexisting Pixel implementation must be reconciled before use.
        // Do not silently send this page's events to another site's Pixel.
        if (win.fbq) return;
        const fbq = function () { if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments); else fbq.queue.push(arguments); };
        fbq.queue = []; fbq.loaded = true; fbq.version = "2.0";
        win.fbq = fbq; win._fbq = fbq;
        fbq("consent", "grant");
        fbq("set", "autoConfig", false, pixelId);
        fbq("init", pixelId);
        appendScript("enrollment-meta", "https://connect.facebook.net/en_US/fbevents.js");
        metaReady = true;
      }
    };
    function ga(name, key = name) {
      if (!enabled() || !gaReady || gaEvents.has(key)) return;
      gaEvents.add(key);
      win.gtag("event", name, { send_to: gaId, page_location: CANONICAL, page_referrer: "", ...params() });
    }
    function meta(name, key = name, custom = false) {
      if (!enabled() || !metaReady || metaEvents.has(key)) return;
      metaEvents.add(key);
      win.fbq(custom ? "trackSingleCustom" : "trackSingle", pixelId, name, params());
    }
    return {
      consent(granted) {
        consent = granted === true;
        if (!enabled()) {
          if (gaReady) win.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
          if (metaReady) win.fbq("consent", "revoke");
          return;
        }
        initialize();
        if (gaReady) win.gtag("consent", "update", { analytics_storage: "granted" });
        if (metaReady) win.fbq("consent", "grant");
        ga("page_view"); ga("landing_view"); meta("PageView"); meta("ViewContent");
        // Historical form actions are not replayed when consent is granted later.
      },
      openRequest() {
        // Leaving the landing is neither a form interaction nor a conversion.
        // The existing SmartMate form owns its real start/submit events.
        ga("family_request_click");
        meta("family_request_click", "family_request_click", true);
      },
      textUs() {
        // An SMS link click is measurable; sending or delivery is not.
        // Do not claim Contact, Lead or Schedule from opening a message composer.
        ga("text_us_click");
      },
      openReviews() {
        ga("review_click");
      }
    };
  }
  const api = Object.freeze({ attributionFrom, requestDestination, createTracker });
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.EnrollmentTracking = api;
})(typeof window === "object" ? window : globalThis);
