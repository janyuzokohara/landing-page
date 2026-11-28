(() => {
  "use strict";
  // Informe apenas o código da conta GoatCounter, sem https ou domínio.
  const GOATCOUNTER_CODE = "";
  document
    .querySelector("#back-top")
    ?.addEventListener("click", () =>
      window.scrollTo({
        top: 0,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      }),
    );
  const output = document.querySelector("#visit-count");
  if (!output || !/^[a-z0-9-]+$/.test(GOATCOUNTER_CODE)) return;
  if (
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) ||
    location.protocol !== "https:"
  ) {
    output.textContent = "Modo local";
    return;
  }
  const base = `https://${GOATCOUNTER_CODE}.goatcounter.com`;
  const script = document.createElement("script");
  script.async = true;
  script.dataset.goatcounter = `${base}/count`;
  script.src = "https://gc.zgo.at/count.js";
  document.head.append(script);
  output.textContent = "Carregando…";
  fetch(`${base}/counter/TOTAL.json`, {
    credentials: "omit",
    signal: AbortSignal.timeout(10000),
  })
    .then((r) => {
      if (!r.ok) throw new Error("Contador indisponível");
      return r.json();
    })
    .then((data) => {
      if (typeof data.count !== "string" || !data.count.trim())
        throw new Error("Resposta inválida");
      output.textContent = data.count;
    })
    .catch(() => {
      output.textContent = "Indisponível";
    });
})();
