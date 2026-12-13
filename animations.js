(() => {
  const input = document.getElementById("github-user");
  const submit = document.getElementById("analyze-profile");
  const welcome = document.querySelector(".welcome-modal");
  const backdrop = document.querySelector(".dashboard-backdrop");
  const scrim = document.querySelector(".modal-scrim");
  const loadingCopy = document.getElementById("loading-copy");
  const mascot = document.getElementById("loading-mascot");
  const loadingState = document.getElementById("profile-loading");
  let isPending = false;

  function startThinking() {
    if (isPending) return;
    if (!input.value.trim()) {
      input.focus();
      return;
    }

    isPending = true;
    submit.disabled = true;
    backdrop.inert = true;
    backdrop.classList.add("is-loading");
    loadingState.hidden = false;
    loadingCopy.hidden = false;
    mascot.classList.add("thinking");

    window.setTimeout(() => {
      welcome.classList.add("is-closing");
      scrim.classList.add("is-closing");

      window.setTimeout(() => {
        welcome.hidden = true;
        scrim.hidden = true;
        backdrop.inert = false;
        backdrop.classList.remove("is-loading");
        backdrop.classList.add("dashboard-ready");
        loadingState.hidden = true;
        loadingCopy.hidden = true;
        mascot.classList.remove("thinking");
        backdrop.querySelector(".dashboard-heading h1")?.focus({ preventScroll: true });
      }, 180);
    }, 3000);
  }

  input.focus();
  submit.addEventListener("click", startThinking);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      startThinking();
    }
  });
})();
