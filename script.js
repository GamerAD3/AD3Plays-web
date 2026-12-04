/* ==========================================
   AD3PLAYS - COMPLETE GAME DATABASE
========================================== */

const games = [

    {
        id: "minecraft",
        name: "Minecraft",
        category: "Adventure",
        icon: "⛏️",
        developer: "Mojang Studios",
        type: "Sandbox / Survival",
        description: "Minecraft is a sandbox game focused on creativity, exploration, construction and survival.",
        gameplay: "Explore procedurally generated worlds, collect resources, craft tools, build structures and survive against hostile creatures.",
        features: ["Creative Mode", "Survival Mode", "Mining and Crafting", "Multiplayer", "Exploration", "Building"],
        pros: ["Almost unlimited creativity", "Interesting exploration", "Multiple ways to play"],
        cons: ["Can feel directionless", "Some activities require grinding"],
        playerOpinion: "Minecraft offers enormous freedom. Building, exploring and surviving make every world a different experience.",
        personalNote: "Add your favourite Minecraft world here.",
        status: "Not specified"
    },

    {
        id: "clash-of-clans",
        name: "Clash of Clans",
        category: "Strategy",
        icon: "🏰",
        developer: "Supercell",
        type: "Base Building / Strategy",
        description: "A strategy game where players construct villages, train armies and battle other players.",
        gameplay: "Collect resources, upgrade buildings, train troops, defend your village and participate in Clan Wars.",
        features: ["Village Building", "Clan Wars", "Army Training", "Hero Upgrades", "Base Defence"],
        pros: ["Long-term progression", "Strategic battles", "Clan activities"],
        cons: ["Upgrades take time", "Resource collection can become repetitive"],
        playerOpinion: "The combination of village development and attack planning makes this a satisfying strategy experience.",
        personalNote: "Add your Town Hall level here.",
        status: "Not specified"
    },

    {
        id: "chess",
        name: "Chess",
        category: "Strategy",
        icon: "♟️",
        developer: "Multiple publishers",
        type: "Board Game / Strategy",
        description: "A two-player strategy board game in which players aim to checkmate the opponent's king.",
        gameplay: "Move pieces according to their rules, plan attacks, defend positions and anticipate the opponent's moves.",
        features: ["Two-player Battles", "Opening Strategies", "Tactical Puzzles", "Checkmate", "Online Play"],
        pros: ["Deep strategic gameplay", "Encourages logical thinking", "Highly replayable"],
        cons: ["Steep learning curve", "Strong opponents can be challenging"],
        playerOpinion: "Easy to learn but extremely difficult to master. Every match offers a new challenge.",
        personalNote: "Add your chess rating here.",
        status: "Not specified"
    },

    {
        id: "mini-militia",
        name: "Mini Militia",
        category: "Shooter",
        icon: "🔫",
        developer: "Miniclip",
        type: "2D Multiplayer Shooter",
        description: "A fast-paced 2D combat game featuring cartoon soldiers, jetpacks and different weapons.",
        gameplay: "Fly using jetpacks, navigate maps and fight opponents using different weapons.",
        features: ["Jetpack Movement", "Multiplayer", "Weapons", "Multiple Maps", "2D Combat"],
        pros: ["Fast-paced matches", "Distinctive movement", "Easy controls"],
        cons: ["Matches can become chaotic", "Competitive balance varies"],
        playerOpinion: "The jetpack movement gives this shooter its distinctive personality.",
        personalNote: "Add your favourite weapon here.",
        status: "Not specified"
    },

    {
        id: "swordigo",
        name: "Swordigo",
        category: "Adventure",
        icon: "⚔️",
        developer: "Touch Foo",
        type: "Action / Platform Adventure",
        description: "A fantasy action-adventure game combining exploration, sword combat and platforming.",
        gameplay: "Travel through different environments, defeat enemies, discover equipment and improve your character.",
        features: ["Sword Combat", "Fantasy Worlds", "Exploration", "Equipment Upgrades", "Boss Battles"],
        pros: ["Enjoyable exploration", "Good progression", "Accessible combat"],
        cons: ["Some platforming sections are difficult", "Mostly linear progression"],
        playerOpinion: "A satisfying adventure with enjoyable exploration and character progression.",
        personalNote: "Add your favourite boss here.",
        status: "Not specified"
    },

    {
        id: "ninja-arashi",
        name: "Ninja Arashi",
        category: "Action",
        icon: "🥷",
        developer: "Black Panther",
        type: "Action Platformer",
        description: "A 2D ninja action game featuring dangerous environments, enemies and deadly traps.",
        gameplay: "Jump across platforms, use ninja abilities, fight enemies and overcome traps.",
        features: ["Ninja Combat", "Platforming", "Traps", "Different Environments", "Challenging Levels"],
        pros: ["Challenging gameplay", "Distinctive ninja theme", "Good action pacing"],
        cons: ["Some levels require repeated attempts", "Precision is important"],
        playerOpinion: "The traps and platforming challenges make the game engaging.",
        personalNote: "Add your favourite level here.",
        status: "Not specified"
    },

    {
        id: "ninja-arashi-2",
        name: "Ninja Arashi 2",
        category: "Action",
        icon: "🥷",
        developer: "Black Panther",
        type: "Action Platformer",
        description: "The sequel to Ninja Arashi, continuing its ninja adventure with additional stages and challenges.",
        gameplay: "Fight enemies, avoid traps, use ninja abilities and progress through dangerous stages.",
        features: ["Side-scrolling Action", "Ninja Abilities", "Character Upgrades", "Traps", "Boss Challenges"],
        pros: ["More ninja action", "Challenging stages", "Character progression"],
        cons: ["Demanding difficulty", "Some encounters require trial and error"],
        playerOpinion: "A good continuation of the original ninja adventure.",
        personalNote: "Add your experience here.",
        status: "Not specified"
    },

    {
        id: "ninja-rush-1",
        name: "Ninja Rush 1",
        category: "Action",
        icon: "🥷",
        developer: "To be verified",
        type: "Ninja Action",
        description: "The first Ninja Rush entry in your gaming collection.",
        gameplay: "Add the specific gameplay details of the version you played.",
        features: ["Ninja Theme", "Action Gameplay", "Challenges"],
        pros: ["Ninja-themed experience"],
        cons: ["Game-specific details need verification"],
        playerOpinion: "Sample opinion: A ninja-themed action game for players who enjoy fast-paced challenges.",
        personalNote: "Add your experience here.",
        status: "Not specified"
    },

    {
        id: "ninja-rush-2",
        name: "Ninja Rush 2",
        category: "Action",
        icon: "🥷",
        developer: "To be verified",
        type: "Ninja Action",
        description: "The second Ninja Rush entry in your collection.",
        gameplay: "Add the gameplay details of the specific version you played.",
        features: ["Ninja Theme", "Action Gameplay", "Challenges"],
        pros: ["Ninja-themed experience"],
        cons: ["Game-specific details need verification"],
        playerOpinion: "Sample opinion: A continuation of the Ninja Rush collection.",
        personalNote: "Add your experience here.",
        status: "Not specified"
    },

    {
        id: "ninja-rush-3",
        name: "Ninja Rush 3",
        category: "Action",
        icon: "🥷",
        developer: "To be verified",
        type: "Ninja Action",
        description: "The third Ninja Rush entry in your collection.",
        gameplay: "Add the gameplay details of the specific version you played.",
        features: ["Ninja Theme", "Action Gameplay", "Challenges"],
        pros: ["Ninja-themed experience"],
        cons: ["Game-specific details need verification"],
        playerOpinion: "Sample opinion: Another entry in the Ninja Rush collection.",
        personalNote: "Add your experience here.",
        status: "Not specified"
    },

    {
        id: "eight-ball-pool",
        name: "8 Ball Pool",
        category: "Sports",
        icon: "🎱",
        developer: "Miniclip",
        type: "Billiards",
        description: "A digital billiards game based on traditional eight-ball pool.",
        gameplay: "Aim your cue, control shot power and pocket your assigned balls before legally sinking the eight ball.",
        features: ["Online Multiplayer", "Tournaments", "Cue Customisation", "Different Tables"],
        pros: ["Easy to understand", "Competitive multiplayer", "Short matches"],
        cons: ["Precision takes practice", "Online competition can be demanding"],
        playerOpinion: "Positioning the cue ball and planning the next shot are just as important as pocketing balls.",
        personalNote: "Add your highest level here.",
        status: "Not specified"
    },

    {
        id: "horrorfield",
        name: "Horrorfield",
        category: "Horror",
        icon: "👻",
        developer: "Skytec Games",
        type: "Multiplayer Horror",
        description: "An asymmetric multiplayer horror game featuring survivors and a dangerous killer.",
        gameplay: "Depending on your role, survive and escape or hunt down the other players.",
        features: ["Asymmetric Multiplayer", "Survival", "Stealth", "Different Roles", "Horror Atmosphere"],
        pros: ["Different character roles", "Suspenseful atmosphere", "Teamwork"],
        cons: ["Matchmaking can affect games", "Repeated matches may feel familiar"],
        playerOpinion: "Playing as a survivor and playing as the killer offer different experiences.",
        personalNote: "Add your favourite character here.",
        status: "Not specified"
    },

    {
        id: "subway-surfers",
        name: "Subway Surfers",
        category: "Casual",
        icon: "🚆",
        developer: "SYBO",
        type: "Endless Runner",
        description: "An endless-running game where players escape a pursuing inspector while navigating railway tracks.",
        gameplay: "Swipe to change lanes, jump over obstacles, slide beneath barriers and collect coins.",
        features: ["Endless Running", "Coin Collection", "Hoverboards", "Power-ups", "Character Collection"],
        pros: ["Simple controls", "Fast-paced gameplay", "Highly replayable"],
        cons: ["Runs can become repetitive", "High scores require practice"],
        playerOpinion: "An easy game to start but increasingly challenging as the run continues.",
        personalNote: "Personal high score: NOT ENTERED YET.",
        status: "High score not entered"
    },

    {
        id: "payback-2",
        name: "Payback 2",
        category: "Action",
        icon: "🚗",
        developer: "Apex Designs",
        type: "Action / Vehicle Combat",
        description: "An action game featuring vehicle battles, races, gang fights and different missions.",
        gameplay: "Drive vehicles, participate in combat events, complete objectives and explore different event environments.",
        features: ["Campaign", "Vehicle Battles", "Racing", "Gang Battles", "Custom Events"],
        pros: ["Variety of events", "Fast-paced action", "Different gameplay modes"],
        cons: ["Some events feel chaotic", "Controls take practice"],
        playerOpinion: "The variety of events makes Payback 2 entertaining and keeps gameplay interesting.",
        personalNote: "I have completed this game. Add your favourite mission here.",
        status: "COMPLETED"
    },

    {
        id: "project-igi",
        name: "Project IGI",
        category: "Shooter",
        icon: "🎯",
        developer: "Innerloop Studios",
        type: "Tactical / Stealth Shooter",
        description: "Project IGI: I'm Going In is a first-person tactical shooter involving military-style missions.",
        gameplay: "Infiltrate mission environments, gather intelligence, observe enemy positions and complete objectives.",
        features: ["First-person Gameplay", "Stealth", "Mission Campaign", "Military Equipment", "Large Environments"],
        pros: ["Memorable missions", "Tactical gameplay", "Atmospheric environments"],
        cons: ["Older graphics and controls", "Some missions are unforgiving"],
        playerOpinion: "The game rewards observation and planning rather than rushing into every encounter.",
        personalNote: "Add your favourite mission here.",
        status: "Not specified"
    },

    {
        id: "virtua-cop-2",
        name: "Virtua Cop 2",
        category: "Shooter",
        icon: "🔫",
        developer: "Sega",
        type: "Arcade Rail Shooter",
        description: "A classic arcade light-gun shooter featuring guided movement and fast target shooting.",
        gameplay: "Follow a predetermined route, aim at targets, react quickly and progress through different stages.",
        features: ["Arcade Shooting", "Multiple Stages", "Quick Reactions", "Boss Encounters"],
        pros: ["Simple arcade gameplay", "Quick action", "Classic presentation"],
        cons: ["Limited movement freedom", "Older arcade design"],
        playerOpinion: "A straightforward arcade shooter with an emphasis on aiming and reaction time.",
        personalNote: "Add your favourite stage here.",
        status: "Not specified"
    },

    {
        id: "gta",
        name: "Grand Theft Auto",
        category: "Action",
        icon: "🚘",
        developer: "Rockstar Games",
        type: "Open-World Action",
        description: "The Grand Theft Auto series features open-world environments, story missions, vehicles and exploration.",
        gameplay: "Explore cities, drive vehicles, complete missions and participate in different activities. Exact features depend on the instalment.",
        features: ["Open World", "Story Missions", "Vehicles", "Exploration", "Side Activities"],
        pros: ["Large environments", "Varied missions", "Freedom to explore"],
        cons: ["Features vary between instalments", "Some missions can be challenging"],
        playerOpinion: "The freedom to explore beyond the main storyline is one of the series' biggest attractions.",
        personalNote: "Specify which GTA instalment you played.",
        status: "Specific title not specified"
    },

    {
        id: "rebel-inc",
        name: "Rebel Inc.",
        category: "Strategy",
        icon: "🌍",
        developer: "Ndemic Creations",
        type: "Strategy Simulation",
        description: "A strategy simulation about stabilising a region after conflict by balancing civilian needs, governance and security.",
        gameplay: "Invest in initiatives, improve infrastructure, manage public support and deploy security forces while responding to instability.",
        features: ["Regional Stabilisation", "Governance", "Military Strategy", "Infrastructure", "Multiple Scenarios"],
        pros: ["Interesting strategic decisions", "Multiple systems to manage", "Replayability"],
        cons: ["Complex balancing", "Can be challenging for beginners"],
        playerOpinion: "The challenge of balancing security and civilian support makes this a distinctive strategy game.",
        personalNote: "Add your favourite scenario here.",
        status: "Not specified"
    },

    {
        id: "viking-rise",
        name: "Viking Rise: Valhalla",
        category: "Strategy",
        icon: "⚔️",
        developer: "IGG",
        type: "Strategy / Base Building",
        description: "A Viking-themed strategy game involving settlement development, resource management and battles.",
        gameplay: "Develop settlements, gather resources, recruit heroes and build military strength.",
        features: ["Viking Theme", "Settlement Building", "Heroes", "Resource Management", "Battles"],
        pros: ["Distinctive theme", "Strategic progression", "Settlement development"],
        cons: ["Progression can require time", "Multiple systems to manage"],
        playerOpinion: "The Viking setting and settlement-building systems provide an interesting strategy experience.",
        personalNote: "Add your favourite hero here.",
        status: "Not specified"
    },

    {
        id: "roblox",
        name: "Roblox",
        category: "Casual",
        icon: "🧱",
        developer: "Roblox Corporation",
        type: "Gaming Platform",
        description: "Roblox is an online platform containing experiences created by users. It offers many different genres rather than one single game.",
        gameplay: "Explore user-created experiences involving adventure, simulation, racing, role-playing, obstacle courses and more.",
        features: ["User-Created Experiences", "Multiplayer", "Avatar Customisation", "Different Genres", "Social Features"],
        pros: ["Huge variety", "Creative possibilities", "Social gameplay"],
        cons: ["Experience quality varies", "Some experiences include in-app purchases"],
        playerOpinion: "Roblox stands out because every experience can offer a completely different type of gameplay.",
        personalNote: "Add your favourite Roblox experiences here.",
        status: "Not specified"
    }

];


/* ==========================================
   ELEMENT REFERENCES
========================================== */

const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".filter-btn");

const reviewsGrid = document.getElementById("reviewsGrid");
const achievementsGrid = document.getElementById("achievementsGrid");

const gameModal = document.getElementById("gameModal");
const gameDetails = document.getElementById("gameDetails");
const closeGameButton = document.getElementById("closeGameButton");

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");


/* ==========================================
   GAME CARDS
========================================== */

let activeCategory = "all";
let searchText = "";

function displayGames() {

    const filteredGames = games.filter(game => {

        const matchesCategory =
            activeCategory === "all" ||
            game.category.toLowerCase() === activeCategory.toLowerCase();

        const searchableText = (
            game.name + " " +
            game.category + " " +
            game.description + " " +
            game.type
        ).toLowerCase();

        const matchesSearch =
            searchableText.includes(searchText);

        return matchesCategory && matchesSearch;

    });

    if (!filteredGames.length) {

        gamesGrid.innerHTML = `
            <p class="no-games">
                No games found. Try another search.
            </p>
        `;

        return;

    }

    gamesGrid.innerHTML = filteredGames.map(game => `

        <article class="game-card" data-game="${game.id}">

            <div class="game-card-top">
                ${game.icon}
            </div>

            <div class="game-card-content">

                <h3>${game.name}</h3>

                <p>${game.type}</p>

                <span class="game-category">
                    ${game.category}
                </span>

                ${game.status === "COMPLETED"
                    ? `<span class="game-badge">✓ COMPLETED</span>`
                    : ""}

            </div>

        </article>

    `).join("");

}


/* ==========================================
   GAME DETAILS POPUP
===================================*/
function openGameDetails(gameId) {

    const game = games.find(item => item.id === gameId);

    if (!game) return;

    gameDetails.innerHTML = `

        <div class="detail-header">

            <div class="detail-icon">${game.icon}</div>

            <h2>${game.name}</h2>

            <p>${game.description}</p>

        </div>


        <section class="detail-section">

            <h3>About the Game</h3>

            <p>${game.description}</p>

        </section>


        <section class="detail-section">

            <h3>Gameplay</h3>

            <p>${game.gameplay}</p>

        </section>


        <section class="detail-section">

            <h3>Main Features</h3>

            <ul>
                ${game.features.map(item => `<li>${item}</li>`).join("")}
            </ul>

        </section>


        <section class="detail-section">

            <h3>Game Information</h3>

            <div class="detail-meta">

                <div class="meta-box">
                    <strong>DEVELOPER</strong>
                    <span>${game.developer}</span>
                </div>

                <div class="meta-box">
                    <strong>GENRE</strong>
                    <span>${game.category}</span>
                </div>

                <div class="meta-box">
                    <strong>GAME TYPE</strong>
                    <span>${game.type}</span>
                </div>

                <div class="meta-box">
                    <strong>STATUS</strong>
                    <span>${game.status}</span>
                </div>

            </div>

        </section>


        <section class="detail-section">

            <h3>Strengths</h3>

            <ul>
                ${game.pros.map(item => `<li>${item}</li>`).join("")}
            </ul>

        </section>


        <section class="detail-section">

            <h3>Challenges</h3>

            <ul>
                ${game.cons.map(item => `<li>${item}</li>`).join("")}
            </ul>

        </section>


        <section class="detail-section">

            <h3>Sample Player Opinion</h3>

            <span class="sample-label">SAMPLE OPINION</span>

            <p>${game.playerOpinion}</p>

        </section>


        <section class="detail-section">

            <h3>Personal Notes</h3>

            <p>${game.personalNote}</p>

        </section>

    `;

    gameModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


/*

=========================================
   CLOSE POPUP
========================================== */

function closeGameDetails() {

    gameModal.classList.remove("show");

    document.body.style.overflow = "";

}

closeGameButton.addEventListener("click", closeGameDetails);

gameModal.addEventListener("click", function(event) {

    if (event.target === gameModal) {
        closeGameDetails();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeGameDetails();
    }

});


/* ==========================================
   GAME CARD CLICK
========================================== */

gamesGrid.addEventListener("click", function(event) {

    const card = event.target.closest(".game-card");

    if (!card) return;

    openGameDetails(card.dataset.game);

});


/* ==========================================
   SEARCH
========================================== */

searchInput.addEventListener("input", function() {

    searchText = this.value.toLowerCase().trim();

    displayGames();

});


/* ==========================================
   CATEGORY FILTERS
========================================== */

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        activeCategory = this.dataset.category.toLowerCase();

        categoryButtons.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        displayGames();

    });

});


/* ==========================================
   REVIEWS
========================================== */

function displayReviews() {

    const selectedReviews = [
        games.find(game => game.id === "minecraft"),
        games.find(game => game.id === "payback-2"),
        games.find(game => game.id === "subway-surfers"),
        games.find(game => game.id === "project-igi"),
        games.find(game => game.id === "chess"),
        games.find(game => game.id === "ninja-arashi")
    ];

    reviewsGrid.innerHTML = selectedReviews.map((game, index) => `

        <article class="review-card">

            <h3>${game.icon} ${game.name}</h3>

            <span class="sample-label">SAMPLE REVIEW</span>

            <p>${game.playerOpinion}</p>

            <div class="review-rating">
                ${["9/10", "8.5/10", "8/10", "8.5/10", "9/10", "8/10"][index]}
            </div>

        </article>

    `).join("");

}


/* ==========================================
   ACHIEVEMENTS
========================================== */

function displayAchievements() {

    achievementsGrid.innerHTML = `

        <article class="achievement-card">

            <div class="achievement-icon">🏆</div>

            <h3>Payback 2 Completed</h3>

            <p>Game completion confirmed.</p>

        </article>


        <article class="achievement-card">

            <div class="achievement-icon">🚆</div>

            <h3>Subway Surfers Record</h3>

            <p>Personal high score: Not entered yet.</p>

        </article>


        <article class="achievement-card">

            <div class="achievement-icon">🎮</div>

            <h3>Gaming Collection</h3>

            <p>${games.length} games currently listed in AD3Plays.</p>

        </article>

    `;

}
/* ==========================================
   MOBILE NAVIGATION
========================================== */

menuButton.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("active");

    menuButton.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuButton.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


/* ==========================================
   SCROLL COLOUR TRANSITION
   RED → PINK → MAGENTA → VIOLET → PURPLE
========================================== */

const root = document.documentElement;

const colourStops = [
    [255, 53, 77],
    [255, 62, 138],
    [217, 70, 239],
    [168, 85, 247],
    [124, 58, 237]
];

function updateThemeOnScroll() {

    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = maxScroll > 0
        ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
        : 0;

    const scaledProgress = progress * (colourStops.length - 1);

    const index = Math.floor(scaledProgress);

    const fraction = scaledProgress - index;

    const first = colourStops[index];

    const second = colourStops[Math.min(index + 1, colourStops.length - 1)];

    const rgb = first.map((value, i) =>
        Math.round(value + (second[i] - value) * fraction)
    );

    const accent = `rgb(${rgb.join(",")})`;

    const light = `rgb(${rgb.map(value =>
        Math.min(255, Math.round(value + (255 - value) * 0.35))
    ).join(",")})`;

    root.style.setProperty("--accent", accent);

    root.style.setProperty("--accent-light", light);

}

window.addEventListener("scroll", updateThemeOnScroll);

window.addEventListener("resize", updateThemeOnScroll);


/* ==========================================
   INITIALIZE WEBSITE
========================================== */

displayGames();

displayReviews();

displayAchievements();

updateThemeOnScroll();

console.log("AD3Plays loaded successfully!");
