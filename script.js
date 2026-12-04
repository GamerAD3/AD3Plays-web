// ==========================================
// AD3PLAYS - MAIN JAVASCRIPT
// ==========================================

// 1. GAME DATABASE
const games = [
    {
        name: "Minecraft",
        category: "Adventure",
        platform: "PC / Mobile",
        rating: "9.5/10",
        description: "An open-world sandbox game where you can explore, build, craft and survive.",
        icon: "⛏️",
        status: "Played"
    },
    {
        name: "Clash of Clans",
        category: "Strategy",
        platform: "Mobile",
        rating: "9/10",
        description: "Build your village, train troops, create clans and fight exciting battles.",
        icon: "⚔️",
        status: "Played"
    },
    {
        name: "Chess",
        category: "Board",
        platform: "Online / Offline",
        rating: "9/10",
        description: "A strategic board game that tests planning, patience and intelligence.",
        icon: "♟️",
        status: "Played"
    },
    {
        name: "Mini Militia",
        category: "Action",
        platform: "Mobile",
        rating: "8.5/10",
        description: "A multiplayer combat game featuring exciting battles and different weapons.",
        icon: "🔫",
        status: "Played"
    },
    {
        name: "Swordigo",
        category: "Adventure",
        platform: "Mobile",
        rating: "8.5/10",
        description: "Explore mysterious worlds, fight monsters and discover magical weapons.",
        icon: "🗡️",
        status: "Played"
    },
    {
        name: "Ninja Arashi",
        category: "Action",
        platform: "Mobile",
        rating: "8/10",
        description: "An action platformer featuring ninja combat, traps and challenging levels.",
        icon: "🥷",
        status: "Played"
    }
];


// 2. SELECT HTML ELEMENTS
const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll("[data-category]");


// 3. DISPLAY GAMES
function displayGames(gameList) {

    if (!gamesGrid) return;

    gamesGrid.innerHTML = "";

    if (gameList.length === 0) {
        gamesGrid.innerHTML = "<p>No games found.</p>";
        return;
    }

    gameList.forEach((game, index) => {

        const card = document.createElement("div");
        card.className = "game-card";

        card.innerHTML = `
            <div class="game-icon">${game.icon}</div>

            <h3>${game.name}</h3>

            <p class="game-category">${game.category}</p>

            <p>${game.description}</p>

            <div class="game-info">
                <span>⭐ ${game.rating}</span>
                <span>${game.platform}</span>
            </div>

            <button class="details-btn" data-index="${games.indexOf(game)}">
                View Details
            </button>
        `;

        gamesGrid.appendChild(card);
    });

    // Add click events to detail buttons
    document.querySelectorAll(".details-btn").forEach(button => {

        button.addEventListener("click", function () {

            const index = Number(this.dataset.index);

            showGameDetails(games[index]);

        });

    });
}


// 4. SEARCH GAMES
if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = this.value.toLowerCase();

        const filteredGames = games.filter(game => {

            return (
                game.name.toLowerCase().includes(searchText) ||
                game.category.toLowerCase().includes(searchText)
            );

        });

        displayGames(filteredGames);

    });

}


// 5. CATEGORY FILTERS
categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.category;

        if (category === "All") {
            displayGames(games);
        } else {
            const filteredGames = games.filter(game =>
                game.category === category
            );

            displayGames(filteredGames);
        }

    });

});


// 6. GAME DETAILS POPUP
function showGameDetails(game) {

    const modal = document.getElementById("gameModal");
    const modalContent = document.getElementById("modalContent");

    if (!modal || !modalContent) {
        alert(
            game.name + "\n\n" +
            game.description + "\n\n" +
            "Category: " + game.category + "\n" +
            "Platform: " + game.platform + "\n" +
            "Rating: " + game.rating
        );
        return;
    }

    modalContent.innerHTML = `
        <h2>${game.icon} ${game.name}</h2>

        <p>${game.description}</p>

        <p><strong>Category:</strong> ${game.category}</p>

        <p><strong>Platform:</strong> ${game.platform}</p>

        <p><strong>Rating:</strong> ${game.rating}</p>

        <button onclick="closeGameDetails()">Close</button>
    `;

    modal.style.display = "flex";
}


function closeGameDetails() {

    const modal = document.getElementById("gameModal");

    if (modal) {
        modal.style.display = "none";
    }

}


// Close popup when clicking outside it
document.addEventListener("click", function (event) {

    const modal = document.getElementById("gameModal");

    if (modal && event.target === modal) {
        closeGameDetails();
    }

});


// 7. ACHIEVEMENTS
const achievementForm = document.getElementById("achievementForm");
const achievementList = document.getElementById("achievementList");

let achievements = JSON.parse(
    localStorage.getItem("ad3Achievements")
) || [];


function displayAchievements() {

    if (!achievementList) return;

    achievementList.innerHTML = "";

    achievements.forEach(achievement => {

        const item = document.createElement("div");

        item.className = "achievement-item";

        const title = document.createElement("h3");
        title.textContent = "🏆 " + achievement;

        item.appendChild(title);
        achievementList.appendChild(item);

    });

}


if (achievementForm) {

    achievementForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const input = document.getElementById("achievementInput");

        if (!input || input.value.trim() === "") return;

        achievements.push(input.value.trim());

        localStorage.setItem(
            "ad3Achievements",
            JSON.stringify(achievements)
        );

        input.value = "";

        displayAchievements();

    });

}


// 8. REVIEWS
const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");

let reviews = JSON.parse(
    localStorage.getItem("ad3Reviews")
) || [];


function displayReviews() {

    if (!reviewList) return;

    reviewList.innerHTML = "";

    reviews.forEach(review => {

        const item = document.createElement("div");

        item.className = "review-card";

        const heading = document.createElement("h3");
        heading.textContent = "🎮 " + review.game;

        const paragraph = document.createElement("p");
        paragraph.textContent = review.text;

        item.appendChild(heading);
        item.appendChild(paragraph);

        reviewList.appendChild(item);

    });

}


if (reviewForm) {

    reviewForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const gameInput = document.getElementById("reviewGame");
        const textInput = document.getElementById("reviewText");

        if (
            !gameInput ||
            !textInput ||
            gameInput.value.trim() === "" ||
            textInput.value.trim() === ""
        ) {
            return;
        }

        reviews.push({
            game: gameInput.value.trim(),
            text: textInput.value.trim()
        });

        localStorage.setItem(
            "ad3Reviews",
            JSON.stringify(reviews)
        );

        gameInput.value = "";
        textInput.value = "";

        displayReviews();

    });

}


// 9. MOBILE NAVIGATION
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}


// 10. UPDATE STATISTICS
function updateStatistics() {

    const gameCount = document.getElementById("gameCount");
    const reviewCount = document.getElementById("reviewCount");
    const achievementCount = document.getElementById("achievementCount");

    if (gameCount) {
        gameCount.textContent = games.length;
    }

    if (reviewCount) {
        reviewCount.textContent = reviews.length;
    }

    if (achievementCount) {
        achievementCount.textContent = achievements.length;
    }

}


// 11. INITIALIZE WEBSITE
displayGames(games);
displayAchievements();
displayReviews();
updateStatistics();

console.log("AD3Plays JavaScript loaded successfully!");
