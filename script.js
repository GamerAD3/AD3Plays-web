// ============================================
// AD3PLAYS - PURPLE EDITION
// READ-ONLY GAMING WEBSITE
// ============================================


// 1. GAME DATABASE

const games = [

    {
        id: "minecraft",
        name: "Minecraft",
        category: "Adventure",
        platform: "PC / Mobile / Console",
        developer: "Mojang Studios",
        release: "2011",
        rating: "9.5/10",
        icon: "⛏️",

        description:
            "Minecraft is an open-world sandbox game where players explore, build, craft and survive in a procedurally generated world.",

        gameplay:
            "Players collect resources, construct buildings, explore caves, fight hostile creatures and create their own adventures.",

        features: [
            "Open-world exploration",
            "Creative and Survival modes",
            "Crafting and building",
            "Multiplayer gameplay",
            "Different biomes and dimensions"
        ],

        strengths:
            "Creative freedom, exploration and almost unlimited possibilities.",

        challenges:
            "Survival can become challenging when exploring dangerous areas.",

        review:
            "Minecraft offers incredible freedom. The ability to build almost anything makes every world feel unique.",

        achievements: [
            "First Night Survived",
            "Master Builder",
            "Diamond Hunter"
        ]
    },


    {
        id: "clash-of-clans",
        name: "Clash of Clans",
        category: "Strategy",
        platform: "Android / iOS",
        developer: "Supercell",
        release: "2012",
        rating: "9/10",
        icon: "⚔️",

        description:
            "Clash of Clans is a strategy game focused on village development, army building and multiplayer battles.",

        gameplay:
            "Players construct villages, upgrade defenses, train troops and attack other villages to collect resources.",

        features: [
            "Village construction",
            "Clan wars",
            "Army training",
            "Base defense",
            "Hero upgrades"
        ],

        strengths:
            "Strategic depth, village customization and clan-based gameplay.",

        challenges:
            "Upgrades and progression can require patience.",

        review:
            "A highly engaging strategy game. Planning attacks and designing village defenses make it interesting.",

        achievements: [
            "Village Founder",
            "Clan Warrior",
            "Strategic Commander"
        ]
    },


    {
        id: "chess",
        name: "Chess",
        category: "Strategy",
        platform: "Online / Offline",
        developer: "Various",
        release: "Traditional board game",
        rating: "9.5/10",
        icon: "♟️",

        description:
            "Chess is a two-player strategy board game involving tactical decisions, planning and positional understanding.",

        gameplay:
            "Players move pieces across an 8x8 board with the objective of checkmating the opponent's king.",

        features: [
            "Two-player gameplay",
            "Opening strategies",
            "Tactical combinations",
            "Endgame techniques",
            "Online competitions"
        ],

        strengths:
            "Develops strategic thinking, patience and decision-making.",

        challenges:
            "Requires practice to understand advanced tactics and positions.",

        review:
            "Chess is simple to learn but incredibly difficult to master. Every match offers a new challenge.",

        achievements: [
            "Opening Explorer",
            "Tactical Thinker",
            "Endgame Specialist"
        ]
    },


    {
        id: "mini-militia",
        name: "Mini Militia",
        category: "Action",
        platform: "Android / iOS",
        developer: "Miniclip",
        release: "2011",
        rating: "8.5/10",
        icon: "🎯",

        description:
            "Mini Militia is a 2D multiplayer combat game featuring fast-paced battles and cartoon-style characters.",

        gameplay:
            "Players control soldiers equipped with weapons and jetpacks while fighting opponents across different maps.",

        features: [
            "Multiplayer combat",
            "Jetpack movement",
            "Different weapons",
            "Multiple maps",
            "Fast-paced battles"
        ],

        strengths:
            "Simple controls, exciting matches and entertaining multiplayer gameplay.",

        challenges:
            "Competitive matches require good movement and aiming skills.",

        review:
            "A fun action game that delivers exciting multiplayer battles and memorable matches.",

        achievements: [
            "Combat Specialist",
            "Jetpack Expert",
            "Battle Survivor"
        ]
    },


    {
        id: "swordigo",
        name: "Swordigo",
        category: "Adventure",
        platform: "Android / iOS",
        developer: "Touch Foo",
        release: "2012",
        rating: "8.5/10",
        icon: "🗡️",

        description:
            "Swordigo is an adventure platformer combining exploration, sword combat and fantasy elements.",

        gameplay:
            "Players explore different environments, defeat enemies, collect equipment and progress through a fantasy adventure.",

        features: [
            "Fantasy exploration",
            "Sword combat",
            "Magic abilities",
            "Character progression",
            "Challenging enemies"
        ],

        strengths:
            "Interesting exploration, enjoyable combat and classic adventure atmosphere.",

        challenges:
            "Some platforming sections and enemies require careful timing.",

        review:
            "Swordigo provides a memorable adventure experience with enjoyable exploration and satisfying combat.",

        achievements: [
            "Forest Explorer",
            "Monster Slayer",
            "Sword Master"
        ]
    },


    {
        id: "ninja-arashi",
        name: "Ninja Arashi",
        category: "Action",
        platform: "Android / iOS",
        developer: "Black Panther",
        release: "2017",
        rating: "8/10",
        icon: "🥷",

        description:
            "Ninja Arashi is an action platformer featuring ninja combat, traps and challenging environments.",

        gameplay:
            "Players control a ninja who must overcome obstacles, defeat enemies and navigate dangerous levels.",

        features: [
            "Ninja combat",
            "Platform challenges",
            "Dangerous traps",
            "Skill upgrades",
            "Multiple levels"
        ],

        strengths:
            "Atmospheric presentation, challenging levels and engaging gameplay.",

        challenges:
            "Precise timing and careful movement are essential.",

        review:
            "Ninja Arashi combines challenging platforming with an interesting ninja-themed adventure.",

        achievements: [
            "Shadow Walker",
            "Trap Master",
            "Silent Assassin"
        ]
    }

];


// 2. HTML ELEMENTS

const gamesGrid = document.getElementById("gamesGrid");

const searchInput = document.getElementById("searchInput");

const categoryButtons =
    document.querySelectorAll("[data-category]");


// 3. DISPLAY GAME CARDS

function displayGames(gameList) {

    if (!gamesGrid) return;

    gamesGrid.innerHTML = "";

    if (gameList.length === 0) {

        gamesGrid.innerHTML =
            "<p class='no-results'>No games found.</p>";

        return;
    }

    gameList.forEach(game => {

        const card = document.createElement("div");

        card.className = "game-card";

        card.innerHTML = `

            <div class="game-icon">
                ${game.icon}
            </div>

            <h3>${game.name}</h3>

            <p class="game-category">
                ${game.category}
            </p>

            <p>${game.description}</p>

            <div class="game-info">

                <span>⭐ ${game.rating}</span>

                <span>${game.platform}</span>

            </div>

            <button
                class="details-btn"
                data-game="${game.id}">
                Explore Game →
            </button>

        `;

        gamesGrid.appendChild(card);

    });

}


// 4. GAME DETAILS

function showGameDetails(gameId) {

    const game = games.find(
        item => item.id === gameId
    );

    if (!game) return;

    const modal = document.getElementById("gameModal");

    const modalContent =
        document.getElementById("modalContent");

    if (!modal || !modalContent) {

        console.error("Game details modal is missing.");

        return;
    }

    modalContent.innerHTML = `

        <div class="game-detail-page">

            <div class="detail-header">

                <span class="detail-icon">
                    ${game.icon}
                </span>

                <h2>${game.name}</h2>

                <p>${game.category} Game</p>

            </div>


            <section class="detail-section">

                <h3>About the Game</h3>

                <p>${game.description}</p>

            </section>


            <section class="detail-section">

                <h3>Game Information</h3>

                <p><strong>Developer:</strong>
                    ${game.developer}</p>

                <p><strong>Release:</strong>
                    ${game.release}</p>

                <p><strong>Platform:</strong>
                    ${game.platform}</p>

                <p><strong>AD3Plays Rating:</strong>
                    ⭐ ${game.rating}</p>

            </section>


            <section class="detail-section">

                <h3>Gameplay</h3>

                <p>${game.gameplay}</p>

            </section>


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
