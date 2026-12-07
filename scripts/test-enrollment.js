"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { attributionFrom, requestDestination, createTracker } = require("../assets/js/enrollment-tracking.js");
function setup(options = {}) {
  const scripts = [];
  const win = { location: { hostname: options.hostname || "www.espacodosanjoschildcare.com" }, navigator: { globalPrivacyControl: !!options.gpc } };
  const doc = { getElementById: id => scripts.find(s => s.id === id), createElement: () => ({}), head: { appendChild: s => scripts.push(s) } };
  const tracker = createTracker({ config: { GA4_MEASUREMENT_ID: "G-LD62J5RD1Z", META_PIXEL_ID: options.pixel || "XXX" }, win, doc, attribution: options.attribution || {}, language: () => options.language || "en" });
  return { tracker, win, scripts, events: () => (win.dataLayer || []).map(args => [...args]).filter(args => args[0] === "event"), meta: () => (win.fbq?.queue || []).map(args => [...args]) };
}
const campaign = { utm_source: "facebook", utm_medium: "paid_social", utm_campaign: "Winter visits", utm_content: "room", utm_term: "clinton" };

test("preserves all five UTMs and drops arbitrary personal fields", () => {
  const search = new URLSearchParams({...campaign, phone: "9785550101", name: "Test", company: "another-company", redirect: "https://example.com"}).toString();
  assert.deepEqual(attributionFrom(search), campaign);
  const url = new URL(requestDestination(search));
  assert.equal(url.origin, "https://www.smartimateapp.com");
  assert.equal(url.pathname, "/family-request/");
  assert.deepEqual(Object.fromEntries(url.searchParams), {company:"espaco-dos-anjos-child-care", ...campaign});
});
test("preserves complete campaign values for backend handoff", () => {
  const value = 'Long campaign ' + 'x'.repeat(300);
  assert.equal(new URL(requestDestination('?utm_campaign='+encodeURIComponent(value))).searchParams.get('utm_campaign'),value);
});
test("no tracker or events before consent, or after denial", () => {
  const s = setup(); s.tracker.openRequest(); s.tracker.textUs(); s.tracker.openReviews(); s.tracker.consent(false);
  assert.equal(s.scripts.length, 0); assert.equal(s.events().length, 0); assert.equal(s.meta().length, 0);
});
test("local QA never loads live measurement scripts even after consent", () => {
  const s = setup({ hostname: "127.0.0.1", pixel: "123456789012345" }); s.tracker.consent(true); s.tracker.openRequest(); s.tracker.textUs(); s.tracker.openReviews();
  assert.equal(s.scripts.length, 0); assert.equal(s.events().length, 0);
});
test("global privacy control prevents both analytics and advertising", () => {
  const s = setup({ gpc: true, pixel: "123456789012345" }); s.tracker.consent(true); s.tracker.openRequest(); s.tracker.textUs(); s.tracker.openReviews();
  assert.equal(s.scripts.length, 0); assert.equal(s.events().length, 0);
});
test("XXX never initializes a pixel or loads Meta's library", () => {
  const s = setup(); s.tracker.consent(true); s.tracker.openRequest();
  assert.equal(s.scripts.length, 1); assert.equal(s.scripts[0].id, "enrollment-ga4"); assert.equal(s.win.fbq, undefined);
});
test("page view, landing view, and request opening each fire once", () => {
  const s = setup(); s.tracker.consent(true); s.tracker.consent(true); s.tracker.openRequest(); s.tracker.openRequest();
  assert.deepEqual(s.events().map(e => e[1]), ["page_view", "landing_view", "family_request_click"]);
  const config = s.win.dataLayer.find(a => a[0] === "config"); assert.equal(config[2].send_page_view, false);
  assert.equal(s.scripts.filter(a => a.id === "enrollment-ga4").length, 1);
});
test("opening the existing form never counts as a form start, lead, or appointment", () => {
  const s = setup({pixel:'123456789012345'}); s.tracker.consent(true); s.tracker.openRequest();
  for (const event of ['form_start','generate_lead','tour_request_submitted','FormStart','Lead','Schedule']) {
    assert.equal(JSON.stringify([s.events(),s.meta()]).includes('"'+event+'"'),false);
  }
});
test("paid campaign configuration is preserved without reading family data", () => {
  const s = setup({ attribution: {...campaign, phone:'9785550101'}, language:'pt' }); s.tracker.consent(true); s.tracker.openRequest();
  const event=s.events()[0][2], config=s.win.dataLayer.find(a=>a[0]==='config')[2];
  assert.equal(event.lead_source,'meta_ads'); assert.equal(event.language,'pt'); assert.equal(event.page_type,'enrollment');
  assert.equal(config.campaign_name,'Winter visits'); assert.equal(config.campaign_source,'facebook'); assert.equal(config.campaign_medium,'paid_social'); assert.equal(config.campaign_content,'room'); assert.equal(config.campaign_term,'clinton');
  assert.equal(JSON.stringify(s.win.dataLayer).includes('9785550101'),false);
});
test("organic social is never attributed as Meta ads", () => {
  const s = setup({ attribution: { utm_source: "facebook", utm_medium: "social" } }); s.tracker.consent(true);
  assert.equal(s.events()[0][2].lead_source, undefined);
});
test("unsafe campaign text is not forwarded to analytics", () => {
  for (const campaign of ["parent@example.com", "978-555-0101", "https://example.com/?phone=9785550101"]) {
    const s = setup({ attribution: { utm_campaign: campaign } }); s.tracker.consent(true); assert.equal(s.events()[0][2].campaign_name, undefined);
    assert.equal(s.win.dataLayer.find(a=>a[0]==='config')[2].campaign_name,undefined);
  }
});
test("consent withdrawal stops events; regrant does not repeat page events", () => {
  const s = setup(); s.tracker.consent(true); s.tracker.consent(false); s.tracker.openRequest(); s.tracker.consent(true);
  assert.deepEqual(s.events().map(e => e[1]), ["page_view", "landing_view"]);
});
test("future valid Pixel is isolated and has no automatic configuration", () => {
  const s = setup({ pixel: "123456789012345" }); s.tracker.consent(true); s.tracker.openRequest(); s.tracker.consent(true);
  assert.deepEqual(s.meta().filter(a => a[0].startsWith("track")).map(a => a[2]), ["PageView", "ViewContent", "family_request_click"]);
  assert.ok(s.meta().some(a => a[0] === "set" && a[1] === "autoConfig" && a[2] === false));
});
test("all visible landing copy and labels have a Portuguese translation",()=>{
  const js=fs.readFileSync(require.resolve('../assets/js/enrollment-landing.js'),'utf8');
  const html=fs.readFileSync(require('node:path').join(__dirname,'../enrollment/index.html'),'utf8');
  const pt=vm.runInNewContext('('+js.match(/const portuguese = (\{[\s\S]*?\n  \});/)[1]+')');
  const keys=[...html.matchAll(/data-(?:copy|alt|label|placeholder)="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(keys.filter(k=>!pt[k]),[]);
  assert.equal(/history\.(pushState|replaceState)/.test(js),false);
});


test("new click events are deduplicated across all CTAs and preference changes", () => {
  const s = setup({ pixel: "123456789012345" });
  s.tracker.consent(true);
  for (let i=0; i<2; i++) { s.tracker.openRequest(); s.tracker.textUs(); s.tracker.openReviews(); }
  s.tracker.consent(false); s.tracker.consent(true);
  s.tracker.openRequest(); s.tracker.textUs(); s.tracker.openReviews();
  assert.deepEqual(s.events().map(e=>e[1]), ['page_view','landing_view','family_request_click','text_us_click','review_click']);
  const custom=s.meta().filter(e=>e[0]==='trackSingleCustom');
  assert.equal(custom.length,1);
  assert.deepEqual(custom[0].slice(0,3),['trackSingleCustom','123456789012345','family_request_click']);
  assert.equal(s.meta().filter(e=>e[0]==='trackSingle'&&e[2]==='family_request_click').length,0);
  for (const name of ['Contact','Lead','Schedule']) assert.equal(s.meta().some(e=>e[2]===name),false);
});
test("denied SMS and review clicks are not replayed after consent", () => {
  const s=setup({pixel:'123456789012345'});
  s.tracker.textUs(); s.tracker.openReviews(); s.tracker.openRequest(); s.tracker.consent(true);
  assert.deepEqual(s.events().map(e=>e[1]),['page_view','landing_view']);
  s.tracker.consent(false); s.tracker.textUs(); s.tracker.openReviews(); s.tracker.openRequest();
  assert.deepEqual(s.events().map(e=>e[1]),['page_view','landing_view']);
  s.tracker.consent(true);
  assert.deepEqual(s.events().map(e=>e[1]),['page_view','landing_view']);
});
test("a changed GPC signal blocks new clicks even after consent", () => {
  const s=setup({pixel:'123456789012345'}); s.tracker.consent(true);
  s.win.navigator.globalPrivacyControl=true;
  s.tracker.textUs(); s.tracker.openReviews(); s.tracker.openRequest(); s.tracker.consent(true);
  assert.deepEqual(s.events().map(e=>e[1]),['page_view','landing_view']);
  assert.ok(s.meta().some(e=>e[0]==='consent'&&e[1]==='revoke'));
});
test("existing third-party Pixels are not initialized or sent landing events", () => {
  const s=setup({pixel:'123456789012345'}); const foreignCalls=[];
  const foreign=(...args)=>foreignCalls.push(args); s.win.fbq=foreign;
  s.tracker.consent(true); s.tracker.openRequest(); s.tracker.textUs(); s.tracker.openReviews();
  assert.equal(s.win.fbq,foreign); assert.deepEqual(foreignCalls,[]);
  assert.equal(s.scripts.some(e=>e.id==='enrollment-meta'),false);
});
test("new marketing click payloads never include contact or child fields", () => {
  const s=setup({pixel:'123456789012345',attribution:{...campaign,email:'parent@example.com',phone:'9785550101',child_name:'PrivateChild'},language:'pt'});
  s.tracker.consent(true); s.tracker.textUs(); s.tracker.openReviews(); s.tracker.openRequest();
  for (const event of s.events()) assert.deepEqual(Object.keys(event[2]).sort(),['send_to','page_location','page_referrer','page_type','language','lead_source','campaign_name'].sort());
  const output=JSON.stringify([s.events(),s.meta()]);
  for (const personal of ['parent@example.com','9785550101','PrivateChild']) assert.equal(output.includes(personal),false);
});
