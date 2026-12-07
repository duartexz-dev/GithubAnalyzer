
function ConfirmGithub() {
    const github = document.getElementById("github-user").value;
    let text = document.getElementById("modal-title");


};


async function SearchGithub(NickName) {
    const username = NickName;

    try {
        const resposnse = await fetch(
            `https://api.github.com/users/${encodeURIComponent(NickName)}`
        );

        if (!resposnse.ok) {
            throw new Error("Perfil não encontrado")
        }
        const data = await resposnse.json();
        return data;

    } catch (error) {

        console.log(Error.message);
        return null

    }
}
SearchGithub("duartexz-dev").then(data => {
    console.log(data);

});

function MyAccount(name, avatar, nick, location, bio, repositorios, created_at, updated_at, followers, following, blog) {
    let account = {
        Nick: nick,
        Name: name,
        Bio: bio,
        Avatar: avatar,
        Location: location,
        Repositórios: repositorios,
        Accounte_Created: created_at,
        Accounte_Upteded: updated_at,
        Followers: followers,
        Following: following,
        Blog: blog
    }
}