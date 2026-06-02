window.onload = function () {

    loadDefaultVideos();
    loadSavedRecipes();

};

async function loadDefaultVideos() {

    let url =
    `https://api.dailymotion.com/videos?search=tamil+recipe&limit=12&fields=title,thumbnail_url,url`;

    let response = await fetch(url);

    let data = await response.json();

    displayVideos(data.list);
}

async function searchVideos() {

    let query =
    document.getElementById("search").value;

    let url =
    `https://api.dailymotion.com/videos?search=${query}+tamil+recipe&limit=12&fields=title,thumbnail_url,url`;

    let response = await fetch(url);

    let data = await response.json();

    displayVideos(data.list);
}

function displayVideos(videos) {

    let videosDiv =
    document.getElementById("videos");

    videosDiv.innerHTML = "";

    videos.forEach(video => {

        let recipeNote =
        getRecipeNote(video.title);

        videosDiv.innerHTML += `

        <div class="video">

            <h3>${video.title}</h3>

            <img src="${video.thumbnail_url}">

            <p class="recipe-note">
            ${recipeNote}
            </p>

            <br>

            <a href="${video.url}"
            target="_blank">

            Watch Video

            </a>

            <button class="save-btn"
            onclick='saveRecipe(
                "${video.title}",
                "${video.thumbnail_url}",
                "${video.url}",
                "${recipeNote}"
            )'>

            ❤️ Save Recipe

            </button>

        </div>

        `;
    });
}

function getRecipeNote(title) {

    title = title.toLowerCase();

    if(title.includes("biryani")) {

        return "A flavorful Tamil-style biryani made with aromatic spices and rice.";

    }

    else if(title.includes("chicken")) {

        return "Spicy and delicious chicken recipe loved in Tamil kitchens.";

    }

    else if(title.includes("dosa")) {

        return "Traditional crispy dosa served with chutney and sambar.";

    }

    else {

        return "Traditional Tamil recipe prepared with authentic homemade flavors.";
    }
}

function saveRecipe(title, image, url, note) {

    let savedRecipes =
    JSON.parse(localStorage.getItem("recipes"))
    || [];

    savedRecipes.push({
        title,
        image,
        url,
        note
    });

    localStorage.setItem(
        "recipes",
        JSON.stringify(savedRecipes)
    );

    loadSavedRecipes();
}

function loadSavedRecipes() {

    let savedDiv =
    document.getElementById("savedRecipes");

    savedDiv.innerHTML = "";

    let recipes =
    JSON.parse(localStorage.getItem("recipes"))
    || [];

    recipes.forEach(recipe => {

        savedDiv.innerHTML += `

        <div class="video">

            <h3>${recipe.title}</h3>

            <img src="${recipe.image}">

            <p class="recipe-note">
            ${recipe.note}
            </p>

            <br>

            <a href="${recipe.url}"
            target="_blank">

            Watch Video

            </a>

        </div>

        `;
    });
}