async function SearchGithub(nickName) {
    // Aceita tanto o @usuario quanto a URL pública do perfil.
    const username = nickName
        .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
        .replace(/^@/, "")
        .replace(/\/$/, "")
        .split("/")[0];

    try {
        const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
        if (!response.ok) throw new Error("Perfil não encontrado");
        return await response.json();
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

function MyAccount(data) {
    return {
        Nick: data.login,
        Name: data.name,
        Bio: data.bio,
        Avatar: data.avatar_url,
        Location: data.location,
        Repositories: data.public_repos,
        Account_Created: data.created_at,
        Account_Updated: data.updated_at,
        Followers: data.followers,
        Following: data.following,
        Blog: data.blog
    };
}

function setText(id, value, fallback = "—") {
    const element = document.getElementById(id);
    if (element) element.textContent = value === null || value === undefined || value === "" ? fallback : value;
}

function formatDate(value) {
    if (!value) return "—";
    return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" })
        .format(new Date(value));
}

function showLoading(isLoading) {
    const button = document.getElementById("analyze-profile");
    const copy = document.getElementById("loading-copy");
    if (button) {
        button.disabled = isLoading;
        button.textContent = isLoading ? "Buscando…" : "Abrir perfil";
    }
    if (copy) copy.hidden = !isLoading;
}

async function ConfirmGithub() {
    const input = document.getElementById("github-user");
    const modal = document.getElementById("modal-search");
    const title = document.getElementById("modal-title");
    const description = document.getElementById("modal-description");
    const query = input.value.trim();
    const emptyState = document.getElementById("profile-empty");
    const errorState = document.getElementById("profile-error");

    if (!query) {
        emotion("triste");
        title.textContent = "Qual perfil vamos ler?";
        description.textContent = "Digite um nome de usuário ou cole o link do perfil no GitHub.";
        input.focus();
        return;
    }

    showLoading(true);
    emotion("pensando");
    if (errorState) errorState.hidden = true;

    const data = await SearchGithub(query);
    showLoading(false);

    if (!data) {
        emotion("triste");
        title.textContent = "Perfil não encontrado";
        description.textContent = "Confira o nome de usuário ou o link e tente de novo.";
        if (errorState) errorState.hidden = false;
        return;
    }

    const account = MyAccount(data);
    const avatar = document.getElementById("img-perfil");
    const avatarFrame = avatar.closest(".profile-avatar-frame");
    const profileLink = document.getElementById("profile-link");
    const blog = document.getElementById("blog");

    avatar.src = account.Avatar;
    avatar.alt = `Avatar de ${account.Nick}`;
    avatar.hidden = false;
    avatarFrame.classList.remove("avatar-empty");

    setText("nick", `@${account.Nick}`, "—");
    setText("name", account.Name, account.Nick);
    setText("bio", account.Bio, "Este perfil não tem uma bio pública.");
    setText("repositories", account.Repositories, "0");
    setText("followers", account.Followers, "0");
    setText("following", account.Following, "0");
    setText("location", account.Location);
    setText("account-created", formatDate(account.Account_Created));
    setText("account-updated", formatDate(account.Account_Updated));

    blog.textContent = account.Blog || "—";
    if (account.Blog) {
        blog.href = /^https?:\/\//i.test(account.Blog) ? account.Blog : `https://${account.Blog}`;
    } else {
        blog.removeAttribute("href");
    }

    profileLink.href = data.html_url;
    profileLink.removeAttribute("aria-disabled");
    profileLink.setAttribute("aria-label", `Abrir o perfil GitHub de ${account.Nick}`);

    if (emptyState) emptyState.hidden = true;
    document.querySelector(".dashboard-backdrop").classList.add("dashboard-ready");
    modal.hidden = true;
    document.querySelector(".dashboard-backdrop").style.filter = "none";
    emotion("feliz");
}

// Animação
function emotion(typeEmotion) {
    switch (typeEmotion) {
        case "triste":
            setHumor("triste");
            break;
        case "feliz":
            setHumor("feliz");
            break;
        case "pensando":
            setHumor("pensando");
            break;
        default:
            console.warn("Emoção desconhecida. Use: triste, feliz ou pensando.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const backdrop = document.querySelector(".dashboard-backdrop");
    if (backdrop) backdrop.style.filter = "blur(4px)";
    emotion("pensando");

    const input = document.getElementById("github-user");
    input?.addEventListener("keydown", (event) => {
        if (event.key === "Enter") ConfirmGithub();
    });
});
