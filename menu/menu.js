const MENU_ITEMS = [
    {
        id: "pizza",
        name: "Pizza",
        image: "menu/pizza/pizza.png",
        hasSubmenu: true,
        items: () => (typeof PIZZA_ITEMS !== "undefined" ? PIZZA_ITEMS : [])
    },
    {
        id: "burger",
        name: "Burgers",
        image: "menu/burger/burger.png",
        items: () => (typeof BURGER_ITEMS !== "undefined" ? BURGER_ITEMS : [])
    },
    {
        id: "sandwich",
        name: "Sandwichs",
        image: "menu/sandwich/sandwich.png",
        items: () => (typeof SANDWICH_ITEMS !== "undefined" ? SANDWICH_ITEMS : [])
    },
    {
        id: "fajita",
        name: "Fajitas",
        image: "menu/fajita/fajita.png",
        items: () => (typeof FAJITA_ITEMS !== "undefined" ? FAJITA_ITEMS : [])
    },
    {
        id: "tacos",
        name: "Tacos",
        image: "menu/tacos/tacos.png",
        items: () => (typeof TACOS_ITEMS !== "undefined" ? TACOS_ITEMS : [])
    },
    {
        id: "souffle",
        name: "Soufflés",
        image: "menu/souffle/souffle.png",
        items: () => (typeof SOUFFLE_ITEMS !== "undefined" ? SOUFFLE_ITEMS : [])
    },
    {
        id: "frite",
        name: "Frites",
        image: "menu/frite/frite.png",
        items: () => (typeof FRITE_ITEMS !== "undefined" ? FRITE_ITEMS : [])
    },
    {
        id: "desert",
        name: "Desserts",
        image: "menu/desert/desert.png",
        items: () => (typeof DESERT_ITEMS !== "undefined" ? DESERT_ITEMS : [])
    },
    {
        id: "drink",
        name: "Boissons",
        image: "menu/drink/drink.png",
        items: () => (typeof DRINK_ITEMS !== "undefined" ? DRINK_ITEMS : [])
    }
];