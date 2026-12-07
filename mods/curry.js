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
    reactions: {
        "meat": { elem1: "curry", elem2: "cooked_meat", chance: 0.05 },
        "potato": { elem1: "curry", elem2: "mashed_potato", chance: 0.05 }
    }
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
