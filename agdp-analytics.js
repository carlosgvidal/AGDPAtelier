/* AGDP — consent-based GA4, no advertising tags. */
(function () {
  "use strict";
  const id = "G-7F949NDDQE", key = "agdp.analytics.preference.v1";
  let choice = null, started = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window["ga-disable-" + id] = false;
    window.gtag("consent", "default", {analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    window.gtag("js", new Date());
    window.gtag("config", id, {allow_google_signals:false,allow_ad_personalization_signals:false});
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    if (value === "yes") {
      window["ga-disable-" + id] = false;
      if (started) window.gtag("consent","update",{analytics_storage:"granted"});
      else start();
    } else {
      window["ga-disable-" + id] = true;
      if (started) window.gtag("consent","update",{analytics_storage:"denied"});
      for (const part of document.cookie.split(";")) {
        const name = part.split("=")[0].trim();
        if (name === "_ga" || name.startsWith("_ga_")) {
          for (const domain of ["", "; domain=" + location.hostname, "; domain=.agrossdomesticproduct.com"]) document.cookie = name + "=; Max-Age=0; path=/" + domain;
        }
      }
    }
    panel.hidden = true;
  }
  const style = document.createElement("style");
  style.textContent = ".agdp-analytics-panel{position:fixed;bottom:16px;right:16px;z-index:9000;width:min(420px,calc(100% - 32px));background:#fff;color:#101010;border:1px solid #d7d7d4;padding:20px;font:14px/1.5 Helvetica,Arial,sans-serif;box-shadow:0 4px 20px #0002}.agdp-analytics-panel[hidden]{display:none}.agdp-analytics-panel p{margin:0 0 14px}.agdp-analytics-panel button{font:inherit;border:1px solid #101010;background:#fff;color:#101010;padding:10px 14px;cursor:pointer}.agdp-analytics-actions{display:flex;gap:10px;flex-wrap:wrap}.agdp-analytics-panel a{text-decoration:underline}.agdp-analytics-panel button:focus-visible{outline:2px solid #97795c;outline-offset:3px}";
  document.head.appendChild(style);
  const panel = document.createElement("section");
  panel.className = "agdp-analytics-panel";
  panel.setAttribute("aria-label","Analytics preferences");
  panel.innerHTML = '<p>We use optional analytics to understand how this website is used. <a href="/privacy-policy.html">Privacy policy</a>.</p><div class="agdp-analytics-actions"><button type="button" data-choice="yes">Accept analytics</button><button type="button" data-choice="no">Decline analytics</button></div>';
  panel.hidden = choice === "yes" || choice === "no";
  panel.addEventListener("click", function (e) { const b = e.target.closest("button[data-choice]"); if (b) save(b.dataset.choice); });
  document.body.appendChild(panel);
  const nav = document.querySelector(".agdp-global-footer nav[aria-label='Footer']");
  if (nav) {
    const link = document.createElement("a");
    link.href = "#analytics-preferences"; link.textContent = "Analytics preferences";
    link.addEventListener("click", function (e) { e.preventDefault(); panel.hidden = false; panel.querySelector("button").focus(); });
    nav.appendChild(link);
  }
  if (choice === "yes") start();
})();
