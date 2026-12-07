# Enrollment landing

Route: `/enrollment/`. English by default; Portuguese through `?lang=pt` or the menu. One canonical and one sitemap entry. A language choice uses a real page navigation, avoiding synthetic history pageviews; it retains campaign parameters and the session's cookie choice.

## Family request integration

All four family request CTAs open the **existing** `https://www.smartimateapp.com/family-request/?company=espaco-dos-anjos-child-care` flow in the same tab. Five incoming UTM values are retained as a group. Unknown query fields, personal fields, company overrides, and arbitrary redirects are not forwarded.

The landing does not duplicate SmartMate's form, collect family details, create appointments, or announce successful submissions. The initial five-field prototype was removed because the current SmartMate contract requires additional child/care information. The request is the first contact; it does not guarantee enrollment or schedule a tour.

The existing SmartMate form has its own English/Portuguese selector. It does not honor a `lang=pt` URL parameter in the inspected version. The landing itself preserves the chosen language.

## Measurement

Public configuration is in `assets/js/enrollment-config.js`:

- Existing GA4 stream: `G-LD62J5RD1Z`.
- Meta: `META_PIXEL_ID: "XXX"`; no Meta library or Pixel initialization until a real numeric ID is configured and optional tracking consent is granted.
- GA4 landing events: `page_view`, `landing_view`, `family_request_click`, `text_us_click`, `review_click`.
- Future valid Pixel: `PageView` and `ViewContent` through `trackSingle`, plus custom `family_request_click` through `trackSingleCustom`. Automatic Pixel configuration remains disabled.
- Default tracking is off. Consent withdrawal and Global Privacy Control are respected. Local/preview hosts do not send measurement events.
- Explicit pageview with `send_page_view: false`; duplicate consent or click callbacks are deduplicated within the document.
- `page_type=enrollment`, selected `language`, safe `campaign_name`, and `lead_source=meta_ads` only when the source and medium identify paid Meta traffic. GA campaign fields are explicitly supplied because the reported page URL excludes arbitrary query values.
- No family details are read by tracking code. No `FormStart`, `form_start`, `Lead`, `generate_lead`, `tour_request_submitted`, or `Schedule` is fired merely for opening the external form.

Actual start and submission measurement remains in SmartMate. Its inspected analytics source uses `family_request_start` and `family_request_submit`, with confirmed submissions checked against the existing RPC receipt; Meta `Lead` requires the company's real Pixel. No SmartMate analytics or GA property configuration was changed. The requested alternate conversion event names are not newly installed on the external form.

## Verification

Run:

```sh
node scripts/build-css.js
python3 scripts/validate_site.py
python3 scripts/check-enrollment.py
node --test scripts/test-enrollment.js
```

The full validator includes all old pages and checks the new landing's deliberately simpler header/footer layout separately. Only the sitemap and validator were changed among existing tracked files. The generated shared CSS remains identical.

Browser checks cover both landing languages, menu/keyboard navigation, responsive layout, real images, CTA handoff with all five UTMs, and required-field validation in the existing SmartMate form. No real family/contact was submitted, because a safe separate SmartMate test environment was not available. Conversion receipt, email delivery, and real GA DebugView/Meta delivery have not been tested in this release; local tracking sinks verify event/consent behavior without recording false conversions.

## Photos and deployment

Put approved real replacement photos in `assets/images/enrollment-replacements/` and follow its README. Existing shared photos are reused unchanged.

Deploy via the existing Cloudflare **Pages** project `espaco-dos-anjos-child-care`, GitHub repo `benhurfig/espaco-dos-anjos-child-care`, production branch `main`. Its build command is blank and output directory is `.`. There is also a separate legacy Worker with the same name and failed builds; it is not the custom-domain website and must not be used for this release.

## December 7 update

Six sections: hero, reasons to choose the daycare, real-photo gallery, three verified Google reviews, Luciene, and the final family-request CTA. Source notes are in `enrollment/REVIEWS.md`. Availability uses the non-numeric limited-openings copy; `OPENINGS_AVAILABLE` is `null` and is no longer read by the UI. The SMS link is `sms:+17742328156`. No Home/shared-page files are changed by this update. The click event is informational, not a final conversion; no GA key-event setting is changed. Core Web Vitals field data are not inferred from local layout checks.

## Final consent and measurement adjustments

The optional cookie notice sits in normal document flow immediately after the hero. It never overlays photos, links or CTAs. Preferences can be reopened from the sticky header's menu or the footer; “Decline” also withdraws previous consent. GPC prevents optional tracking, disables the Allow control and explains the browser signal when preferences are opened. Consent remains session-scoped as before. No shared-site cookie controls are changed.

All five GA4 event types and the three prepared Meta event types are deduplicated per document. Refused clicks are not replayed after later consent. SMS clicks mean only intent to open a composer, so neither `Contact` nor `Lead` nor `Schedule` is emitted. The SMS and review listeners do not read phone numbers, names, email addresses, child information or link URLs into event payloads. The actual Pixel stays `XXX` and never loads Meta. A preexisting `fbq` is left untouched and receives no landing events.

The five UTMs are forwarded unchanged to the fixed SmartMate company URL. GA4 linker configuration alone does not prove cross-domain attribution: the destination must also have compatible GA4/tag configuration, consent and linker support, and browser restrictions can affect continuity. Only arrival of the UTMs in the destination URL has been verified, not storage in a submitted request or stitching in GA4. SmartMate remains responsible for a confirmed-submission Lead; any future browser Pixel plus Conversions API setup must share the same event name and stable event_id from that successful request, rather than generating a Lead on departure from this page. No such backend integration was added here.

Hero review badge: public profile displayed 5.0 from 5 reviews when rechecked on December 7, 2026. The badge was subsequently simplified at Ben's request to the colored word Google and five stars, with no rating, count or date displayed. It links to the public profile and makes no approval claim. A small “EEC Licensed” tag at the top of the photo reuses the existing Home claim, with a generic shield icon rather than an official seal. EEC is the Massachusetts Department of Early Education and Care: https://www.mass.gov/info-details/learn-about-family-child-care .
