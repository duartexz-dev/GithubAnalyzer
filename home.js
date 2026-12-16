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

async function getReadme(nick) {
    // [Feito por ChatGPT] Busca o README do repositório de perfil e valida as respostas da API.
    const username = encodeURIComponent(nick);
    const url = `https://api.github.com/repos/${username}/${username}/readme`;

    try {
        const response = await fetch(url, {
            headers: {
                Accept: "application/vnd.github+json"
            }
        });

        if (!response.ok) {
            throw new Error("README não encontrado");
        }

        const data = await response.json();

        if (!data.download_url) {
            throw new Error("URL do README não encontrada");
        }

        const readmeResponse = await fetch(data.download_url);

        if (!readmeResponse.ok) {
            throw new Error("Não foi possível baixar o README");
        }

        return await readmeResponse.text();
    } catch (error) {
        console.log(error.message);
        return null;
    }
}

// [Feito por ChatGPT] Converte o Markdown e sanitiza o HTML antes de inserir conteúdo externo na página.
function renderReadme(markdown, container) {
    if (!markdown || !markdown.trim()) {
        container.textContent = "Este perfil não possui um README.md público.";
        container.classList.remove("readme-markdown");
        container.classList.add("panel-empty");
        return;
    }

    if (!window.marked || !window.DOMPurify) {
        container.textContent = "Não foi possível carregar o renderizador de Markdown.";
        container.classList.remove("readme-markdown");
        container.classList.add("panel-empty");
        return;
    }

    try {
        const parsedMarkdown = window.marked.parse(
            markdown.replace(/^\\uFEFF/, ""),
            { gfm: true, breaks: false }
        );

        const safeHTML = window.DOMPurify.sanitize(parsedMarkdown, {
            USE_PROFILES: { html: true }
        });

        container.innerHTML = safeHTML;
        container.classList.remove("panel-empty");
        container.classList.add("readme-markdown");

        // [Feito por ChatGPT] Abre links externos em outra aba e carrega imagens sob demanda.
        container.querySelectorAll("a[href]").forEach((link) => {
            if (/^https?:\\/\\//i.test(link.href)) {
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }
        });

        container.querySelectorAll("img").forEach((image) => {
            image.loading = "lazy";
            image.decoding = "async";
        });
    } catch (error) {
        console.error("Erro ao renderizar o README:", error);
        container.textContent = "Não foi possível renderizar o README deste perfil.";
        container.classList.remove("readme-markdown");
        container.classList.add("panel-empty");
    }
}


async function ConfirmGithub() {
    const github = document.getElementById("github-user").value.trim();
    let text = document.getElementById("modal-title");
    let modal = document.getElementById("modal-search");

    let load = document.getElementById("load");


    if (!github) {
        // load
        setTimeout(() => {
            load.style.display = "flex";
        }, 10)
        setTimeout(() => {
            load.style.display = "none";
        }, 1000)
        //aviso
        setTimeout(() => {
            text.innerHTML = `Precisamos do seu <br><span class="headline-accent">GitHub</span> para o bot procurar seus dados.`;
            emotion("triste")
        }, 1000)



        return;
    }

    const data = await SearchGithub(github);

    if (!data) {
        text.textContent = "Perfil não encontrado";
        emotion("triste")

        setTimeout(() => {
            load.style.display = "flex";
        }, 10)
        setTimeout(() => {
            load.style.display = "none";
        }, 1000)


        return;

    }

    let account = MyAccount(data)

    setTimeout(() => {
        load.style.display = "flex";
    }, 10)
    setTimeout(() => {
        load.style.display = "none";
    }, 1000)
    //aviso
    setTimeout(() => {
        text.innerHTML = `Seu perfil do <br><span class="headline-accent">GitHub</span> foi encontrado!!`;
        setHumor("pensando");
    }, 1000)
    setTimeout(() => {
        modal.style.display = "none";
        document.querySelector(".dashboard-backdrop").style.filter = "none";
    }, 1010)

    let imgPerfil = document.getElementById("img-perfil");
    let nick = document.getElementById("nick");
    let user = document.getElementById("User");
    let bio = document.getElementById("bio");
    let location = document.getElementById("location");
    let repositories = document.getElementById("repositories");
    let accountCreated = document.getElementById("account-created");
    let accountUpdated = document.getElementById("account-updated");
    let followers = document.getElementById("followers");
    let following = document.getElementById("following");
    let blog = document.getElementById("blog");
    const readme = await getReadme(github);

    imgPerfil.src = account.Avatar;
    imgPerfil.alt = "Avatar de " + account.Nick;
    imgPerfil.parentElement.classList.remove("avatar-empty");

    // [Feito por ChatGPT] Usa textContent para dados do perfil e renderReadme() para formatar o Markdown.
    nick.textContent = account.Name || account.Nick;
    user.textContent = account.Nick || "—";
    bio.textContent = account.Bio || "Sem bio pública.";
    renderReadme(readme, repositories);
    followers.textContent = account.Followers ?? "0";
    location.textContent = account.Location || "—";
    accountCreated.textContent = account.Account_Created || "—";
    accountUpdated.textContent = account.Account_Updated || "—";
    following.textContent = account.Following ?? "0";
    blog.textContent = account.Blog || "—";
};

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
