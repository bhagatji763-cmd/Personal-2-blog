let params = new URLSearchParams(window.location.search);
let postId = params.get("id");

async function GetArticlePage () {
let response = await fetch (`https://dummyjson.com/posts/${postId}`)
let data = await response.json();

console.log(data)

document.getElementById("title").innerText = data.title;

document.getElementById("intro").innerText = `Welcome to this article about ${data.title}`

document.getElementById("body").innerText = data.body;
console.log(data)

document.getElementById("extra").innerText = `This Article explores ${data.title} in more detail`

}

GetArticlePage()