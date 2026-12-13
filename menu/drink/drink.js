const DRINK_ITEMS = [
    {
        id: "cocktail",
        name: "Cocktails",
        image: "menu/drink/cocktail/cocktail.png",
        getItems: () => (typeof COCKTAIL_ITEMS !== "undefined" ? COCKTAIL_ITEMS : [])
    },
    {
        id: "mojito",
        name: "Mojitos",
        image: "menu/drink/mojito/mojito.png",
        getItems: () => (typeof MOJITO_ITEMS !== "undefined" ? MOJITO_ITEMS : [])
    },
    {
        id: "milkshake",
        name: "Milkshakes",
        image: "menu/drink/milkshake/milkshake.png",
        getItems: () => (typeof MILKSHAKE_ITEMS !== "undefined" ? MILKSHAKE_ITEMS : [])
    },
    {
        id: "juice",
        name: "Jus",
        image: "menu/drink/juice/juice.png",
        getItems: () => (typeof JUICE_ITEMS !== "undefined" ? JUICE_ITEMS : [])
    },
    {
        id: "coffee",
        name: "Cafés et Thés",
        image: "menu/drink/coffee/coffee.png",
        getItems: () => (typeof COFFEE_ITEMS !== "undefined" ? COFFEE_ITEMS : [])
    },
    {
        id: "frappuccino",
        name: "Frappuccinos",
        image: "menu/drink/frappuccino/frappuccino.png",
        getItems: () => (typeof FRAPPUCCINO_ITEMS !== "undefined" ? FRAPPUCCINO_ITEMS : [])
    },
];