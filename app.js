(function () {
  "use strict";

  const cfg = window.APP_CONFIG || {
    name: "윤슬살롱",
    nameEn: "Yoonseul Salon",
    nameEnMark: "YOONSEUL SALON",
    phone: "[연락처]",
    email: "mh67223210@gmail.com",
    representative: "[대표자 성명]",
    businessNumber: "[사업자등록번호]",
    address: "[사업장 주소]"
  };
  const hasPhone = !!(cfg.phone && cfg.phone.trim() && !cfg.phone.includes("["));
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/" + encodeURIComponent(cfg.email);

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function isPlaceholder(value) {
    return !value || String(value).indexOf("[") !== -1;
  }

  function applyBindings() {
    const bindings = {
      name: cfg.name || "윤슬살롱",
      phone: cfg.phone || "[연락처]",
      representative: cfg.representative || "[대표자 성명]",
      businessNumber: cfg.businessNumber || "[사업자등록번호]",
      address: cfg.address || "[사업장 주소]"
    };

    Object.keys(bindings).forEach((key) => {
      $$("[data-bind='" + key + "']").forEach((el) => {
        el.textContent = bindings[key];
        if (isPlaceholder(bindings[key])) el.classList.add("is-placeholder");
        else el.classList.remove("is-placeholder");
      });
    });
  }

  function applyChrome() {
    const themeColor = $("#theme-color-meta");
    if (themeColor) themeColor.setAttribute("content", "#0F1C2E");

    const manifest = {
      name: (cfg.name || "윤슬살롱") + " " + (cfg.nameEnMark || "YOONSEUL SALON"),
      short_name: cfg.name || "윤슬살롱",
      description: (typeof t === "function")
        ? t("meta.description")
        : "반짝이는 인생을 함께, 윤슬살롱. 부산 연산동·수영·영도 어르신 모임 회원가입.",
      start_url: "./index.html",
      scope: "./",
      display: "standalone",
      orientation: "portrait",
      background_color: "#F6F1E6",
      theme_color: "#0F1C2E",
      lang: (typeof getLang === "function" ? getLang() : "ko"),
      icons: [
        { src: "./icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "./icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "./icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
      ]
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: "application/json" });
    const man = document.getElementById("manifest-link");
    if (man) man.setAttribute("href", URL.createObjectURL(blob));

    const callBtn = $("#call-btn");
    if (callBtn && hasPhone) {
      callBtn.href = "tel:" + cfg.phone.replace(/[^0-9+]/g, "");
      callBtn.classList.add("is-visible");
      callBtn.setAttribute("aria-label", t("aria.callWith", { phone: cfg.phone }));
    }

    const donePhone = $("#done-phone");
    if (donePhone) {
      if (hasPhone) {
        donePhone.classList.remove("hidden");
        $("#done-phone-link").href = "tel:" + cfg.phone.replace(/[^0-9+]/g, "");
        $("#done-phone-link").textContent = t("aria.callWith", { phone: cfg.phone });
      } else {
        donePhone.classList.add("hidden");
      }
    }

    const phoneRow = $("#footer-phone-row");
    if (phoneRow && !hasPhone) {
      phoneRow.classList.add("hidden");
    }

    const contactPhone = $("#contact-phone-value");
    if (contactPhone) {
      if (hasPhone) {
        contactPhone.removeAttribute("data-i18n");
        contactPhone.innerHTML = "";
        const a = document.createElement("a");
        a.href = "tel:" + cfg.phone.replace(/[^0-9+]/g, "");
        a.textContent = cfg.phone;
        contactPhone.appendChild(a);
      } else {
        contactPhone.setAttribute("data-i18n", "contact.phonePending");
        contactPhone.textContent = t("contact.phonePending");
      }
    }
  }

  function applyConfig() {
    if (typeof applyI18n === "function") applyI18n();
    applyBindings();
    applyChrome();
    document.documentElement.classList.add("ready");
  }

  /* ---------- screens ---------- */
  const SCREENS = ["intro", "benefits", "inyeon", "signup", "contact", "done"];

  function currentScreen() {
    const hash = (location.hash || "#intro").replace("#", "");
    return SCREENS.includes(hash) ? hash : "intro";
  }

  function showScreen(name, push) {
    if (!SCREENS.includes(name)) name = "intro";
    $$(".screen").forEach((el) => {
      el.classList.toggle("is-active", el.id === "screen-" + name);
    });
    $$(".tab").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.screen === name);
    });
    const tabbar = $(".tabbar");
    if (tabbar) tabbar.classList.toggle("is-hidden", name === "done");
    const footer = $("#site-footer");
    if (footer) footer.classList.toggle("hidden", name === "done");
    window.scrollTo(0, 0);
    if (push !== false) {
      const next = "#" + name;
      if (location.hash !== next) history.pushState({ screen: name }, "", next);
    }
  }

  function go(name) {
    showScreen(name, true);
  }

  /* ---------- install / PWA ---------- */
  let deferredPrompt = null;

  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  }
  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function updateInstallCard() {
    const card = $("#install-card");
    if (!card) return;
    const ios = $("#install-ios");
    const android = $("#install-android");
    const installed = $("#install-done");
    if (isStandalone()) {
      if (ios) ios.classList.add("hidden");
      if (android) android.classList.add("hidden");
      if (installed) installed.classList.remove("hidden");
      return;
    }
    if (installed) installed.classList.add("hidden");
    if (isIos()) {
      if (ios) ios.classList.remove("hidden");
      if (android) android.classList.add("hidden");
    } else {
      if (ios) ios.classList.add("hidden");
      if (android) android.classList.remove("hidden");
    }
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = $("#install-btn");
    if (btn) btn.classList.remove("hidden");
  });

  /* ---------- form (fields and payload must stay the same) ---------- */
  const TIER_LABELS = {
    general: "일반회원 (가입 신청)",
    premium: "프리미엄 (준비중 · 알림 신청)",
    vip: "VIP (준비중 · 알림 신청)"
  };

  function formatPhone(value) {
    const d = value.replace(/\D/g, "").slice(0, 11);
    if (d.startsWith("02")) {
      if (d.length <= 2) return d;
      if (d.length <= 5) return d.slice(0, 2) + "-" + d.slice(2);
      if (d.length <= 9) return d.slice(0, 2) + "-" + d.slice(2, 5) + "-" + d.slice(5);
      return d.slice(0, 2) + "-" + d.slice(2, 6) + "-" + d.slice(6);
    }
    if (d.length <= 3) return d;
    if (d.length <= 7) return d.slice(0, 3) + "-" + d.slice(3);
    return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7);
  }

  function validPhone(value) {
    const d = value.replace(/\D/g, "");
    return d.length >= 9 && d.length <= 11;
  }

  function setError(id, message) {
    const input = document.getElementById(id);
    const err = document.getElementById("err-" + id);
    if (input) input.classList.toggle("is-invalid", !!message);
    if (err) {
      err.textContent = message || "";
      err.classList.toggle("is-visible", !!message);
    }
  }

  function selectedValue(name) {
    const el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }

  function updateChoiceStyles() {
    $$(".choice").forEach((label) => {
      const input = $("input", label);
      label.classList.toggle("is-selected", !!(input && input.checked));
    });
    const tier = selectedValue("tier");
    const submit = $("#submit-btn");
    if (submit) {
      submit.textContent = tier === "general" || !tier ? t("form.submit") : t("form.submitNotify");
    }
  }

  function validate() {
    let ok = true;
    const name = $("#field-name").value.trim();
    const phone = $("#field-phone").value.trim();
    const hub = selectedValue("hub");
    const tier = selectedValue("tier");
    const agree = $("#field-agree").checked;

    if (!name) {
      setError("field-name", t("err.name"));
      ok = false;
    } else {
      setError("field-name", "");
    }

    if (!phone) {
      setError("field-phone", t("err.phone"));
      ok = false;
    } else if (!validPhone(phone)) {
      setError("field-phone", t("err.phoneInvalid"));
      ok = false;
    } else {
      setError("field-phone", "");
    }

    const hubGroup = $("#hub-group");
    const hubErr = $("#err-hub");
    if (!hub) {
      hubGroup.classList.add("is-invalid");
      hubErr.textContent = t("err.hub");
      hubErr.classList.add("is-visible");
      ok = false;
    } else {
      hubGroup.classList.remove("is-invalid");
      hubErr.classList.remove("is-visible");
    }

    if (!tier) {
      $("#err-tier").textContent = t("err.tier");
      $("#err-tier").classList.add("is-visible");
      ok = false;
    } else {
      $("#err-tier").classList.remove("is-visible");
    }

    const agreeErr = $("#err-agree");
    if (!agree) {
      agreeErr.textContent = t("err.agree");
      agreeErr.classList.add("is-visible");
      ok = false;
    } else {
      agreeErr.classList.remove("is-visible");
    }

    return ok;
  }

  async function submitForm(e) {
    e.preventDefault();
    const status = $("#form-status");
    status.classList.remove("is-error");
    status.textContent = "";

    if ($("#website").value) return; // honeypot

    if (!validate()) {
      const first = $(".is-invalid, .field-error.is-visible");
      if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const tier = selectedValue("tier");
    const isNotify = tier !== "general";
    const payload = {
      _subject: "[" + cfg.name + "] " + (isNotify ? "알림 신청" : "회원가입 신청"),
      _template: "table",
      _captcha: "false",
      모임이름: cfg.name,
      이름: $("#field-name").value.trim(),
      연락처: $("#field-phone").value.trim(),
      희망거점: selectedValue("hub"),
      희망등급: TIER_LABELS[tier] || tier,
      추천인: $("#field-referrer").value.trim() || "(없음)",
      문의사항: $("#field-memo").value.trim() || "(없음)",
      인연동행관심: ($("#field-inyeon") && $("#field-inyeon").checked) ? "관심 있음" : "관심 없음",
      개인정보동의: "동의함"
    };

    const btn = $("#submit-btn");
    btn.disabled = true;
    const prev = btn.textContent;
    btn.textContent = t("form.sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      let data = {};
      try {
        data = await res.json();
      } catch (_) {}

      if (!res.ok && !(data && (data.success === "true" || data.success === true))) {
        throw new Error((data && data.message) || t("err.send"));
      }

      $("#done-title").textContent = isNotify ? t("done.notifyTitle") : t("done.joinTitle");
      $("#done-lead").textContent = t("done.lead");
      $("#signup-form").reset();
      updateChoiceStyles();
      go("done");
    } catch (err) {
      status.textContent =
        t("err.send") +
        (hasPhone ? t("err.sendPhone", { phone: cfg.phone }) : "");
      status.classList.add("is-error");
      status.scrollIntoView({ behavior: "smooth", block: "center" });
    } finally {
      btn.disabled = false;
      btn.textContent = prev;
    }
  }

  /* ---------- init ---------- */
  window.afterLangChange = function () {
    applyBindings();
    applyChrome();
    updateChoiceStyles();
    if (document.querySelector(".field-error.is-visible, .form-status.is-error")) {
      const status = $("#form-status");
      if (status && status.classList.contains("is-error")) {
        status.textContent = t("err.send") + (hasPhone ? t("err.sendPhone", { phone: cfg.phone }) : "");
      } else {
        validate();
      }
    }
  };

  function init() {
    if (typeof bindLangToggle === "function") bindLangToggle();
    applyConfig();

    document.body.addEventListener("click", (e) => {
      const goBtn = e.target.closest("[data-go]");
      if (goBtn) {
        e.preventDefault();
        const target = goBtn.dataset.go;
        if (goBtn.dataset.tier) {
          const radio = document.querySelector('input[name="tier"][value="' + goBtn.dataset.tier + '"]');
          if (radio) {
            radio.checked = true;
            updateChoiceStyles();
          }
        }
        if (goBtn.dataset.inyeon) {
          const box = $("#field-inyeon");
          if (box) box.checked = true;
        }
        go(target);
      }
    });

    $$(".tab").forEach((tab) => {
      tab.addEventListener("click", () => go(tab.dataset.screen));
    });

    window.addEventListener("popstate", () => showScreen(currentScreen(), false));
    showScreen(currentScreen(), false);

    const phone = $("#field-phone");
    if (phone) {
      phone.addEventListener("input", () => {
        const before = phone.value;
        phone.value = formatPhone(phone.value);
        if (phone.value.length >= before.length) {
          try { phone.setSelectionRange(phone.value.length, phone.value.length); } catch (_) {}
        }
      });
    }

    $$('input[name="tier"], input[name="hub"]').forEach((el) => {
      el.addEventListener("change", updateChoiceStyles);
    });
    updateChoiceStyles();

    const form = $("#signup-form");
    if (form) form.addEventListener("submit", submitForm);

    const installBtn = $("#install-btn");
    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.classList.add("hidden");
      });
    }
    updateInstallCard();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
