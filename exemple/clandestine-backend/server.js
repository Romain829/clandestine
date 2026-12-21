const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());

const powers = [
  {
    id: 1,
    power: "Strength",
    name: "Walter Destine",
    image: "images/walter.jpg",
    xmenComparison: ["Colossus", "Rogue"]
  },
  {
    id: 2,
    power: "Telepathy",
    name: "Jasmine Destine",
    image: "images/jasmine.jpg",
    xmenComparison: ["Professor X", "Jean Grey", "Psylocke"]
  },
  {
    id: 3,
    power: "Teleportation",
    name: "Vincent Destine",
    image: "images/vincent.jpg",
    xmenComparison: ["Nightcrawler", "Magik"]
  },
  {
    id: 4,
    power: "Protoplasmic Armor",
    name: "Samantha Destine",
    image: "images/samantha.jpg",
    xmenComparison: ["Armor"]
  },
  {
    id: 5,
    power: "Enhanced Senses",
    name: "Dominic Destine",
    image: "images/dominic.jpg",
    xmenComparison: ["Wolverine"]
  },
  {
    id: 6,
    power: "Light Control",
    name: "Pandora Destine",
    image: "images/pandora.jpg",
    xmenComparison: ["Dazzler", "Cyclops"]
  },
  {
    id: 7,
    power: "Inventor",
    name: "Newton Destine",
    image: "images/newton.jpg",
    xmenComparison: ["Beast", "Forge"]
  }
];


app.get("/powers", (req, res) => {
  res.json(powers);
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
  console.log(`Données disponibles sur http://localhost:${PORT}/powers`);
});