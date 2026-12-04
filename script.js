// ==========================================
// AD3PLAYS - GAMING COLLECTION
// ==========================================

const games = [

    {
        id: "minecraft",
        name: "Minecraft",
        category: "Adventure",
        icon: "⛏️",
        developer: "Mojang Studios",
        description: "A sandbox game built around exploration, creativity and survival.",
        gameplay: "Explore procedurally generated worlds, collect resources, craft items, build structures and survive against hostile creatures.",
        features: [
            "Survival Mode",
            "Creative Mode",
            "Exploration",
            "Crafting and Building",
            "Multiplayer"
        ]
    },

    {
        id: "clash-of-clans",
        name: "Clash of Clans",
        category: "Strategy",
        icon: "⚔️",
        developer: "Supercell",
        description: "A mobile strategy game centred on building villages and attacking opponents.",
        gameplay: "Build and upgrade your village, train troops, defend your base and participate in clan-based battles.",
        features: [
            "Village Building",
            "Army Training",
            "Clan Wars",
            "Base Defence",
            "Resource Management"
        ]
    },

    {
        id: "chess",
        name: "Chess",
        category: "Strategy",
        icon: "♟️",
        developer: "Various",
        description: "A two-player strategy board game involving planning, tactics and decision-making.",
        gameplay: "Move pieces according to their rules, control the board, protect your king and aim to checkmate your opponent.",
        features: [
            "Strategic Planning",
            "Opening Theory",
            "Tactical Combinations",
            "Endgame Strategy",
            "Two-player Gameplay"
        ]
    },

    {
        id: "mini-militia",
        name: "Mini Militia",
        category: "Action",
        icon: "🔫",
        developer: "Miniclip",
        description: "A 2D multiplayer combat game featuring cartoon-style battles.",
        gameplay: "Control your character, use different weapons, fly with a jetpack and compete in multiplayer combat.",
        features: [
            "2D Combat",
            "Jetpack Movement",
            "Multiple Weapons",
            "Multiplayer Battles",
            "Different Maps"
        ]
    },

    {
        id: "swordigo",
        name: "Swordigo",
        category: "Adventure",
        icon: "🗡️",
        developer: "Touch Foo",
        description: "A side-scrolling action-adventure game with platforming and role-playing elements.",
        gameplay: "Explore environments, fight enemies, discover weapons and magic, and progress through an adventure.",
        features: [
            "Platforming",
            "Sword Combat",
            "Magic Abilities",
            "Exploration",
            "Character Progression"
        ]
    },

    {
        id: "ninja-arashi",
        name: "Ninja Arashi",
        category: "Action",
        icon: "🥷",
        developer: "Black Panther",
        description: "A side-scrolling action platformer featuring a ninja protagonist.",
        gameplay: "Navigate challenging levels, avoid traps, defeat enemies and use ninja abilities to progress.",
        features: [
            "Platforming Challenges",
            "Ninja Combat",
            "Traps and Obstacles",
            "Stealth Elements",
            "Level Progression"
        ]
    }

];


// ==========================================
// HTML ELEMENTS
// ==========================================

const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("searchInput");
const gameModal = document.getElementById("gameModal");
const modalContent = document.getElementById("modalContent");


// ==========================================
// DISPLAY ALL GAMES
// ==========================================

function displayGames(gameList) {

    if (!gamesGrid) return;

    if (gameList.length === 0) {

        gamesGrid.innerHTML = `
            <p class="loading-message">
                No games found. Try another search.
            </p>
        `;

        return;
    }

    gamesGrid.innerHTML = gameList.map(game => `

        <article class="game-card">

            <div class="game-icon">
                ${game.icon}
            </div>

            <div class="game-info">

                <span class="game-category">
                    ${game.category}
                </span>

                <h3>${game.name}</h3>

                <p>${game.description}</p>

                <button
                    class="details-btn"
                    data-game-id="${game.id}">
                    EXPLORE GAME →
                </button>

            </div>

        </article>

    `).join("");

}


// ==========================================
// OPEN GAME DETAILS
// ==========================================

function showGameDetails(gameId) {

    const game = games.find(item => item.id === gameId);

    if (!game || !gameModal || !modalContent) return;

    modalContent.innerHTML = `

        <div class="game-detail-page">

            <button
                class="close-detail-btn"
                id="closeGameButton"
                aria-label="Close details">
                ×
            </button>

            <div class="detail-header">

                <div class="detail-icon">
                    ${game.icon}
                </div>

                <span class="game-category">
                    ${game.category}
                </span>

                <h2>${game.name}</h2>

                <p>${game.description}</p>

            </div>

            <div class="detail-section">

                <h3>About the Game</h3>

                <p>${game.description}</p>

            </div>

            <div class="detail-section">

                <h3>Game Information</h3>

                <p><strong>Developer:</strong> ${game.developer}</p>

                <p><strong>Genre:</strong> ${game.category}</p>

            </div>

            <div class="detail-section">

                <h3>Gameplay</h3>

                <p>${game.gameplay}</p>

            </div>

            <div class="detail-section">

                <h3>Main Features</h3>

                <ul>
                    ${game.features.map(feature =>
                        `<li>${feature}</li>`
                    ).join("")}
                </ul>

            </div>

        </div>

    `;

    gameModal.style.display = "flex";

    document.body.style.overflow = "hidden";

}


// ==========================================
// CLOSE GAME DETAILS
// ==========================================

function closeGameDetails() {

    if (!gameModal) return;

    gameModal.style.display = "none";

    document.body.style.overflow = "";

}


// ==========================================
// GAME CARD CLICK EVENTS
// ==========================================

if (gamesGrid) {

    gamesGrid.addEventListener("click", function(event) {

        const button = event.target.closest("[data-game-id]");

        if (!button) return;

        showGameDetails(button.dataset.gameId);

    });

}


// ==========================================
// CLOSE BUTTON
// ==========================================

if (modalContent) {

    modalContent.addEventListener("click", function(event) {

        if (event.target.closest("#closeGameButton")) {
            closeGameDetails();
        }

    });

}


// CLOSE WHEN CLICKING OUTSIDE POPUP

if (gameModal) {

    gameModal.addEventListener("click", function(event) {

        if (event.target === gameModal) {
            closeGameDetails();
        }

    });

}


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeGameDetails();
    }

});


// ==========================================
// SEARCH GAMES
// ==========================================

if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchText = searchInput.value.toLowerCase().trim();

        const filteredGames = games.filter(game => {

            return (
                game.name.toLowerCase().includes(searchText) ||
                game.category.toLowerCase().includes(searchText) ||
                game.description.toLowerCase().includes(searchText)
            );

        });

        displayGames(filteredGames);

    });

}


// ==========================================
// CATEGORY FILTERS
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        if (searchInput) {
            searchInput.value = "";
        }

        const filteredGames = category === "all"
            ? games
            : games.filter(game => game.category === category);

        displayGames(filteredGames);

    });

});


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function() {

        navLinks.classList.toggle("active");

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

        });

    });

}


// ==========================================
// INITIALISE WEBSITE
// ==========================================

// Display every game immediately.

displayGames(games);

            <section class="detail-section">

                <h3>Main Features</h3>

                <ul>
                    ${game.features.map(feature =>
                        `<li>${feature}</li>`
                    ).join("")}
                </ul>

            </section>


            <section class="detail-section">

                <h3>Strengths</h3>

                <p>${game.strengths}</p>

            </section>


            <section class="detail-section">

                <h3>Challenges</h3>

                <p>${game.challenges}</p>

            </section>


            <section class="detail-section">

                <h3>AD3Plays Review</h3>

                <p>${game.review}</p>

            </section>


            <section class="detail-section">

                <h3>Sample Achievements</h3>

                <ul>
                    ${game.achievements.map(achievement =>
                        `<li>🏆 ${achievement}</li>`
                    ).join("")}
                </ul>

            </section>


            <button
                class="close-detail-btn"
                onclick="closeGameDetails()">

                Close Details

            </button>

        </div>

    `;

    modal.style.display = "flex";

}


// 5. CLOSE GAME DETAILS

function closeGameDetails() {

    const modal = document.getElementById("gameModal");

    if (modal) {

        modal.style.display = "none";

    }

}


// 6. GAME CARD CLICK EVENTS

if (gamesGrid) {

    gamesGrid.addEventListener("click", function(event) {

        const button = event.target.closest(".details-btn");

        if (!button) return;

        showGameDetails(button.dataset.game);

    });

}


// 7. SEARCH FUNCTIONALITY

if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchText =
            this.value.toLowerCase().trim();

        const filteredGames = games.filter(game => {

            return (

                game.name.toLowerCase().includes(searchText) ||

                game.category.toLowerCase().includes(searchText) ||

                game.description.toLowerCase().includes(searchText)

            );

        });

        displayGames(filteredGames);

    });

}


// 8. CATEGORY FILTERS

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        const category = this.dataset.category;

        let filteredGames;

        if (category === "All") {

            filteredGames = games;

        } else {

            filteredGames = games.filter(game =>
                game.category === category
            );

        }

        displayGames(filteredGames);

        // Active button styling

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        // Reset search

        if (searchInput) {
            searchInput.value = "";
        }

    });

});


// 9. MOBILE NAVIGATION

const menuButton =
    document.getElementById("menuButton");

const navLinks =
    document.getElementById("navLinks");


if (menuButton && navLinks) {

    menuButton.addEventListener("click", function() {

        navLinks.classList.toggle("active");

    });

}


// Close mobile navigation after selecting a link

if (navLinks) {

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

        });

    });

}


// 10. MODAL OUTSIDE CLICK

document.addEventListener("click", function(event) {

    const modal = document.getElementById("gameModal");

    if (modal && event.target === modal) {

        closeGameDetails();

    }

});


// 11. WEBSITE STATISTICS

function updateStatistics() {

    const gameCount =
        document.getElementById("gameCount");

    const reviewCount =
        document.getElementById("reviewCount");

    const achievementCount =
        document.getElementById("achievementCount");


    if (gameCount) {

        gameCount.textContent = games.length;

    }

    if (reviewCount) {

        reviewCount.textContent = games.length;

    }

    if (achievementCount) {

        const totalAchievements = games.reduce(
            (total, game) =>
                total + game.achievements.length,
            0
        );

        achievementCount.textContent =
            totalAchievements;

    }

}


// 12. INITIALIZE WEBSITE

displayGames(games);

updateStatistics();

console.log(
    "AD3Plays Purple Edition loaded successfully!"
);
// ==========================================
// SCROLL-BASED COLOUR TRANSITION
// ==========================================

const root = document.documentElement;

function updateThemeOnScroll() {

    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = maxScroll > 0
        ? window.scrollY / maxScroll
        : 0;

    // Red -> Magenta -> Violet -> Purple

    const hue = 355 + (progress * 65);

    root.style.setProperty(
        "--accent",
        `hsl(${hue}, 100%, 62%)`
    );

    root.style.setProperty(
        "--accent-light",
        `hsl(${hue}, 100%, 78%)`
    );

}

window.addEventListener("scroll", updateThemeOnScroll);

updateThemeOnScroll();
