const PIZZA_ITEMS = [
    {
        id: "sauce-tomate",
        name: "Base sauce tomate",
        image: "menu/pizza/sauce-tomate/sauce-tomate.png",
        getItems: () => (typeof SAUCE_TOMATE_ITEMS !== "undefined" ? SAUCE_TOMATE_ITEMS : [])
    },
    {
        id: "sauce-blanche",
        name: "Base sauce blanche",
        image: "menu/pizza/sauce-blanche/sauce-blanche.png",
        getItems: () => (typeof SAUCE_BLANCHE_ITEMS !== "undefined" ? SAUCE_BLANCHE_ITEMS : [])
    }
];