(() => {
  const input = document.getElementById("github-user");
  const submit = document.getElementById("analyze-profile");
  const welcome = document.querySelector(".welcome-modal");
  const backdrop = document.querySelector(".dashboard-backdrop");
  const scrim = document.querySelector(".modal-scrim");
  const loadingCopy = document.getElementById("loading-copy");
  const mascot = document.getElementById("loading-mascot");

  function startThinking() {
    if (!input.value.trim()) {
      input.focus();
      return;
    }

    submit.disabled = true;
    backdrop.classList.add("is-loading");
    loadingCopy.hidden = false;
    mascot.classList.add("thinking");

    window.setTimeout(() => {
      welcome.hidden = true;
      scrim.hidden = true;
      backdrop.classList.remove("is-loading");
      backdrop.classList.add("dashboard-ready");
      submit.disabled = false;
      loadingCopy.hidden = true;
      mascot.classList.remove("thinking");
    }, 3000);
  }

  submit.addEventListener("click", startThinking);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      startThinking();
    }
  });
})();
