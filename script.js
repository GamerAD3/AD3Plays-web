/* ==========================================
   AD3PLAYS - GAME DATABASE
========================================== */
alert("AD3Plays JavaScript is working!");
const games = [

    {
        id: "minecraft",
        name: "Minecraft",
        category: "Adventure",
        icon: "⛏️",
        developer: "Mojang Studios",
        type: "Sandbox / Survival",
        description:
            "Minecraft is a sandbox game focused on building, exploration, creativity and survival. Players explore procedurally generated worlds, collect resources, craft equipment and construct almost anything they can imagine.",
        gameplay:
            "Players explore different biomes, mine resources, craft tools, build structures and encounter creatures. Survival mode requires managing health and hunger, while Creative mode provides unlimited resources for building.",
        features: [
            "Creative and Survival modes",
            "Procedurally generated worlds",
            "Mining and crafting",
            "Building and construction",
            "Multiplayer gameplay",
            "Exploration and adventure"
        ],
        playerOpinion:
            "Minecraft is an incredibly flexible game. Its biggest strength is freedom: you can spend hours building, exploring caves, surviving or simply creating your own world.",
        pros: [
            "Almost unlimited creative possibilities",
            "Interesting exploration",
            "Many ways to play"
        ],
        cons: [
            "Can feel directionless without personal goals",
            "Some activities require considerable grinding"
        ],
        personalNote: "Add your favourite Minecraft world or achievement here.",
        status: "Not specified"
    },

    {
        id: "clash-of-clans",
        name: "Clash of Clans",
        category: "Strategy",
        icon: "🏰",
        developer: "Supercell",
        type: "Base Building / Strategy",
        description:
            "Clash of Clans is a strategy game in which players build villages, train armies, defend their bases and attack other players.",
        gameplay:
            "Players collect resources, upgrade buildings, train troops and design defensive layouts. Clan activities and multiplayer battles add another layer of strategy.",
        features: [
            "Village construction",
            "Army training",
            "Clan Wars",
            "Hero upgrades",
            "Multiplayer attacks",
            "Base defence"
        ],
        playerOpinion:
            "The combination of base design and attack planning makes this game satisfying. Improving a village takes patience, and successful attacks require strategy rather than simply sending every troop at once.",
        pros: [
            "Long-term progression",
            "Strategic battles",
            "Strong clan features"
        ],
        cons: [
            "Upgrades can take time",
            "Progress may involve repetitive resource collection"
        ],
        personalNote: "Add your Town Hall level and favourite army composition here.",
        status: "Not specified"
    },

    {
        id: "chess",
        name: "Chess",
        category: "Strategy",
        icon: "♟️",
        developer: "Multiple publishers",
        type: "Board Game / Strategy",
        description:
            "Chess is a two-player strategy board game played on an eight-by-eight board. Each player controls sixteen pieces and aims to checkmate the opponent's king.",
        gameplay:
            "Players take turns moving their pieces according to specific rules. Success depends on tactics, positional understanding, planning and anticipating the opponent's moves.",
        features: [
            "Two-player competition",
            "Opening strategies",
            "Tactical combinations",
            "Checkmate puzzles",
            "Classical and rapid formats",
            "Online multiplayer in supported versions"
        ],
        playerOpinion:
            "Chess is easy to start but extremely difficult to master. Every match presents a different problem, making it a great game for strategic thinking.",
        pros: [
            "Deep strategic gameplay",
            "Quick matches are possible",
            "Encourages logical thinking"
        ],
        cons: [
            "Can have a steep learning curve",
            "Strong opponents can be challenging"
        ],
        personalNote: "Add your rating, favourite opening and best match here.",
        status: "Not specified"
    },

    {
        id: "mini-militia",
        name: "Mini Militia",
        category: "Shooter",
        icon: "🔫",
        developer: "Miniclip",
        type: "2D Multiplayer Shooter",
        description:
            "Mini Militia is a fast-paced 2D multiplayer combat game featuring cartoon-style soldiers, jetpacks and weapons.",
        gameplay:
            "Players move through side-view maps, use jetpacks to navigate the battlefield and fight opponents with different weapons.",
        features: [
            "2D combat",
            "Jetpack movement",
            "Different weapons",
            "Multiplayer battles",
            "Multiple maps",
            "Fast-paced action"
        ],
        playerOpinion:
            "The jetpack movement makes the gameplay distinctive. Matches can become chaotic very quickly, which is part of its appeal.",
        pros: [
            "Quick and exciting matches",
            "Distinctive movement system",
            "Easy to understand controls"
        ],
        cons: [
            "Matches can become chaotic",
            "Competitive balance depends on the version and mode"
        ],
        personalNote: "Add your favourite weapon and best match here.",
        status: "Not specified"
    },

    {
        id: "swordigo",
        name: "Swordigo",
        category: "Adventure",
        icon: "⚔️",
        developer: "Touch Foo",
        type: "Action / Platform Adventure",
        description:
            "Swordigo is a side-scrolling action-adventure game that combines platforming, exploration, sword combat and fantasy elements.",
        gameplay:
            "Players travel through different environments, fight enemies, discover equipment and improve their character while progressing through the adventure.",
        features: [
            "Side-scrolling exploration",
            "Sword-based combat",
            "Fantasy environments",
            "Equipment upgrades",
            "Platforming challenges",
            "Boss encounters"
        ],
        playerOpinion:
            "Swordigo has an enjoyable adventure structure. Exploring new areas and finding stronger equipment gives the journey a satisfying sense of progression.",
        pros: [
            "Interesting exploration",
            "Accessible combat",
            "Good sense of progression"
        ],
        cons: [
            "Some platforming sections can be challenging",
            "The gameplay is more linear than an open-world game"
        ],
        personalNote: "Add your favourite level or boss here.",
        status: "Not specified"
    },

    {
        id: "ninja-arashi",
        name: "Ninja Arashi",
        category: "Action",
        icon: "🥷",
        developer: "Black Panther",
        type: "Action / Platformer",
        description:
            "Ninja Arashi is a 2D action-platformer in which players control a ninja navigating dangerous environments, defeating enemies and avoiding traps.",
        gameplay:
            "Players jump across platforms, use ninja abilities, fight enemies and overcome traps while progressing through challenging levels.",
        features: [
            "2D platforming",
            "Ninja combat",
            "Traps and obstacles",
            "Different environments",
            "Character progression",
            "Challenging levels"
        ],
        playerOpinion:
            "The combination of precise jumping, enemy encounters and traps makes the game engaging. Timing is important, especially in difficult sections.",
        pros: [
            "Challenging platforming",
            "Distinctive ninja theme",
            "Good action pacing"
        ],
        cons: [
            "Some sections require repeated attempts",
            "Precision is important"
        ],
        personalNote: "Add your favourite level and progress here.",
        status: "Not specified"
    },

    {
        id: "ninja-arashi-2",
        name: "Ninja Arashi 2",
        category: "Action",
        icon: "🥷",
        developer: "Black Panther",
        type: "Action / Platformer",
        description:
            "Ninja Arashi 2 is the sequel to Ninja Arashi. It continues the side-scrolling ninja adventure with additional environments, enemies and combat challenges.",
        gameplay:
            "Players fight through dangerous stages, use ninja abilities, avoid traps and develop their character while progressing through the story.",
        features: [
            "Side-scrolling action",
            "Ninja abilities",
            "Combat and traps",
            "Multiple stages",
            "Character upgrades",
            "Boss challenges"
        ],
        playerOpinion:
            "The sequel builds on the original formula with more challenges. It is particularly enjoyable for players who like difficult platforming and action.",
        pros: [
            "More ninja action",
            "Challenging stages",
            "Progression system"
        ],
        cons: [
            "Difficulty can be demanding",
            "Some encounters require trial and error"
        ],
        personalNote: "Add your experience with the sequel here.",
        status: "Not specified"
    },

    {
        id: "eight-ball-pool",
        name: "8 Ball Pool",
        category: "Sports",
        icon: "🎱",
        developer: "Miniclip",
        type: "Sports / Billiards",
        description:
            "8 Ball Pool is a digital billiards game based on the traditional eight-ball pool format. Players compete to pocket their assigned balls before sinking the black eight ball legally.",
        gameplay:
            "Players aim and control the cue stick, choose shot power and angle, and plan their turns to pocket balls while following pool rules.",
        features: [
            "Eight-ball pool matches",
            "Online multiplayer",
            "Tournaments",
            "Cue customisation",
            "Different tables",
            "Competitive progression"
        ],
        playerOpinion:
            "It is a simple concept with plenty of room for skill. Positioning the cue ball and planning the next shot are just as important as pocketing the current ball.",
        pros: [
            "Easy to understand",
            "Competitive multiplayer",
            "Short matches"
        ],
        cons: [
            "Precision takes practice",
            "Online competition can be demanding"
        ],
        personalNote: "Add your highest coins, level or tournament result here.",
        status: "Not specified"
    },

    {
        id: "horrorfield",
        name: "Horrorfield",
        category: "Horror",
        icon: "👻",
        developer: "Skytec Games",
        type: "Multiplayer Horror / Survival",
        description:
            "Horrorfield is an asymmetric multiplayer horror game. Players take part in survival encounters involving survivors and a dangerous killer.",
        gameplay:
            "Depending on the role, players try to survive and escape or hunt down the other participants. Cooperation, awareness and timing are important.",
        features: [
            "Asymmetric multiplayer",
            "Survival gameplay",
            "Horror atmosphere",
            "Different character roles",
            "Stealth and escape",
            "Online matches"
        ],
        playerOpinion:
            "The difference between playing as a survivor and playing as the killer creates two distinct experiences. Teamwork is especially important for survivors.",
        pros: [
            "Different roles",
            "Suspenseful atmosphere",
            "Multiplayer interaction"
        ],
        cons: [
            "Matchmaking and balance can affect matches",
            "Repeated matches may feel familiar"
        ],
        personalNote: "Add your favourite character and memorable match here.",
        status: "Not specified"
    },

    {
        id: "subway-surfers",
        name: "Subway Surfers",
        category: "Casual",
        icon: "🚆",
        developer: "SYBO",
        type: "Endless Runner",
        description:
            "Subway Surfers is an endless-running game in which players dash through railway tracks while escaping a pursuing inspector and avoiding obstacles.",
        gameplay:
            "Players swipe to change lanes, jump over obstacles, slide beneath barriers and collect coins. The run continues until the player collides with an obstacle or is caught.",
        features: [
            "Endless running",
            "Three-lane movement",
            "Coin collection",
            "Hoverboards",
            "Character collection",
            "Power-ups and missions"
        ],
        playerOpinion:
            "Subway Surfers is easy to pick up but becomes increasingly challenging as the run continues. Improving a high score requires concentration and quick reactions.",
        pros: [
            "Simple controls",
            "Fast-paced gameplay",
            "Replayable runs"
        ],
        cons: [
            "Runs can become repetitive",
            "Long-distance scores require practice"
        ],
        personalNote: "My highest score: NOT ENTERED YET. Edit this when you know your record.",
        status: "Personal high score not entered"
    },

    {
        id: "payback-2",
        name: "Payback 2",
        category: "Action",
        icon: "🚗",
        developer: "Apex Designs",
        type: "Action / Open-World Style",
        description:
            "Payback 2 is an action game featuring varied missions and events, including vehicle combat, races, gang battles and other chaotic challenges.",
        gameplay:
            "Players participate in different event types, drive vehicles, use weapons and complete objectives across varied environments.",
        features: [
            "Campaign missions",
            "Vehicle battles",
            "Racing events",
            "Gang battles",
            "Custom events",
            "Multiple game modes"
        ],
        playerOpinion:
            "Payback 2 is entertaining because it mixes several styles of action. The variety of events keeps the gameplay from feeling limited to one activity.",
        pros: [
            "Variety of event types",
            "Fast-paced action",
            "Vehicle and combat gameplay"
        ],
        cons: [
            "Some events can feel chaotic",
            "Controls may take practice"
        ],
        personalNote: "I have completed this game. Add your favourite mission or completion memory here.",
        status: "COMPLETED"
    },

    {
        id: "project-igi",
        name: "Project IGI",
        category: "Shooter",
        icon: "🎯",
        developer: "Innerloop Studios",
        type: "Tactical / Stealth Shooter",
        description:
            "Project IGI: I'm Going In is a first-person tactical shooter. It follows an agent undertaking military-style missions involving infiltration, intelligence gathering and combat.",
        gameplay:
            "Players navigate mission environments, use firearms and equipment, observe enemy positions and complete objectives. Stealth and planning can be important.",
        features: [
            "First-person perspective",
            "Mission-based campaign",
            "Stealth elements",
            "Large environments",
            "Military equipment",
            "Objective-based gameplay"
        ],
        playerOpinion:
            "Project IGI is memorable for its mission-based approach. It rewards careful observation and planning rather than treating every situation as a straightforward firefight.",
        pros: [
            "Memorable missions",
            "Tactical gameplay",
            "Atmospheric environments"
        ],
        cons: [
            "Older graphics and controls",
            "Some missions can be unforgiving"
        ],
        personalNote: "Add your favourite mission here.",
        status: "Not specified"
    },

    {
        id: "virtua-cop-2",
        name: "Virtua Cop 2",
        category: "Shooter",
        icon: "🔫",
        developer: "Sega",
        type: "Rail Shooter",
        description:
            "Virtua Cop 2 is an arcade-style light-gun shooter. The player follows a guided route through environments and shoots hostile targets while avoiding innocent characters.",
        gameplay:
            "The game moves the player along a predetermined path. Players aim at targets, react quickly and progress through stages while managing ammunition and reloads.",
        features: [
            "Arcade shooting",
            "Guided movement",
            "Multiple stages",
            "Quick reaction challenges",
            "Boss encounters",
            "Classic arcade presentation"
        ],
        playerOpinion:
            "Virtua Cop 2 has the straightforward appeal of an arcade shooter. Its focus on aiming and reaction time makes it easy to understand and fun to revisit.",
        pros: [
            "Simple arcade gameplay",
            "Quick action",
            "Classic presentation"
        ],
        cons: [
            "Limited movement freedom",
            "Older arcade design"
        ],
        personalNote: "Add your favourite stage here.",
        status: "Not specified"
    },

    {
        id: "gta",
        name: "Grand Theft Auto (GTA)",
        category: "Action",
        icon: "🚘",
        developer: "Rockstar Games",
        type: "Open-World Action",
        description:
            "Grand Theft Auto is a series of open-world action games. Depending on the title, players explore large cities, follow story missions, drive vehicles and take part in various activities.",
        gameplay:
            "The specific gameplay depends on the GTA instalment. Many entries combine exploration, driving, missions, character progression and an open-world environment.",
        features: [
            "Open-world environments",
            "Story-driven missions",
            "Vehicle driving",
            "Exploration",
            "Side activities",
            "Varied characters and settings"
        ],
        playerOpinion:
            "The main attraction of GTA is the freedom to explore and interact with a detailed world beyond the main story. The missions provide structure, while free exploration offers variety.",
        pros: [
            "Large explorable worlds",
            "Varied missions",
            "Strong storytelling in many entries"
        ],
        cons: [
            "Different instalments have different features",
            "Some missions can be challenging"
        ],
        personalNote: "Specify which GTA title you played and add your favourite mission.",
        status: "Specific GTA title not specified"
    },

    {
        id: "rebel-inc",
        name: "Rebel Inc.",
        category: "Strategy",
        icon: "🌍",
        developer: "Ndemic Creations",
        type: "Strategy / Political-Military Simulation",
        description:
            "Rebel Inc. is a strategy simulation in which players attempt to stabilise a region after a conflict. They must balance civilian needs, governance, security and military operations.",
        gameplay:
            "Players invest in initiatives, improve infrastructure, manage public support and deploy security forces while resn class="detail-section">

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
