const DESERT_ITEMS = [
    {
        id: "nougat-glace",
        name: "Nougat glacé",
        image: "menu/desert/nougat-glace.png",
        description: "Dessert glacé aux fruits confits, éclats de fruits secs et miel.",
        price: "500 DA"
    },
    {
        id: "fondant-au-chocolat",
        name: "Fondant au chocolat",
        image: "menu/desert/fondant-au-chocolat.png",
        description: "Gâteau au chocolat noir tiède au cœur coulant.",
        price: "500 DA"
    },
    {
        id: "creme-brulee",
        name: "Créme brulée",
        image: "menu/desert/creme-brulee.png",
        description: "Créme brulée.",
        price: "400 DA"
    },
    {
        id: "tiramisu",
        name: "Tiramisu",
        image: "menu/desert/tiramisu.png",
        description: "Tiramisu.",
        price: "400 DA"
    },
    {
        id: "saint-sebastient",
        name: "Saint Sebastient",
        image: "menu/desert/saint-sebastient.png",
        description: "Cheesecake basque à la surface caramélisée et au cœur fondant.",
        price: "500 DA"
    },
    {
        id: "crepe",
        name: "Crêpes",
        image: "menu/desert/crepe/crepe.png",
        getItems: () => (typeof CREPE_ITEMS !== "undefined" ? CREPE_ITEMS : [])
    },
    {
        id: "gaufre",
        name: "Gaufres",
        image: "menu/desert/gaufre/gaufre.png",
        getItems: () => (typeof GAUFRE_ITEMS !== "undefined" ? GAUFRE_ITEMS : [])
    },
    {
        id: "pancake",
        name: "Pancakes",
        image: "menu/desert/pancake/pancake.png",
        getItems: () => (typeof PANCAKE_ITEMS !== "undefined" ? PANCAKE_ITEMS : [])
    },
    {
        id: "cheesecake",
        name: "Cheesecake",
        image: "menu/desert/cheesecake/cheesecake.png",
        getItems: () => (typeof CHEESECAKE_ITEMS !== "undefined" ? CHEESECAKE_ITEMS : [])
    }
];