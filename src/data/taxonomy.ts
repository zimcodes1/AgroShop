export interface SubclassificationDef {
  id_suffix: string;
  nome: string;
}

export interface BaseProductDef {
  grupo_base: string;
  nome_exibicao: string;
  unidade_medida: string;
  id_prefix: string;
  subclassificacoes: SubclassificationDef[];
}

export type TaxonomyType = Record<string, Record<string, BaseProductDef>>;

export const PRODUCT_TAXONOMY: TaxonomyType = {
  "Fruits": {
    "plantain": {
      grupo_base: "plantain",
      nome_exibicao: "Plantain",
      unidade_medida: "Bunch",
      id_prefix: "PROD_PLANTAIN",
      subclassificacoes: [
        { id_suffix: "RIPE", nome: "Ripe" },
        { id_suffix: "UNRIPE", nome: "Unripe" },
        { id_suffix: "SEMI", nome: "Semi-Ripe" }
      ]
    },
    "mango": {
      grupo_base: "mango",
      nome_exibicao: "Mango",
      unidade_medida: "Crate 20kg",
      id_prefix: "PROD_MANGO",
      subclassificacoes: [
        { id_suffix: "JULIE", nome: "Julie" },
        { id_suffix: "PETER", nome: "Peter" },
        { id_suffix: "KEITT", nome: "Keitt" },
        { id_suffix: "PARI", nome: "Parrot" }
      ]
    },
    "pineapple": {
      grupo_base: "pineapple",
      nome_exibicao: "Pineapple",
      unidade_medida: "Unit",
      id_prefix: "PROD_PINEAPPLE",
      subclassificacoes: [
        { id_suffix: "SUGARL", nome: "Sugar Loaf" },
        { id_suffix: "CAYENN", nome: "Smooth Cayenne" }
      ]
    },
    "watermelon": {
      grupo_base: "watermelon",
      nome_exibicao: "Watermelon",
      unidade_medida: "Kg",
      id_prefix: "PROD_WATERMELON",
      subclassificacoes: [
        { id_suffix: "LARGE", nome: "Large" },
        { id_suffix: "SMALL", nome: "Small" },
        { id_suffix: "SEED", nome: "Seedless" }
      ]
    },
    "pawpaw": {
      grupo_base: "pawpaw",
      nome_exibicao: "Pawpaw (Papaya)",
      unidade_medida: "Crate 15kg",
      id_prefix: "PROD_PAWPAW",
      subclassificacoes: [
        { id_suffix: "SOLO", nome: "Solo" },
        { id_suffix: "HONEY", nome: "Honey Dew" }
      ]
    },
    "guava": {
      grupo_base: "guava",
      nome_exibicao: "Guava",
      unidade_medida: "Basket 20kg",
      id_prefix: "PROD_GUAVA",
      subclassificacoes: [
        { id_suffix: "WHITE", nome: "White Flesh" },
        { id_suffix: "PINK", nome: "Pink Flesh" }
      ]
    },
    "banana": {
      grupo_base: "banana",
      nome_exibicao: "Banana",
      unidade_medida: "Bunch",
      id_prefix: "PROD_BANANA",
      subclassificacoes: [
        { id_suffix: "CAVENDISH", nome: "Cavendish" },
        { id_suffix: "RED", nome: "Red Banana" },
        { id_suffix: "FINGER", nome: "Lady Finger" }
      ]
    },
    "orange": {
      grupo_base: "orange",
      nome_exibicao: "Orange",
      unidade_medida: "Bag 20kg",
      id_prefix: "PROD_ORANGE",
      subclassificacoes: [
        { id_suffix: "SWEET", nome: "Sweet" },
        { id_suffix: "NAVEL", nome: "Navel" },
        { id_suffix: "BLOOD", nome: "Blood Orange" }
      ]
    },
    "coconut": {
      grupo_base: "coconut",
      nome_exibicao: "Coconut",
      unidade_medida: "Unit",
      id_prefix: "PROD_COCONUT",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh (Drinking)" },
        { id_suffix: "DRY", nome: "Dry (Mature)" }
      ]
    },
    "soursop": {
      grupo_base: "soursop",
      nome_exibicao: "Soursop (Graviola)",
      unidade_medida: "Kg",
      id_prefix: "PROD_SOURSOP",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" }
      ]
    }
  },

  "Vegetables": {
    "tomato": {
      grupo_base: "tomato",
      nome_exibicao: "Tomato",
      unidade_medida: "Basket 50kg",
      id_prefix: "PROD_TOMATO",
      subclassificacoes: [
        { id_suffix: "GRADE1", nome: "Grade 1" },
        { id_suffix: "GRADE2", nome: "Grade 2" },
        { id_suffix: "CHERRY", nome: "Cherry" },
        { id_suffix: "LOCAL", nome: "Local Variety" }
      ]
    },
    "pepper_tatashe": {
      grupo_base: "pepper_tatashe",
      nome_exibicao: "Red Bell Pepper (Tatashe)",
      unidade_medida: "Bag 25kg",
      id_prefix: "PROD_TATASHE",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" },
        { id_suffix: "DRIED", nome: "Dried" }
      ]
    },
    "pepper_shombo": {
      grupo_base: "pepper_shombo",
      nome_exibicao: "Long Red Pepper (Shombo)",
      unidade_medida: "Bag 25kg",
      id_prefix: "PROD_SHOMBO",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" },
        { id_suffix: "DRIED", nome: "Dried" }
      ]
    },
    "pepper_scotch": {
      grupo_base: "pepper_scotch",
      nome_exibicao: "Scotch Bonnet (Rodo)",
      unidade_medida: "Bag 10kg",
      id_prefix: "PROD_SCOTCH",
      subclassificacoes: [
        { id_suffix: "RED", nome: "Red" },
        { id_suffix: "YELLOW", nome: "Yellow" }
      ]
    },
    "onion": {
      grupo_base: "onion",
      nome_exibicao: "Onion",
      unidade_medida: "Bag 50kg",
      id_prefix: "PROD_ONION",
      subclassificacoes: [
        { id_suffix: "RED", nome: "Red Onion" },
        { id_suffix: "WHITE", nome: "White Onion" },
        { id_suffix: "SHALLOT", nome: "Shallot" }
      ]
    },
    "okra": {
      grupo_base: "okra",
      nome_exibicao: "Okra (Okro)",
      unidade_medida: "Basket 20kg",
      id_prefix: "PROD_OKRA",
      subclassificacoes: [
        { id_suffix: "SMALL", nome: "Small (Tender)" },
        { id_suffix: "LARGE", nome: "Large" }
      ]
    },
    "eggplant": {
      grupo_base: "eggplant",
      nome_exibicao: "African Eggplant (Garden Egg)",
      unidade_medida: "Basket 20kg",
      id_prefix: "PROD_GARDENGG",
      subclassificacoes: [
        { id_suffix: "WHITE", nome: "White" },
        { id_suffix: "GREEN", nome: "Green" },
        { id_suffix: "PURPLE", nome: "Purple" }
      ]
    },
    "bitter_leaf": {
      grupo_base: "bitter_leaf",
      nome_exibicao: "Bitter Leaf (Onugbu)",
      unidade_medida: "Bunch",
      id_prefix: "PROD_BITTERLEAF",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" },
        { id_suffix: "WASHED", nome: "Washed" }
      ]
    },
    "fluted_pumpkin": {
      grupo_base: "fluted_pumpkin",
      nome_exibicao: "Fluted Pumpkin (Ugu)",
      unidade_medida: "Bunch",
      id_prefix: "PROD_UGU",
      subclassificacoes: [
        { id_suffix: "LEAF", nome: "Leaves" },
        { id_suffix: "SEED", nome: "Seeds" }
      ]
    },
    "waterleaf": {
      grupo_base: "waterleaf",
      nome_exibicao: "Waterleaf (Gbure)",
      unidade_medida: "Bunch",
      id_prefix: "PROD_WATERLEAF",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" }
      ]
    }
  },

  "Tubers": {
    "yam": {
      grupo_base: "yam",
      nome_exibicao: "Yam",
      unidade_medida: "Tuber",
      id_prefix: "PROD_YAM",
      subclassificacoes: [
        { id_suffix: "SMALL", nome: "Small" },
        { id_suffix: "MEDIUM", nome: "Medium" },
        { id_suffix: "LARGE", nome: "Large" },
        { id_suffix: "EXTRA", nome: "Extra Large" }
      ]
    },
    "cassava": {
      grupo_base: "cassava",
      nome_exibicao: "Cassava",
      unidade_medida: "Bag 50kg",
      id_prefix: "PROD_CASSAVA",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" },
        { id_suffix: "DRIED", nome: "Dried Chips" }
      ]
    },
    "sweet_potato": {
      grupo_base: "sweet_potato",
      nome_exibicao: "Sweet Potato",
      unidade_medida: "Bag 50kg",
      id_prefix: "PROD_SWEETPOT",
      subclassificacoes: [
        { id_suffix: "ORANGE", nome: "Orange Flesh" },
        { id_suffix: "WHITE", nome: "White Flesh" }
      ]
    },
    "cocoyam": {
      grupo_base: "cocoyam",
      nome_exibicao: "Cocoyam (Taro)",
      unidade_medida: "Bag 50kg",
      id_prefix: "PROD_COCOYAM",
      subclassificacoes: [
        { id_suffix: "WHITE", nome: "White" },
        { id_suffix: "RED", nome: "Red" }
      ]
    },
    "ginger": {
      grupo_base: "ginger",
      nome_exibicao: "Ginger",
      unidade_medida: "Bag 50kg",
      id_prefix: "PROD_GINGER",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" },
        { id_suffix: "DRIED", nome: "Dried" }
      ]
    },
    "garlic": {
      grupo_base: "garlic",
      nome_exibicao: "Garlic",
      unidade_medida: "Bag 10kg",
      id_prefix: "PROD_GARLIC",
      subclassificacoes: [
        { id_suffix: "LOCAL", nome: "Local" },
        { id_suffix: "IMP", nome: "Imported" }
      ]
    }
  },

  "Grains": {
    "maize": {
      grupo_base: "maize",
      nome_exibicao: "Maize (Corn)",
      unidade_medida: "Bag 100kg",
      id_prefix: "PROD_MAIZE",
      subclassificacoes: [
        { id_suffix: "WHITE", nome: "White" },
        { id_suffix: "YELLOW", nome: "Yellow" },
        { id_suffix: "SWEET", nome: "Sweetcorn" }
      ]
    },
    "cowpea": {
      grupo_base: "cowpea",
      nome_exibicao: "Cowpea (Beans)",
      unidade_medida: "Bag 100kg",
      id_prefix: "PROD_COWPEA",
      subclassificacoes: [
        { id_suffix: "OLOYIN", nome: "Oloyin (Honey Beans)" },
        { id_suffix: "IRON", nome: "Iron Beans" },
        { id_suffix: "BLACK", nome: "Black Eye" }
      ]
    },
    "groundnut": {
      grupo_base: "groundnut",
      nome_exibicao: "Groundnut (Peanut)",
      unidade_medida: "Bag 50kg",
      id_prefix: "PROD_GROUNDNUT",
      subclassificacoes: [
        { id_suffix: "SHELL", nome: "In Shell" },
        { id_suffix: "SHELLED", nome: "Shelled" },
        { id_suffix: "ROASTED", nome: "Roasted" }
      ]
    },
    "sorghum": {
      grupo_base: "sorghum",
      nome_exibicao: "Sorghum (Guinea Corn)",
      unidade_medida: "Bag 100kg",
      id_prefix: "PROD_SORGHUM",
      subclassificacoes: [
        { id_suffix: "WHITE", nome: "White" },
        { id_suffix: "RED", nome: "Red" }
      ]
    },
    "millet": {
      grupo_base: "millet",
      nome_exibicao: "Millet",
      unidade_medida: "Bag 100kg",
      id_prefix: "PROD_MILLET",
      subclassificacoes: [
        { id_suffix: "PEARL", nome: "Pearl Millet" },
        { id_suffix: "FINGER", nome: "Finger Millet" }
      ]
    },
    "rice": {
      grupo_base: "rice",
      nome_exibicao: "Rice",
      unidade_medida: "Bag 50kg",
      id_prefix: "PROD_RICE",
      subclassificacoes: [
        { id_suffix: "LOCAL", nome: "Local (Ofada)" },
        { id_suffix: "LONG", nome: "Long Grain" },
        { id_suffix: "PARB", nome: "Parboiled" }
      ]
    }
  },

  "Eggs": {
    "chicken_egg": {
      grupo_base: "chicken_egg",
      nome_exibicao: "Chicken Egg",
      unidade_medida: "Crate (30 eggs)",
      id_prefix: "PROD_EGG_CHICK",
      subclassificacoes: [
        { id_suffix: "EXTRA", nome: "Extra Large" },
        { id_suffix: "LARGE", nome: "Large" },
        { id_suffix: "MEDIUM", nome: "Medium" },
        { id_suffix: "SMALL", nome: "Small" }
      ]
    },
    "guinea_fowl_egg": {
      grupo_base: "guinea_fowl_egg",
      nome_exibicao: "Guinea Fowl Egg",
      unidade_medida: "Crate (30 eggs)",
      id_prefix: "PROD_EGG_GUINEA",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" }
      ]
    },
    "quail_egg": {
      grupo_base: "quail_egg",
      nome_exibicao: "Quail Egg",
      unidade_medida: "Crate (50 eggs)",
      id_prefix: "PROD_EGG_QUAIL",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" }
      ]
    }
  },

  "Spices": {
    "locust_bean": {
      grupo_base: "locust_bean",
      nome_exibicao: "Locust Bean (Dawadawa / Iru)",
      unidade_medida: "Kg",
      id_prefix: "PROD_IRU",
      subclassificacoes: [
        { id_suffix: "WET", nome: "Wet (Fresh)" },
        { id_suffix: "DRY", nome: "Dry" }
      ]
    },
    "crayfish": {
      grupo_base: "crayfish",
      nome_exibicao: "Crayfish",
      unidade_medida: "Bag 10kg",
      id_prefix: "PROD_CRAYFISH",
      subclassificacoes: [
        { id_suffix: "WHOLE", nome: "Whole" },
        { id_suffix: "GROUND", nome: "Ground" }
      ]
    },
    "uziza": {
      grupo_base: "uziza",
      nome_exibicao: "Uziza Leaves & Seeds",
      unidade_medida: "Bunch",
      id_prefix: "PROD_UZIZA",
      subclassificacoes: [
        { id_suffix: "LEAF", nome: "Leaves" },
        { id_suffix: "SEED", nome: "Seeds" }
      ]
    },
    "utazi": {
      grupo_base: "utazi",
      nome_exibicao: "Utazi Leaves",
      unidade_medida: "Bunch",
      id_prefix: "PROD_UTAZI",
      subclassificacoes: [
        { id_suffix: "FRESH", nome: "Fresh" }
      ]
    },
    "ehuru": {
      grupo_base: "ehuru",
      nome_exibicao: "Ehuru (African Nutmeg)",
      unidade_medida: "Kg",
      id_prefix: "PROD_EHURU",
      subclassificacoes: [
        { id_suffix: "WHOLE", nome: "Whole" },
        { id_suffix: "GROUND", nome: "Ground" }
      ]
    }
  }
};
