/*
 * Keep the real campaign through site navigation and this daycare's Family Request.
 * No storage, analytics calls, personal data fields or arbitrary redirect targets.
 */
(() => {
    "use strict";

    const REQUEST_ORIGIN = "https://www.smartimateapp.com";
    const COMPANY = "espaco-dos-anjos-child-care";
    const CAMPAIGN_KEYS = [
        "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"
    ];
    const LOCAL_REQUEST_PATH = /^\/(?:pt\/|es\/)?family-request\/(?:index\.html)?$/;

    function campaignParameters(searchParams) {
        const campaign = new URLSearchParams();

        CAMPAIGN_KEYS.forEach(key => {
            const value = searchParams.get(key);
            if (value !== null && value.trim() !== "") {
                campaign.set(key, value);
            }
        });

        return campaign;
    }

    const incomingCampaign = campaignParameters(new URLSearchParams(window.location.search));

    function preserveCampaignForNavigation(href) {
        if (!href || href.trim().startsWith("#") || !incomingCampaign.toString()) return href;

        try {
            const target = new URL(href, window.location.href);
            const isOtherCompany = target.searchParams.has("company") &&
                target.searchParams.get("company") !== COMPANY;
            const isFile = /\.[^/]+$/.test(target.pathname) && !/\.html?$/i.test(target.pathname);

            if (target.origin !== window.location.origin ||
                !/^https?:$/.test(target.protocol) ||
                target.pathname.startsWith("/assets/") || isFile || isOtherCompany) {
                return href;
            }

            // Retain this link's own query and fragment, never arbitrary query
            // fields from the current page. Replace campaign fields as a group.
            CAMPAIGN_KEYS.forEach(key => target.searchParams.delete(key));
            incomingCampaign.forEach((value, key) => target.searchParams.set(key, value));
            return `${target.pathname}${target.search}${target.hash}`;
        } catch (_) {
            return href;
        }
    }

    // The language selector navigates with buttons, so it can use the same
    // allowlist without duplicating attribution logic or storing a campaign.
    window.preserveCampaignForNavigation = preserveCampaignForNavigation;

    function requestDestination(linkParams = new URLSearchParams()) {
        const destination = new URL("/family-request/", REQUEST_ORIGIN);
        destination.searchParams.set("company", COMPANY);

        // Prefer the incoming campaign as a whole; do not combine it with a
        // different campaign hardcoded on an outgoing link.
        const campaign = incomingCampaign.toString()
            ? incomingCampaign
            : campaignParameters(linkParams);

        campaign.forEach((value, key) => destination.searchParams.set(key, value));
        return destination.href;
    }

    function requestTarget(link) {
        const href = link.getAttribute("href");
        if (!href || href.trim().startsWith("#")) return null;

        try {
            const target = new URL(href, window.location.href);
            if (target.searchParams.has("company") && target.searchParams.get("company") !== COMPANY) {
                return null;
            }
            const path = target.pathname.endsWith("/")
                ? target.pathname
                : `${target.pathname}/`;
            const isLocalRequest = target.origin === window.location.origin &&
                (LOCAL_REQUEST_PATH.test(target.pathname) || LOCAL_REQUEST_PATH.test(path));
            const isThisCompanyRequest = target.origin === REQUEST_ORIGIN &&
                path === "/family-request/" &&
                target.searchParams.get("company") === COMPANY;

            return isLocalRequest || isThisCompanyRequest ? target : null;
        } catch (_) {
            return null;
        }
    }

    function updateCampaignLink(link) {
        if (link.hasAttribute("download")) return;

        const target = requestTarget(link);
        if (target) {
            link.href = requestDestination(target.searchParams);
        } else {
            const href = link.getAttribute("href");
            const destination = preserveCampaignForNavigation(href);
            if (destination !== href) link.href = destination;
        }
    }

    function initialize() {
        document.querySelectorAll("a[href]").forEach(updateCampaignLink);

        // Also cover links inserted or updated after the initial page load.
        function updateClickedLink(event) {
            const link = event.target?.closest?.("a[href]");
            if (link) updateCampaignLink(link);
        }

        document.addEventListener("click", updateClickedLink, true);
        document.addEventListener("auxclick", updateClickedLink, true);

        if (document.body.hasAttribute("data-family-request-redirect")) {
            const destination = requestDestination();
            const fallback = document.querySelector("[data-family-request-fallback]");
            if (fallback) fallback.href = destination;
            window.location.replace(destination);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
})();
