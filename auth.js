(function (global) {
  "use strict";

  var cfg = global.APP_CONFIG || {};
  var client = null;
  var currentUser = null;
  var listeners = [];

  function isPlaceholder(value) {
    return !value || String(value).indexOf("[") !== -1;
  }

  function isConfigured() {
    return !!(
      cfg.supabaseUrl &&
      cfg.supabaseAnonKey &&
      !isPlaceholder(cfg.supabaseUrl) &&
      !isPlaceholder(cfg.supabaseAnonKey) &&
      global.supabase &&
      typeof global.supabase.createClient === "function"
    );
  }

  function getClient() {
    if (!isConfigured()) return null;
    if (!client) {
      client = global.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return client;
  }

  function digitsPhone(phone) {
    return String(phone || "").replace(/\D/g, "");
  }

  function phoneToEmail(phone) {
    return digitsPhone(phone) + "@phone.yunseulsalon.local";
  }

  function profileFromUser(user) {
    if (!user) return null;
    var meta = user.user_metadata || {};
    var phone = meta.phone || "";
    if (!phone && user.email && user.email.indexOf("@phone.yunseulsalon.local") !== -1) {
      phone = user.email.split("@")[0];
    }
    return {
      id: user.id,
      name: meta.name || meta.full_name || user.user_metadata && user.user_metadata.name || "",
      phone: phone,
      hub: meta.hub || "",
      tier: meta.tier || "",
      provider: (user.app_metadata && user.app_metadata.provider) || "email",
      email: user.email || ""
    };
  }

  function notify() {
    var profile = profileFromUser(currentUser);
    listeners.forEach(function (fn) {
      try { fn(currentUser, profile); } catch (err) { console.error(err); }
    });
  }

  function onChange(fn) {
    listeners.push(fn);
    if (currentUser !== undefined) fn(currentUser, profileFromUser(currentUser));
  }

  function getUser() { return currentUser; }
  function getProfile() { return profileFromUser(currentUser); }

  function mapError(err) {
    var msg = (err && (err.message || err.error_description || err.error)) || "";
    var lower = String(msg).toLowerCase();
    if (lower.indexOf("already registered") !== -1 || lower.indexOf("already been registered") !== -1 || lower.indexOf("user already") !== -1) {
      return "exists";
    }
    if (lower.indexOf("invalid login") !== -1 || lower.indexOf("invalid credentials") !== -1) {
      return "invalid";
    }
    if (lower.indexOf("password") !== -1 && (lower.indexOf("6") !== -1 || lower.indexOf("least") !== -1 || lower.indexOf("short") !== -1)) {
      return "short";
    }
    if (lower.indexOf("email not confirmed") !== -1) {
      return "unconfirmed";
    }
    if (lower.indexOf("network") !== -1 || lower.indexOf("fetch") !== -1) {
      return "network";
    }
    return "generic";
  }

  async function signUpWithPhone(phone, password, metadata) {
    var sb = getClient();
    if (!sb) return { ok: false, code: "unconfigured" };
    var email = phoneToEmail(phone);
    var meta = Object.assign({ phone: digitsPhone(phone) }, metadata || {});
    var result = await sb.auth.signUp({
      email: email,
      password: password,
      options: { data: meta, emailRedirectTo: undefined }
    });
    if (result.error) return { ok: false, code: mapError(result.error), error: result.error };
    currentUser = result.data && result.data.user ? result.data.user : currentUser;
    if (result.data && result.data.session) currentUser = result.data.user;
    notify();
    return { ok: true, user: result.data && result.data.user, session: result.data && result.data.session };
  }

  async function signInWithPhone(phone, password) {
    var sb = getClient();
    if (!sb) return { ok: false, code: "unconfigured" };
    var result = await sb.auth.signInWithPassword({
      email: phoneToEmail(phone),
      password: password
    });
    if (result.error) return { ok: false, code: mapError(result.error), error: result.error };
    currentUser = result.data && result.data.user;
    notify();
    return { ok: true, user: currentUser };
  }

  async function signInWithKakao() {
    var sb = getClient();
    if (!sb) return { ok: false, code: "unconfigured" };
    var redirectTo = new URL("index.html", location.href).href.split("#")[0].split("?")[0];
    var result = await sb.auth.signInWithOAuth({
      provider: "kakao",
      options: { redirectTo: redirectTo }
    });
    if (result.error) return { ok: false, code: mapError(result.error), error: result.error };
    return { ok: true };
  }

  async function signOut() {
    var sb = getClient();
    if (sb) await sb.auth.signOut();
    currentUser = null;
    notify();
  }

  async function updateProfile(metadata) {
    var sb = getClient();
    if (!sb) return { ok: false, code: "unconfigured" };
    var result = await sb.auth.updateUser({ data: metadata });
    if (result.error) return { ok: false, code: mapError(result.error), error: result.error };
    currentUser = result.data && result.data.user;
    notify();
    return { ok: true, user: currentUser };
  }

  async function ready() {
    if (!isConfigured()) {
      currentUser = null;
      notify();
      return { configured: false };
    }
    var sb = getClient();
    var hash = location.hash || "";
    var search = location.search || "";
    var oauth = hash.indexOf("access_token") !== -1 || search.indexOf("code=") !== -1;
    var sessionRes = await sb.auth.getSession();
    currentUser = sessionRes.data && sessionRes.data.session ? sessionRes.data.session.user : null;
    sb.auth.onAuthStateChange(function (_event, session) {
      currentUser = session && session.user ? session.user : null;
      notify();
    });
    if (oauth) {
      var path = location.pathname + (location.search ? "" : "");
      // drop oauth query/hash so in-app screen routing can use the hash
      history.replaceState({ screen: "mypage" }, "", location.pathname + "#mypage");
    }
    notify();
    return { configured: true, user: currentUser, oauth: oauth };
  }

  global.Auth = {
    isConfigured: isConfigured,
    getClient: getClient,
    getUser: getUser,
    getProfile: getProfile,
    onChange: onChange,
    signUpWithPhone: signUpWithPhone,
    signInWithPhone: signInWithPhone,
    signInWithKakao: signInWithKakao,
    signOut: signOut,
    updateProfile: updateProfile,
    phoneToEmail: phoneToEmail,
    ready: ready
  };
})(window);
