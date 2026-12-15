(() => {
  "use strict";
  const portuguese = {
    skip: "Ir para o conteúdo principal",
    brandLabel: "Espaço dos Anjos Child Care — Início", checkAvailability: "Consultar disponibilidade", startRequest: "Enviar solicitação da família", openMenu: "Abrir menu", closeMenu: "Fechar menu", navLabel: "Menu principal", languageLabel: "Idioma", about: "Sobre", ourSpace: "Nosso espaço",
    licensedLocation: "CRECHE FAMILIAR LICENCIADA", enrolling: "MATRÍCULAS ABERTAS", limitedOpenings: "Tem uma dúvida? Envie a data em que precisa começar por SMS para (774) 232-8156.", heroTitle: "Procura uma creche em Clinton, MA?", heroDescription: "Turma pequena com a Luciene, de segunda a sexta. Refeições incluídas. Aceitamos vouchers.", explore: "Conheça nosso espaço",
    heroAlt: "Sala iluminada com alfabeto na parede, brinquedos e mesas infantis no Espaço dos Anjos", eecLicensed: "Licenciada pela EEC",
    whyFamilies: "POR QUE AS FAMÍLIAS NOS ESCOLHEM", special: "Um lugar pequeno, com muito amor.", specialIntro: "Toda criança merece se sentir segura, apoiada e incentivada a descobrir algo novo.", careTitle: "Atenção em pequenos grupos", careText: "Atenção individual e rotinas familiares em um ambiente com jeito de casa.", playTitle: "Aprender brincando", playText: "Atividades criativas, histórias, exploração e aprendizado prático ao longo do dia.", welcomeTitle: "Um espaço carinhoso e acolhedor", welcomeText: "Um ambiente confortável, pensado para brincar, aprender e fazer descobertas todos os dias.",
    ourDaycare: "NOSSO ESPAÇO", spaceTitle: "Veja onde os pequenos momentos acontecem.", spaceIntro: "Conheça os espaços onde as crianças aprendem, exploram, brincam e passam o dia.", classroomAlt: "Brinquedos e mesas infantis na sala de atividades", classroomCaption: "Sala de atividades", learningAlt: "Prateleiras baixas com brinquedos e tapete no cantinho de atividades", learningCaption: "Ambiente de aprendizagem", outdoorAlt: "Área externa com brinquedos de rodinhas e uma pequena mesa de piquenique", outdoorCaption: "Descobertas ao ar livre",
    parentReviews: "AVALIAÇÕES DAS FAMÍLIAS", reviewsTitle: "Palavras de carinho das nossas famílias.", fiveStars: "5 de 5 estrelas", googleReview: "Avaliação no Google", originalExcerpt: "Trecho traduzido do inglês", geisaExcerpt: "Trecho original em português", joanitaQuote: "“Meu filho frequentou esta creche por um ano, e foi uma experiência maravilhosa.”", vanessaQuote: "“Selena adora ir para a Luciene! Sempre nos sentimos seguros sabendo que Selena está lá e felizes por tê-la encontrado!”", geisaQuote: "“A Luciene é uma educadora excepcional, muito carinhosa, atenciosa e dedicada às crianças.”", readReviews: "Leia as avaliações no Google", newTab: " (abre em uma nova aba)",
    familiarFace: "UM ROSTO FAMILIAR, TODOS OS DIAS", providerTitle: "Conheça a Luciene, responsável pelo cuidado infantil.", providerText: "No Espaço dos Anjos Child Care, a Luciene cria um ambiente acolhedor onde as crianças recebem cuidado atencioso, participam de atividades significativas no dia a dia e têm a oportunidade de aprender e crescer no próprio ritmo.", lucieneAlt: "Luciene sentada na sala de atividades com fantoches", licensedCare: "Cuidado infantil familiar licenciado",
    nextStep: "VAMOS COMEÇAR UMA CONVERSA", requestTitle: "Procurando cuidado infantil em Clinton?", requestIntro: "Conte um pouco sobre sua criança e as necessidades de cuidado da sua família. A Luciene vai analisar sua solicitação e entrar em contato para conversar sobre disponibilidade e os próximos passos.", stepOne: "Conte sobre sua família", stepTwo: "A Luciene analisa sua solicitação", stepThree: "Conversem sobre disponibilidade e próximos passos", textLuciene: "Mensagem para Luciene", requestNote: "O envio de uma solicitação não garante a matrícula.", privacy: "Política de Privacidade",
    cookieSettings: "Preferências de privacidade", cookieLabel: "Preferências de privacidade", cookieTitle: "Cookies opcionais", cookieText: "Permite que o Google Analytics e o Pixel da Meta meçam visitas e resultados dos anúncios? Você pode mudar sua escolha nas preferências de privacidade.", gpcNote: "O sinal de privacidade do seu navegador mantém o rastreamento opcional desativado.", allowCookies: "Permitir", declineCookies: "Recusar", allowCookiesLabel: "Permitir cookies opcionais", declineCookiesLabel: "Recusar ou retirar o consentimento para cookies opcionais",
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
    const description = language === "pt" ? "Conheça nosso cuidado infantil familiar licenciado em Clinton, MA. Veja o espaço, conheça a Luciene e consulte a disponibilidade no Espaço dos Anjos Child Care." : "Discover licensed family child care in Clinton, MA. Explore our space, meet Luciene, and ask about availability at Espaço dos Anjos Child Care.";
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
  const privacyButtons = [...document.querySelectorAll("[data-cookie-settings]")];
  let returnFocus = null;
  function showPreferences(show) {
    cookiePanel.hidden = !show;
    privacyButtons.forEach(button => button.setAttribute("aria-expanded", String(show)));
  }
  document.getElementById("gpc-note").hidden = !gpc;
  cookiePanel.querySelector('[data-consent="granted"]').disabled = gpc;
  // Show the existing choices in normal page flow. Never imply consent from
  // a page view or a request. Keep GPC and prior choices in effect.
  showPreferences(!gpc && decision !== "granted" && decision !== "denied");
  tracker.consent(!gpc && decision === "granted");
  document.querySelectorAll("[data-consent]").forEach(button => button.addEventListener("click", () => {
    const granted = button.dataset.consent === "granted" && !gpc;
    storage.set(consentKey, granted ? "granted" : "denied");
    tracker.consent(granted);
    showPreferences(false);
    // On explicit reopening, return to the initiating control. An inline
    // decision should keep a keyboard user near the next page section.
    if (returnFocus) returnFocus.focus();
    else {
      const next = document.getElementById("benefits-title");
      next.setAttribute("tabindex", "-1");
      next.focus({ preventScroll: true });
    }
    returnFocus = null;
  }));
  privacyButtons.forEach(button => button.addEventListener("click", () => {
    returnFocus = button.closest("nav") ? toggle : button;
    closeMenu();
    showPreferences(true);
    cookiePanel.querySelector(gpc ? '[data-consent="denied"]' : "button").focus({ preventScroll: true });
    cookiePanel.scrollIntoView({ block: "center", behavior: "instant" });
  }));

  const destination = window.EnrollmentTracking.requestDestination(location.search);
  document.querySelectorAll("[data-request-link]").forEach(link => {
    link.href = destination;
    link.addEventListener("click", () => tracker.openRequest());
  });
  document.querySelectorAll("[data-text-link]").forEach(link => link.addEventListener("click", () => tracker.textUs()));
  document.querySelectorAll("[data-review-link]").forEach(link => link.addEventListener("click", () => tracker.openReviews()));
})();
