async function SearchGithub(NickName) {
    const username = NickName;

    try {
        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
            throw new Error("Perfil não encontrado")
        }
        const data = await response.json();
        return data;

    } catch (error) {

        console.log(error.message);
        return null

    }


}


function MyAccount(data) {
    const account = {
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
    return account;
}

async function ConfirmGithub() {
    const github = document.getElementById("github-user").value.trim();
    const title = document.getElementById("modal-title");
    const modal = document.getElementById("modal-search");
    const load = document.getElementById("load");
    const button = document.getElementById("analyze-profile");
    const loadingCopy = document.getElementById("loading-copy");

    if (!github) {
        title.textContent = "Digite um usuário do GitHub para começar.";
        emotion("triste");
        document.getElementById("github-user").focus();
        return;
    }

    load.setAttribute("aria-hidden", "false");
    button.disabled = true;
    loadingCopy.hidden = false;
    emotion("pensando");

    try {
        const data = await SearchGithub(github);

        if (!data) {
            title.textContent = "Perfil não encontrado";
            emotion("triste");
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

        document.getElementById("nick").textContent = `@${account.Nick}`;
        document.getElementById("name").textContent = account.Name || account.Nick;
        document.getElementById("bio").textContent = account.Bio || "Este perfil não tem uma bio pública.";
        document.getElementById("repositories").textContent = account.Repositories;
        document.getElementById("followers").textContent = account.Followers;
        document.getElementById("following").textContent = account.Following;
        document.getElementById("location").textContent = account.Location || "—";
        document.getElementById("account-created").textContent = account.Account_Created
            ? new Date(account.Account_Created).toLocaleDateString("pt-BR", { timeZone: "UTC" })
            : "—";
        document.getElementById("account-updated").textContent = account.Account_Updated
            ? new Date(account.Account_Updated).toLocaleDateString("pt-BR", { timeZone: "UTC" })
            : "—";

        blog.textContent = account.Blog || "—";
        if (account.Blog) {
            blog.href = /^https?:\/\//i.test(account.Blog) ? account.Blog : `https://${account.Blog}`;
        } else {
            blog.removeAttribute("href");
        }

        profileLink.href = data.html_url;
        profileLink.removeAttribute("aria-disabled");
        document.querySelector(".dashboard-backdrop").classList.add("dashboard-ready");
        document.querySelector(".dashboard-backdrop").style.filter = "none";
        document.getElementById("profile-empty").hidden = true;
        document.getElementById("profile-error").hidden = true;
        title.textContent = "Perfil encontrado!";
        modal.style.display = "none";
        emotion("feliz");
    } finally {
        load.setAttribute("aria-hidden", "true");
        button.disabled = false;
        loadingCopy.hidden = true;
    }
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
    }
}
