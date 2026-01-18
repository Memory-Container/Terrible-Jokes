const jokes = document.getElementById("jokes");
let blockedRequest = false
function getJoke() {
    if (blockedRequest) {
        return;
    }
    blockedRequest = true
    fetch("https://icanhazdadjoke.com/", {
        method: "GET",
        headers: {
            Accept: "application/json",
        },
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Error: API responed with " + response.status);
        }
        return response.json();
    })
    .then((data) => {
        jokes.innerText = data.joke;
        setTimeout(() => {blockedRequest = false}, 200)
    })
    .catch((error) => {
        jokes.innerText = `Something went wrong... Reload the page`;
    });
}
getJoke();
