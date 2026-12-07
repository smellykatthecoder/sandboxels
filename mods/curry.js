elements.curry = {
    color: ["#d97706", "#b45309", "#f59e0b"],
    behavior: [
        ["XX", "XX", "XX"],
        ["XX", "XX", "XX"],
        ["M2%15", "M1%60", "M2%15"]
    ],
    category: "food",
    state: "liquid",
    density: 1350,
    viscosity: 100000,
    tempHigh: 110,
    stateHigh: "steam",
    tempLow: -5,
    stateLow: "curry_ice",
    reactions: {
        "meat": { elem1: "curry", elem2: "cooked_meat", chance: 0.05 },
        "potato": { elem1: "curry", elem2: "mashed_potato", chance: 0.05 }
    }
};

elements.curry_ice = {
    color: ["#fbbf24", "#f59e0b", "#fcd34d"],
    behavior: behaviors.WALL,
    category: "food",
    state: "solid",
    density: 1200,
    temp: -10,
    tempHigh: 0,
    stateHigh: "curry",
    breakInto: "curry_ice"
};

runAfterLoad(function() {
    const spices = [
        "chilli_powder", "chillipowder",
        "onion_powder", "onionpowder",
        "cumin", "paprika", "saffron",
        "allspice", "cinnamon_powder",
        "sauce", "herb", "spice"
    ];
    const bases = ["cooked_meat", "soup", "broth", "water"];

    bases.forEach(base => {
        if (elements[base]) {
            if (!elements[base].reactions) elements[base].reactions = {};
            spices.forEach(spice => {
                if (elements[spice]) {
                    elements[base].reactions[spice] = { elem1: "curry", elem2: "curry" };
                }
            });
        }
    });
});
