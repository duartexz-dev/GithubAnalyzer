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
    const url = `https://api.github.com/repos/${nick}/${nick}/readme`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Readme não encontrado")
        }

        const data = await response.json();


        const readmeResponse = await fetch(data.download_url);
        const readme = await readmeResponse.text();
        return readme

    }
    catch (error) {
        console.log(error.message);
        return null;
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
    nick.innerHTML = `${account.Name}`;
    user.innerHTML = `${account.Nick}`;
    bio.innerHTML = `${account.Bio}`;
    repositories.innerHTML = `${readme}`;
    followers.innerHTML = `${account.Followers}`;
    location.innerHTML = `${account.Location}`;
    accountCreated.innerHTML = `${account.Account_Created}`;
    accountUpdated.innerHTML = `${account.Account_Updated}`;
    following.innerHTML = `${account.Following}`;
    blog.innerHTML = `${account.Blog}`;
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
