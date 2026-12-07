(() => {
  const input = document.getElementById("github-user");
  const submit = document.getElementById("analyze-profile");
  const welcome = document.querySelector(".welcome-modal");
  const backdrop = document.querySelector(".dashboard-backdrop");
  const scrim = document.querySelector(".modal-scrim");
  const alertDialog = document.getElementById("profile-alert");
  const alertScrim = document.querySelector(".alert-scrim");
  const closeAlert = document.querySelectorAll("[data-close-alert]");
  const startTime = () => new Promise(resolve => window.setTimeout(resolve, 3000));

  function getUsername(value) {
    const clean = value.trim().replace(/^https?:\/\/(www\.)?github\.com\//i, "").replace(/^@/, "").replace(/\/$/, "");
    return /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(clean) ? clean : null;
  }
  function setText(id, value, fallback = "Não informado") {
    const node = document.getElementById(id);
    if (node) node.textContent = value || fallback;
  }
  function showAlert(title, message) {
    document.getElementById("alert-title").textContent = title;
    document.getElementById("alert-description").textContent = message;
    alertDialog.hidden = false;
    alertDialog.classList.add("is-open");
    alertScrim.classList.add("is-open");
    alertDialog.querySelector("[data-close-alert]").focus();
  }
  function dismissAlert() {
    alertDialog.classList.remove("is-open");
    alertScrim.classList.remove("is-open");
    window.setTimeout(() => { alertDialog.hidden = true; }, 220);
    input.focus();
  }
  closeAlert.forEach(button => button.addEventListener("click", dismissAlert));
  alertScrim.addEventListener("click", dismissAlert);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !alertDialog.hidden) dismissAlert();
  });

  function renderProfile(user, repos) {
    const avatar = document.getElementById("profile-avatar");
    avatar.src = user.avatar_url;
    avatar.alt = `Avatar de ${user.login}`;
    setText("profile-name", user.name || user.login);
    setText("profile-login", `@${user.login}`, "");
    setText("profile-bio", user.bio || "Este perfil ainda não adicionou uma bio.");
    setText("profile-location", user.location ? `⌖ ${user.location}` : "", "");
    setText("profile-repos", user.public_repos.toLocaleString("pt-BR"));
    setText("profile-followers", user.followers.toLocaleString("pt-BR"));
    setText("profile-following", user.following.toLocaleString("pt-BR"));
    const created = new Date(user.created_at);
    setText("profile-created", created.toLocaleDateString("pt-BR", { month: "short", year: "numeric" }));
    setText("profile-created-card", String(created.getFullYear()));
    const profileLink = document.getElementById("profile-link");
    profileLink.href = user.html_url;
    profileLink.hidden = false;
    const repoUrl = user.html_url + "?tab=repositories";
    const repoLink = document.getElementById("repositories-link");
    repoLink.href = repoUrl;
    repoLink.hidden = false;
    const allReposLink = document.getElementById("repositories-link-secondary");
    allReposLink.href = repoUrl;
    allReposLink.hidden = false;
    const blogLink = document.getElementById("profile-blog");
    if (user.blog) {
      blogLink.href = /^https?:\/\//i.test(user.blog) ? user.blog : `https://${user.blog}`;
      blogLink.textContent = user.blog.replace(/^https?:\/\//i, "");
      blogLink.hidden = false;
    }
    const reposContainer = document.getElementById("repository-list");
    reposContainer.replaceChildren();
    if (!repos.length) {
      reposContainer.textContent = "Ainda não há repositórios públicos para mostrar.";
    } else {
      repos.forEach(repo => {
        const item = document.createElement("a");
        item.className = "repository-item";
        item.href = repo.html_url;
        item.target = "_blank";
        item.rel = "noreferrer";
        const name = document.createElement("strong");
        name.textContent = repo.name;
        const description = document.createElement("span");
        description.textContent = repo.description || "Sem descrição";
        const meta = document.createElement("small");
        meta.textContent = [repo.language, `★ ${repo.stargazers_count}`].filter(Boolean).join(" · ");
        item.append(name, description, meta);
        reposContainer.append(item);
      });
    }
    document.getElementById("profile-content").hidden = false;
    document.getElementById("empty-dashboard").hidden = true;
    backdrop.classList.remove("is-loading");
    backdrop.classList.add("has-profile");
    welcome.hidden = true;
    scrim.hidden = true;
  }

  async function analyzeProfile() {
    const username = getUsername(input.value);
    if (!username) {
      showAlert("Confira o usuário", "Digite um nome de usuário válido ou cole um link de perfil do GitHub.");
      return;
    }
    submit.disabled = true;
    backdrop.classList.add("is-loading");
    document.getElementById("loading-copy").hidden = false;
    document.getElementById("loading-mascot").classList.add("thinking");
    try {
      const [userResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers: { Accept: "application/vnd.github+json" } }),
        startTime()
      ]);
      if (userResponse.status === 404) throw new Error("Não encontramos esse perfil. Confira o nome e tente novamente.");
      if (userResponse.status === 403) throw new Error("O GitHub limitou temporariamente as consultas. Aguarde um pouco e tente de novo.");
      if (!userResponse.ok) throw new Error("Não foi possível buscar esse perfil agora. Tente novamente.");
      const user = await userResponse.json();
      const reposResponse = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`, { headers: { Accept: "application/vnd.github+json" } });
      const repos = reposResponse.ok ? await reposResponse.json() : [];
      renderProfile(user, repos);
    } catch (error) {
      backdrop.classList.remove("is-loading");
      document.getElementById("loading-copy").hidden = true;
      document.getElementById("loading-mascot").classList.remove("thinking");
      showAlert("Não foi possível analisar", error.message);
    } finally {
      submit.disabled = false;
    }
  }
  submit.addEventListener("click", analyzeProfile);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      analyzeProfile();
    }
  });
})();
