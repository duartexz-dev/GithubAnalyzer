(() => {
  const input = document.getElementById("github-user");
  const submit = document.getElementById("analyze-profile");
  const welcome = document.querySelector(".welcome-modal");
  const backdrop = document.querySelector(".dashboard-backdrop");
  const scrim = document.querySelector(".modal-scrim");
  const loadingCopy = document.getElementById("loading-copy");
  const loadingState = document.getElementById("profile-loading");
  const mascot = document.getElementById("loading-mascot");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isPending = false;

  function trapDialogFocus(event) {
    if (event.key !== "Tab") return;
    const controls = [...welcome.querySelectorAll('input:not([disabled]), button:not([disabled]), a[href]:not([aria-disabled="true"])')];
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function startThinking() {
    if (isPending) return;
    if (!input.value.trim()) {
      input.focus();
      return;
    }

    isPending = true;
    submit.disabled = true;
    input.focus();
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
      }, reducedMotion ? 0 : 180);
    }, 3000);
  }

  backdrop.inert = true;
  input.focus();
  welcome.addEventListener("keydown", trapDialogFocus);
  submit.addEventListener("click", startThinking);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      startThinking();
    }
  });
})();
