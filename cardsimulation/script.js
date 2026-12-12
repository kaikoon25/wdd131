const cards = [
    {
        name: "Flame Dragon",
        class: "Fire",
        health: 25,
        maxHealth: 25,
        attackDamage: 15,
        description: "An ancient dragon that breathes scorching flames upon its enemies.",
        imageSrc: "images/flame-dragon.jpg",
        imageAlt: "A powerful dragon surrounded by flames.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Frost Wolf",
        class: "Ice",
        health: 18,
        maxHealth: 18,
        attackDamage: 10,
        description: "A fierce wolf capable of freezing its opponents with a single howl.",
        imageSrc: "images/frost-wolf.jpg",
        imageAlt: "A wolf covered in frost and ice.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Forest Guardian",
        class: "Nature",
        health: 30,
        maxHealth: 30,
        attackDamage: 10,
        description: "A towering protector of the forest that uses ancient magic to defend itself.",
        imageSrc: "images/forest-gaurdian.jpg",
        imageAlt: "A towering tree-like forest creature.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Shadow Assassin",
        class: "Dark",
        health: 12,
        maxHealth: 12,
        attackDamage: 20,
        description: "A mysterious assassin that strikes from the shadows before enemies can react.",
        imageSrc: "images/shadow-assasin.jpg",
        imageAlt: "A mysterious hooded assassin.",
        imgClass: "top",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Storm Titan",
        class: "Lightning",
        health: 30,
        maxHealth: 30,
        attackDamage: 20,
        description: "A colossal warrior that commands thunder and lightning.",
        imageSrc: "images/storm-titan.png",
        imageAlt: "A giant warrior wielding lightning.",
        imgClass: "top",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Crystal Mage",
        class: "Magic",
        health: 15,
        maxHealth: 15,
        attackDamage: 15,
        description: "A powerful sorcerer who channels magical energy through enchanted crystals.",
        imageSrc: "images/crystal-mage.jpg",
        imageAlt: "A mage holding a glowing crystal.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Stone Golem",
        class: "Earth",
        health: 30,
        maxHealth: 30,
        attackDamage: 10,
        description: "A massive creature made of stone with incredible defensive abilities.",
        imageSrc: "images/stone-golem.jpg",
        imageAlt: "A massive creature made of stone.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Void Reaper",
        class: "Dark",
        health: 20,
        maxHealth: 20,
        attackDamage: 20,
        description: "A terrifying entity that drains the life force of anything in its path.",
        imageSrc: "images/void-reaper.jpg",
        imageAlt: "A dark reaper carrying a mysterious scythe.",
        imgClass: "top",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Celestial Phoenix",
        class: "Fire",
        health: 22,
        maxHealth: 22,
        attackDamage: 20,
        description: "A legendary bird that rises from its ashes and unleashes divine flames.",
        imageSrc: "images/celestial-phoenix.jpg",
        imageAlt: "A radiant phoenix with fiery wings.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Ocean Serpent",
        class: "Water",
        health: 28,
        maxHealth: 28,
        attackDamage: 15,
        description: "A gigantic sea creature that controls powerful ocean currents.",
        imageSrc: "images/ocean-serpent.jpg",
        imageAlt: "A giant serpent emerging from the ocean.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Thunder Hawk",
        class: "Lightning",
        health: 17,
        maxHealth: 17,
        attackDamage: 15,
        description: "A swift bird that dives from the clouds and strikes with electric talons.",
        imageSrc: "images/thunder-hawk.jpg",
        imageAlt: "A hawk surrounded by electric energy.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Infernal Knight",
        class: "Fire",
        health: 30,
        maxHealth: 30,
        attackDamage: 20,
        description: "A cursed warrior clad in burning armor who serves the underworld.",
        imageSrc: "images/infernal-knight.png",
        imageAlt: "A knight wearing burning armor.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Glacier Giant",
        class: "Ice",
        health: 30,
        maxHealth: 30,
        attackDamage: 15,
        description: "A towering giant that can summon freezing blizzards and crush enemies.",
        imageSrc: "images/glacier-giant.jpg",
        imageAlt: "A towering giant made of ice.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Sand Wyrm",
        class: "Earth",
        health: 24,
        maxHealth: 24,
        attackDamage: 20,
        description: "A massive underground predator that ambushes travelers beneath the desert.",
        imageSrc: "images/sand-wyrm.jpg",
        imageAlt: "A giant worm emerging from desert sand.",
        imgClass: "top",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Tidal Leviathan",
        class: "Water",
        health: 30,
        maxHealth: 30,
        attackDamage: 25,
        description: "An ancient sea monster capable of creating enormous tidal waves.",
        imageSrc: "images/tidal-leviathan.jpg",
        imageAlt: "A gigantic sea monster surrounded by waves.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Celestial Healer",
        class: "Light",
        health: 20,
        maxHealth: 20,
        attackDamage: 0,
        description: "A divine healer who restores 8 health to an allied card.",
        imageSrc: "images/celestial-healer.jpg",
        imageAlt: "A glowing celestial being holding a healing staff.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Spirit Guardian",
        class: "Support",
        health: 25,
        maxHealth: 25,
        attackDamage: 0,
        description: "A protective spirit that grants an allied card 5 temporary health.",
        imageSrc: "images/spirit-gaurdian.jpg",
        imageAlt: "A glowing spirit protecting an ally.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Ancient Druid",
        class: "Nature",
        health: 18,
        maxHealth: 18,
        attackDamage: 0,
        description: "A master of nature who restores 5 health to every allied card.",
        imageSrc: "images/ancient-druid.png",
        imageAlt: "An elderly druid surrounded by nature.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Timekeeper",
        class: "Magic",
        health: 15,
        maxHealth: 15,
        attackDamage: 0,
        description: "A mysterious mage who allows an allied card to take another turn.",
        imageSrc: "images/timekeeper.jpg",
        imageAlt: "A mysterious mage holding an enchanted clock.",
        imgClass: "top",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    },
    {
        name: "Arcane Shield",
        class: "Special",
        health: 30,
        maxHealth: 30,
        attackDamage: 0,
        description: "An enchanted barrier that absorbs the next 10 damage dealt to an allied card.",
        imageSrc: "images/arcane-sheild.png",
        imageAlt: "A magical shield surrounded by arcane energy.",
        imgClass: "middle",
        attacked: function () {
            if (this.health > 0) {
                this.health -= 5;
                if (this.health < 0) {
                    this.health = 0;
                }
            }
        },
        heal: function () {
            if (this.health < this.maxHealth) {
                this.health++;
            }
        }
    }
];

// The functions below are for the home page and list page. 
const cardHomeContainers = document.querySelectorAll(".mobile-home-cards");
const cardList = document.querySelector("#card-list");

const randomIndex = Math.floor(Math.random() * cards.length);

function cardTemplate(card) {
    return `
    <section class="card" aria-label="Game Card">
        <img class="card-img ${card.imgClass}" src="${card.imageSrc}" alt="${card.imageAlt}">

        <h1 class="name">${card.name}</h1>

        <div class="stats">
            <p class="class">Class: ${card.class}</p>
            <p class="health">Health: ${card.health}/${card.maxHealth}</p>
            <p class="attackDamage">Attack: ${card.attackDamage}</p>
        </div>

        <div class="description-container">
            <p class="card-description"><em>${card.description}</em></p>
        </div>
    </section>
    `
}

function renderCardHome(card) {
    let html = cardTemplate(card);
    cardHomeContainers.forEach(container => {
        container.innerHTML = html;
    });
}

// I use .map in the function below.
function renderCardsList() {
    cardList.innerHTML = cards.map(cardTemplate).join("");
}

function init() {
    if (cardHomeContainers) {
        renderCardHome(cards[randomIndex]);
    }

    if (cardList) {
        renderCardsList();
    }
}

init();


// Below is for the simulation page.

function simulationCardTemplate(card, cardId) {
    return `
    <section class="card simulation-cards" data-card-id="${cardId}" aria-label="Game Card">
        <div class="buttons">
            <button type="button" class="attacked-button">Deal 5 Damage</button>
            <button type="button" class="heal-button">Heal 1</button>
        </div>
    
        <img class="card-img ${card.imgClass}" src="${card.imageSrc}" alt="${card.imageAlt}">

        <h1 class="name">${card.name}</h1>

        <div class="stats">
            <p class="class">Class: ${card.class}</p>
            <p class="health">Health: ${card.health}/${card.maxHealth}</p>
            <p class="attackDamage">Attack: ${card.attackDamage}</p>
        </div>

        <div class="description-container">
            <p class="card-description"><em>${card.description}</em></p>
        </div>
    </section>
    `;
}

const generateButton = document.querySelector("#generate-button");
const removeButton = document.querySelector("#remove-button");
const cardSimulationContainer = document.querySelector("#card-sim-container");

// Store independently generated card objects
const cardInstances = new Map();
let nextCardId = 0;

// Generate and render a card
function renderCardSimulation(card) {
    const cardId = nextCardId++;

    cardInstances.set(cardId, card);

    let html = simulationCardTemplate(card, cardId);

    // Append the new card without rebuilding existing cards
    cardSimulationContainer.insertAdjacentHTML('beforeend', html);
}

generateButton.addEventListener('click', () => {
    let randomIndexSim = Math.floor(Math.random() * cards.length);

    // Create an independent copy of the original card
    let generatedCard = { ...cards[randomIndexSim] };

    renderCardSimulation(generatedCard);
});

removeButton.addEventListener('click', () => {
    const lastCard = cardSimulationContainer.lastElementChild;

    if (lastCard) {
        const cardId = Number(lastCard.dataset.cardId);
        cardInstances.delete(cardId);
        lastCard.remove();
    }
});

// Card button events (event delegation)
cardSimulationContainer.addEventListener('click', (event) => {

    const cardElement = event.target.closest(".card");

    if (!cardElement) return;

    const clickedButton = event.target.closest("button");

    if (!clickedButton || !cardElement.contains(clickedButton)) return;

    const cardId = Number(cardElement.dataset.cardId);
    const card = cardInstances.get(cardId);

    if (!card) return;

    if (clickedButton.classList.contains("attacked-button")) {
        card.attacked();
    } else if (clickedButton.classList.contains("heal-button")) {
        card.heal();
    } else {
        return;
    }

    cardElement.querySelector(".health").textContent = `Health: ${card.health}/${card.maxHealth}`;
});