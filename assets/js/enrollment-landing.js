(() => {
  "use strict";
  const portuguese = {
    skip: "Ir para o conteúdo principal",
    brandLabel: "Espaço dos Anjos Child Care — Início", schedule: "Agende uma visita", openMenu: "Abrir menu", closeMenu: "Fechar menu", navLabel: "Menu principal", languageLabel: "Idioma", about: "Sobre", ourSpace: "Nosso espaço",
    enrolling: "MATRÍCULAS ABERTAS", heroTitle: "Um lugar acolhedor para os pequenos aprenderem e crescerem", heroDescription: "Conheça um ambiente de cuidado infantil carinhoso e acolhedor em Clinton, Massachusetts.", explore: "Conheça nosso espaço", heroNote: "Conheça o ambiente. Conte um pouco sobre sua família.",
    heroAlt: "Sala iluminada com alfabeto na parede, brinquedos e mesas infantis no Espaço dos Anjos", photoCaption: "Um olhar para nossa daycare em Clinton", littleMoments: "PEQUENOS MOMENTOS, TODOS OS DIAS", special: "O que torna nossa daycare especial?", specialIntro: "Um lugar familiar para brincar, descobrir e receber carinho.",
    careTitle: "Cuidado com carinho", careText: "A atenção e as rotinas familiares ajudam os pequenos a se sentirem em casa.", playTitle: "Aprender brincando", playText: "Histórias, arte e atividades práticas abrem espaço para a curiosidade e as descobertas do dia a dia.", welcomeTitle: "Um ambiente acolhedor", welcomeText: "Espaços organizados com cuidado para brincar, aprender e viver momentos tranquilos ao longo do dia.",
    realSpaces: "ESPAÇO PARA SER CRIANÇA", spaceIntro: "Conheça os ambientes onde as crianças brincam, aprendem e passam o dia.", classroomAlt: "Brinquedos e mesas infantis na sala de atividades", classroomCaption: "Espaço para pequenas descobertas", learningAlt: "Prateleiras baixas com brinquedos e tapete no cantinho de atividades", learningCaption: "Brincadeiras ao alcance", outdoorAlt: "Área externa com brinquedos de rodinhas e uma pequena mesa de piquenique", outdoorCaption: "Um pouco de ar livre",
    nextStep: "VAMOS NOS CONHECER", comeSee: "Venha conhecer nosso espaço", tourIntro: "Adoraríamos conhecer sua família. Conte um pouco sobre o que vocês procuram e entraremos em contato para conversar sobre uma visita.", stepOne: "Compartilhe algumas informações", stepTwo: "Converse com a Luciene", stepThree: "Combinem uma visita", tourNote: "Enviar uma solicitação não confirma uma visita nem uma matrícula. A Luciene entrará em contato com sua família.", preferCall: "Prefere conversar?",
    requestTitle: "Vamos conhecer sua família", requestIntro: "Comece pelo nosso formulário para famílias. Conte o que sua criança precisa e quando gostaria de iniciar o atendimento.", requestNext: "A Luciene vai analisar sua solicitação, responder às suas dúvidas e conversar com você sobre uma visita.", formLanguages: "Inglês e português estão disponíveis no menu de idiomas do formulário.", privacy: "Política de Privacidade",
    cookieSettings: "Preferências de cookies", cookieLabel: "Preferências de cookies", cookieTitle: "Suas escolhas de privacidade", cookieText: "Com sua permissão, usamos cookies opcionais de análise e publicidade para entender as visitas e melhorar nossas campanhas. Você pode recusar e continuar solicitando uma visita.", allowCookies: "Permitir cookies opcionais", declineCookies: "Recusar cookies opcionais",
  };
  const english = { closeMenu: "Close menu" };
  const bindings = [["data-copy", "textContent"], ["data-alt", "alt"], ["data-label", "aria-label"], ["data-placeholder", "placeholder"]];
  bindings.forEach(([attribute, target]) => document.querySelectorAll(`[${attribute}]`).forEach(el => { english[el.getAttribute(attribute)] = target === "textContent" ? el.textContent : el.getAttribute(target); }));
  const storage = {
    get(key) { try { return sessionStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { sessionStorage.setItem(key, value); } catch (_) {} }
  };
  const incoming = new URLSearchParams(location.search);
  let language = incoming.get("lang") === "pt" ? "pt" : incoming.get("lang") === "en" ? "en" : storage.get("eda:enrollment:language") === "pt" ? "pt" : "en";
  const menu = document.getElementById("enrollment-menu");
  const toggle = document.querySelector(".menu-toggle");
  const copy = key => (language === "pt" ? portuguese[key] : english[key]) || english[key] || "";
  function closeMenu(focus = false) { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", copy("openMenu")); if (focus) toggle.focus(); }
  function setLanguage(next) {
    language = next === "pt" ? "pt" : "en";
    document.documentElement.lang = language;
    bindings.forEach(([attribute, target]) => document.querySelectorAll(`[${attribute}]`).forEach(el => {
      const value = copy(el.getAttribute(attribute));
      if (target === "textContent") el.textContent = value; else el.setAttribute(target, value);
    }));
    document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === language)));
    document.title = language === "pt" ? "Matrículas abertas | Espaço dos Anjos Child Care | Clinton, MA" : "Now Enrolling | Espaço dos Anjos Child Care | Clinton, MA";
    const description = language === "pt" ? "Conheça um ambiente acolhedor de cuidado infantil em Clinton, MA. Explore nosso espaço e solicite uma visita ao Espaço dos Anjos Child Care." : "Discover a welcoming child care environment in Clinton, MA. Explore our space and request a visit at Espaço dos Anjos Child Care.";
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:locale"]').content = language === "pt" ? "pt_BR" : "en_US";
    document.querySelector('meta[property="og:image:alt"]').content = copy("heroAlt");
    storage.set("eda:enrollment:language", language);
    closeMenu();
  }
  toggle.addEventListener("click", () => { const open = menu.hidden; menu.hidden = !open; toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", copy(open ? "closeMenu" : "openMenu")); });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => closeMenu()));
  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.lang === language) { closeMenu(true); return; }
    // Use a real document navigation, avoiding synthetic SPA pageviews from
    // GA enhanced history measurement. The canonical remains the same.
    const url = new URL(location.href);
    url.searchParams.set("lang", button.dataset.lang === "pt" ? "pt" : "en");
    location.assign(url.href);
  }));
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !menu.hidden) closeMenu(true); });
  document.addEventListener("click", event => { if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) closeMenu(); });
  setLanguage(language);
  document.getElementById("year").textContent = new Date().getFullYear();

  const attribution = window.EnrollmentTracking.attributionFrom(location.search);
  // In-memory only: retain all five campaign parameters without storing PII.
  const tracker = window.EnrollmentTracking.createTracker({ config: window.ENROLLMENT_CONFIG, win: window, doc: document, attribution, language: () => language });
  const consentKey = "eda:enrollment:optional-cookies:v1";
  const cookiePanel = document.getElementById("cookie-panel");
  const decision = storage.get(consentKey);
  const gpc = navigator.globalPrivacyControl === true;
  cookiePanel.hidden = gpc || decision === "granted" || decision === "denied";
  tracker.consent(!gpc && decision === "granted");
  document.querySelectorAll("[data-consent]").forEach(button => button.addEventListener("click", () => {
    const granted = button.dataset.consent === "granted" && !gpc;
    storage.set(consentKey, granted ? "granted" : "denied");
    tracker.consent(granted);
    cookiePanel.hidden = true;
    document.getElementById("cookie-settings").focus({ preventScroll: true });
  }));
  document.getElementById("cookie-settings").addEventListener("click", () => { cookiePanel.hidden = false; cookiePanel.querySelector("button").focus({ preventScroll: true }); });

  const destination = window.EnrollmentTracking.requestDestination(location.search);
  document.querySelectorAll("[data-request-link]").forEach(link => {
    link.href = destination;
    link.addEventListener("click", () => tracker.openRequest());
  });
})();
