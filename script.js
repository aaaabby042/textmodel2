

const columns = 32;
const rows = 22;

const mosaic = document.getElementById("mosaic");

let testHour = null;

// SEASONS

const seasons = [
    {
        name: "winter",
        start: 0,
        end: 7,
        memory: "Home — The Maybury"
    },
    {
        name: "spring",
        start: 7,
        end: 13,
        memory: "Morning — Subway"
    },
    {
        name: "summer",
        start: 13,
        end: 19,
        memory: "Afternoon — Parsons"
    },
    {
        name: "autumn",
        start: 19,
        end: 24,
        memory: "Evening — Chelsea"
    }
];

// FIXED TREE TRUNK COLORS

const bark = [
    "#73503B",
    "#886047",
    "#9C7555",
    "#654735"
];

// SEASONAL LEAF COLORS

const leafColors = {

    spring: [
        "#A4C477",
        "#C4D98D",
        "#7FA45E",
        "#D8E3AA",
        "#E7B4BE",
        "#F0CFD0"
    ],

    summer: [
        "#285A40",
        "#3E7649",
        "#568C4F",
        "#79A65A",
        "#A7BD70",
        "#C1CC82"
    ],

    autumn: [
        "#D9A43D",
        "#EAC35C",
        "#CB7D38",
        "#B75C39",
        "#E2B46D",
        "#A94C36"
    ]
};

// CONSISTENT COLOR DISTRIBUTION

function randomNumber(i) {
    return ((i * 7919 + 104729) % 1009) / 1009;
}

function pick(colors, i) {
    return colors[
        Math.floor(randomNumber(i) * colors.length)
    ];
}

// WINTER BACKGROUND
// View from my apartment

function winterBackground(x, y, i) {

    const sky = [
        "#34445F",
        "#465A77",
        "#637895",
        "#8997AE",
        "#B4B7C9"
    ];

    const skyline = [
        { x: 0,  w: 3, h: 8,  c: "#465064" },
        { x: 3,  w: 4, h: 13, c: "#555D73" },
        { x: 7,  w: 3, h: 10, c: "#73758A" },
        { x: 10, w: 4, h: 6,  c: "#8B8796" },
        { x: 18, w: 4, h: 7,  c: "#747789" },
        { x: 22, w: 3, h: 11, c: "#545D72" },
        { x: 25, w: 4, h: 15, c: "#414D64" },
        { x: 29, w: 3, h: 9,  c: "#686D82" }
    ];

    if (y >= 20) {
        return pick([
            "#B7B7C4",
            "#D3D0D8",
            "#E2DED8"
        ], i);
    }

    // Empire State Building inspired spire
    if (x === 26 && y >= 1 && y < 5) {
        return "#C6C3CF";
    }

    for (const b of skyline) {

        const top = 20 - b.h;

        if (
            x >= b.x &&
            x < b.x + b.w &&
            y >= top
        ) {

            if (
                y > top &&
                y % 2 === 0 &&
                (x - b.x) % 2 === 1
            ) {
                return pick([
                    "#E8C88D",
                    "#D9B67E",
                    "#F0DDB1"
                ], i);
            }

            return b.c;
        }
    }

    return sky[Math.min(4, Math.floor(y / 4))];
}

// SPRING BACKGROUND
// Subway commute

function springBackground(x, y, i) {

    // Subway ceiling
    if (y < 3) {
        return pick([
            "#DAD7CC",
            "#E7E3D7",
            "#C6C7C4"
        ], i);
    }

    // Overhead lighting
    if (y === 3) {
        return "#F4EBD4";
    }

    // Advertisement panels
    if (
        y >= 4 && y <= 6 &&
        ((x >= 3 && x <= 11) ||
        (x >= 20 && x <= 28))
    ) {
        return pick([
            "#D9C9C5",
            "#E5DFD1",
            "#C4C2D1"
        ], i);
    }

    // Subway doors
    const leftDoor = x >= 2 && x <= 12;
    const rightDoor = x >= 19 && x <= 29;

    if (
        (leftDoor || rightDoor) &&
        y >= 7 && y <= 19
    ) {

        // Dark subway windows
        if (
            y >= 8 && y <= 13 &&
            ((x >= 4 && x <= 10) ||
            (x >= 21 && x <= 27))
        ) {
            return pick([
                "#49545E",
                "#59656D",
                "#707C82"
            ], i);
        }

        // Door divisions
        if (x === 7 || x === 24) {
            return "#858C90";
        }

        return pick([
            "#A8ADAE",
            "#BFC3C1",
            "#D2D3CC"
        ], i);
    }

    // Subway floor
    if (y >= 20) {
        return pick([
            "#92949D",
            "#A8A6B0",
            "#BDBBC2"
        ], i);
    }

    return "#D8D5CC";
}

// SUMMER BACKGROUND
// Parsons architecture

function summerBackground(x, y, i) {

    // Ground
    if (y >= 20) {
        return pick([
            "#B4B0A0",
            "#CCC3AD",
            "#D9D0B9"
        ], i);
    }

    // University Center inspired building
    if (x >= 3 && x <= 28 && y >= 3) {

        // Architectural vertical divisions
        if (x % 4 === 0) {
            return "#80725F";
        }

        // Horizontal divisions
        if (y % 5 === 0) {
            return "#C5B397";
        }

        // Windows
        if (x % 4 === 1 || x % 4 === 2) {
            return pick([
                "#718D98",
                "#8BA5AC",
                "#A6B9B9"
            ], i);
        }

        // Bronze facade
        return pick([
            "#9E8769",
            "#B29A78",
            "#C1AC89"
        ], i);
    }

    return pick([
        "#9CBED1",
        "#B2CFDB",
        "#CADCE0"
    ], i);
}

// AUTUMN BACKGROUND
// Chelsea streets

function autumnBackground(x, y, i) {

    // Sidewalk
    if (y >= 20) {
        return pick([
            "#B4A08D",
            "#C7B29B",
            "#D5C2AA"
        ], i);
    }

    // Chelsea brick buildings
    const houses = [
        { x: 0,  w: 6, h: 13, c: "#9B6553" },
        { x: 6,  w: 6, h: 10, c: "#B07A60" },
        { x: 12, w: 5, h: 7,  c: "#C2987C" },
        { x: 18, w: 5, h: 8,  c: "#AA715A" },
        { x: 23, w: 5, h: 14, c: "#925B4D" },
        { x: 28, w: 4, h: 11, c: "#B48670" }
    ];

    for (const b of houses) {

        const top = 20 - b.h;

        if (
            x >= b.x &&
            x < b.x + b.w &&
            y >= top
        ) {

            // Roofline
            if (y === top) {
                return "#795C50";
            }

            // Windows
            if (
                (x - b.x) % 3 === 1 &&
                y % 4 < 2
            ) {
                return pick([
                    "#E0C69D",
                    "#D5B58C",
                    "#F0D5A5"
                ], i);
            }

            // Brick divisions
            if (y % 4 === 0) {
                return "#C49A81";
            }

            return b.c;
        }
    }

    // Evening sky
    const sky = [
        "#9C91AD",
        "#B1A0B6",
        "#C8AFBD",
        "#DDC1B6",
        "#E8CFB2"
    ];

    return sky[Math.min(4, Math.floor(y / 4))];
}

// SELECT THE BACKGROUND

function getBackground(season, x, y, i) {

    if (season === "winter") {
        return winterBackground(x, y, i);
    }

    if (season === "spring") {
        return springBackground(x, y, i);
    }

    if (season === "summer") {
        return summerBackground(x, y, i);
    }

    return autumnBackground(x, y, i);
}

// FIXED TREE STRUCTURE

const tree = [
    "................................",
    "................................",
    "..........B.....B.....B.........",
    ".....B....B....BB....B....B.....",
    "......B...BB...BB...BB...B......",
    "......BB...B...BB...B...BB......",
    "........B..BB..BB..BB..B........",
    "....BB...B..B..BB..B..B...BB....",
    "......BB.BB.BB.BB.BB.BB.BB......",
    "........BBB..BBBBBB..BBB........",
    "..........BBB.BBBB.BBB..........",
    "............BBBBBBBB............",
    ".............BBBBBB.............",
    "..............BBBB..............",
    "..............BBBB..............",
    "..............BBBB..............",
    "..............BBBB..............",
    "..............BBBB..............",
    ".............BBBBBB.............",
    "............BBBBBBBB............",
    "................................",
    "................................"
];

// FIXED LEAF POSITIONS

const canopy = [
    "................................",
    "............LLLLLLLL............",
    ".........LLLLLLLLLLLLLL.........",
    "......LLLLLLLLLLLLLLLLLLLL......",
    ".....LLLLLLLLLLLLLLLLLLLLLL.....",
    "....LLLLLLLLLLLLLLLLLLLLLLLL....",
    "...LLLLLLLLLLLLLLLLLLLLLLLLLL...",
    "...LLLLLLLLLLLLLLLLLLLLLLLLLL...",
    "....LLLLLLLLLLLLLLLLLLLLLLLL....",
    ".....LLLLLLLLLLLLLLLLLLLLLL.....",
    ".......LLLLLLLLLLLLLLLLLL.......",
    ".........LLLLLLLLLLLLLL.........",
    "...........LLL....LLL...........",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................"
];

// CREATE THE MOSAIC

const tiles = [];
const leafTiles = [];

for (let y = 0; y < rows; y++) {

    for (let x = 0; x < columns; x++) {

        const i = y * columns + x;

        const tile = document.createElement("div");

        tile.className = "tile";

        const branch = tree[y][x] === "B";

        const leaf =
            canopy[y][x] === "L" && !branch;

        const data = {
            tile: tile,
            index: i,
            x: x,
            y: y,
            branch: branch,
            leaf: leaf
        };

        mosaic.appendChild(tile);

        tiles.push(data);

        if (leaf) {

            leafTiles.push(data);

            tile.addEventListener("click", function() {
                fall(tile);
            });
        }
    }
}

// FIXED ORDER OF LEAF TRANSFORMATION

leafTiles.sort(function(a, b) {

    return randomNumber(a.index)
        - randomNumber(b.index);
});

// READ REAL TIME

function getHour() {

    if (testHour !== null) {
        return testHour;
    }

    const now = new Date();

    return now.getHours()
        + now.getMinutes() / 60
        + now.getSeconds() / 3600;
}

// UPDATE THE MOSAIC

let previousSeason = "";

function update() {

    const hour = getHour();

    const index = seasons.findIndex(function(s) {
        return hour >= s.start && hour < s.end;
    });

    const current = seasons[index];
    const next = seasons[(index + 1) % 4];

    // Background changes only at season boundaries

    if (current.name !== previousSeason) {

        tiles.forEach(function(data) {

            if (data.branch) {

                // Trunk and branches never change

                data.tile.style.backgroundColor =
                    pick(bark, data.index);

            } else {

                data.tile.style.backgroundColor =
                    getBackground(
                        current.name,
                        data.x,
                        data.y,
                        data.index
                    );
            }
        });

        previousSeason = current.name;
    }

    // Leaves gradually change during
    // the last two hours of each season

    const transitionStart = current.end - 2;

    const progress = Math.max(
        0,
        Math.min(
            1,
            (hour - transitionStart) / 2
        )
    );

    const changedTiles = Math.floor(
        progress * leafTiles.length
    );

    leafTiles.forEach(function(data, i) {

        const leafSeason = i < changedTiles
            ? next.name
            : current.name;

        if (leafSeason === "winter") {

            // Bare tree: reveal the current background

            data.tile.style.backgroundColor =
                getBackground(
                    current.name,
                    data.x,
                    data.y,
                    data.index
                );

            data.tile.classList.remove("leaf");

        } else {

            data.tile.style.backgroundColor =
                pick(
                    leafColors[leafSeason],
                    data.index
                );

            data.tile.classList.add("leaf");
        }
    });

    document.getElementById("season").textContent =
        current.name;

    document.getElementById("memory").textContent =
        current.memory;

    const minutes = Math.floor(hour * 60);

    document.getElementById("time").textContent =
        String(Math.floor(minutes / 60)).padStart(2, "0")
        + ":" +
        String(minutes % 60).padStart(2, "0");
}

// FALLING LEAF INTERACTION

function fall(tile) {

    if (!tile.classList.contains("leaf")) return;

    const falling = document.createElement("div");

    falling.className = "falling-tile";

    falling.style.width = tile.offsetWidth + "px";
    falling.style.height = tile.offsetHeight + "px";

    falling.style.left = tile.offsetLeft + "px";
    falling.style.top = tile.offsetTop + "px";

    falling.style.backgroundColor =
        tile.style.backgroundColor;

    mosaic.appendChild(falling);

    setTimeout(function() {
        falling.remove();
    }, 2000);
}

// TEST DIFFERENT TIMES

function testTime(hour) {

    testHour = hour;

    update();
}

// RETURN TO REAL TIME

function liveTime() {

    testHour = null;

    update();
}

// TEST LINKS

const params = new URLSearchParams(location.search);

if (params.has("hour")) {

    const hour = Number(params.get("hour"));

    if (hour >= 0 && hour < 24) {
        testHour = hour;
    }
}

update();

setInterval(update, 1000);
