console.log("hello world")
let articles = document.querySelector(".articles")

let url = "https://dummyjson.com/posts";

const GetArticles = async () => {
    let response = await fetch(url);
    let data = await response.json();
    console.log(data.posts)

    data.posts.forEach((article, index) => {

        let articleCards = document.createElement("div")
        articleCards.classList.add("articleCards")

        articleCards.innerText = article.title;
        articles.appendChild(articleCards)

        let para = document.createElement("p")
        para.classList.add("para")

        para.innerText = article.body;

        articleCards.addEventListener("click", () => {
            console.log("you have clicked")
            window.location.href = `article.html?id=${article.id}`;
        })

        articleCards.appendChild(para)

    })

}

GetArticles()

const clicks = () => {
    let content = document.querySelector(".content")
    let dropdown = document.querySelector(".dropdown")

    dropdown.addEventListener("click", (e) => {
        console.log("clicked")
        e.stopPropagation();

        content.classList.toggle("show");

        if (getComputedStyle(content).display === "none") {
            content.style.display = "flex"
        } else {
            content.style.display = "none"
        }
    })
    document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target)) {
            content.classList.remove("show");
            content.style.display = "none"
        }
    })

    let searchInput = document.querySelector(".search-input")

    searchInput.addEventListener("input", async (e) => {

        let suggestions = document.querySelector(".suggestions")


        let searchvalue = searchInput.value.trim()

        let url = `https://dummyjson.com/posts/search?q=${searchvalue}`

        let response = await fetch(url)
        let data = await response.json()

        suggestions.innerHTML = ""

        data.posts.slice(0, 6).forEach((post) => {

            let IndividualsPara = document.createElement("p")

            IndividualsPara.textContent = post.title

            IndividualsPara.classList.add("Individuals-para")

            IndividualsPara.addEventListener("click", () => {
                console.log("you have clicked on paragraph")
                window.location.href = `article.html?id=${post.id}`;
            })

            suggestions.appendChild(IndividualsPara)

        })


        if (data.posts.length === 0) {
            suggestions.innerHTML = `<p>No results found for "${searchvalue}".</p>`
        }

        if (searchvalue === "") {
            suggestions.innerHTML = ""
            return
        }

        let searchText = document.querySelector(".suggestions");

        document.addEventListener("click", (e) => {

            if (!searchText.contains(e.target) && !searchInput.contains(e.target)) {
                searchText.style.display = "none";
            }

        });

        searchInput.addEventListener("click", () => {
            searchText.style.display = "block";
        });

    })
}

clicks()


