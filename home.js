

async function SearchGithub(NickName) {
    const username = NickName;

    try {
        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
            throw new Error("Perfil não encontrado")
        }
        const data = await resposnse.json();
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
    const github = document.getElementById("github-user").value;
    let text = document.getElementById("modal-title");



    if (!github) {
        setTimeout(() => {
            text.innerHTML = `Precisamos do seu <br><span class="headline-accent">GitHub</span> para o bot procurar seus dados.`;
        }, 1000)
        return;
    }

    const data = await SearchGithub(github);

    if (!data) {
        text.textContent = "Perfil não encontrado";
        return;
    }

    let account = MyAccount(data)

    return account;

};

