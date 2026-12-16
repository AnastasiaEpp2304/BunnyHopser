const rabbit = document.getElementById("rabbit");
function setSkin(number) {
    rabbit.src = "img/rabbit" + number + ".png";
}
const carrot = document.getElementById("carrot");
const apfel = document.getElementById("apfel");
const strawberry = document.getElementById("strawberry")
strawberry.style.display = "none";;
setTimeout(() => {

    strawberry.style.display = "block";

    strawberry.style.left =
        Math.random() * (window.innerWidth - 50) + "px";

    strawberry.style.top =
        Math.random() * (window.innerHeight - 50) + "px";

}, 10000);

const shopBtn = document.getElementById("shopBtn");
const skinMenu = document.getElementById("skinMenu");

shopBtn.addEventListener("click", () => {

    if (skinMenu.style.display === "block") {
        skinMenu.style.display = "none";
    } else {
        skinMenu.style.display = "block";
    }

});

let boughtSkins = [1];

function setSkin(number) {

    if (boughtSkins.includes(number)) {
        if (number === 1) {
            rabbit.src = "img/rabbit.png";
        } else {
            rabbit.src = "img/rabbit" + number + ".png";
        }
        return;
    }

    if (number === 2 && score < 10) {
        alert("Нужно 10 очков!");
        return;
    }

    if (number === 3 && score < 20) {
        alert("Нужно 20 очков!");
        return;
    }

    if (number === 4 && score < 30) {
        alert("Нужно 30 очков!");
        return;
    }

    if (number === 5 && score < 40) {
        alert("Нужно 40 очков!");
        return;
    }

    if (number === 6 && score < 50) {
        alert("Нужно 50 очков!");
        return;
    }

    if (number === 2) score -= 10;
    if (number === 3) score -= 20;
    if (number === 4) score -= 30;
    if (number === 5) score -= 40;
    if (number === 6) score -= 50;

    boughtSkins.push(number);

    scoreText.textContent = "Punkte: " + score;

    if (number === 1) {
        rabbit.src = "img/rabbit.png";
    } else {
        rabbit.src = "img/rabbit" + number + ".png";
    }
}


setTimeout(() => {
    apfel.style.display = "block";

    apfel.style.left =
        Math.random() * (window.innerWidth - apfel.offsetWidth) + "px";

    apfel.style.top =
        Math.random() * (window.innerHeight - apfel.offsetHeight) + "px";
}, 10000);

const scoreText = document.getElementById("score");

let score = 0;

let x = 700;
let y = 300;

let rabbitSize = 80;

function growRabbit() {
    rabbitSize = Math.min(rabbitSize + 5, 400);

    rabbit.style.width = rabbitSize + "px";
    rabbit.style.height = rabbitSize + "px";
}

rabbit.style.width = rabbitSize + "px";
rabbit.style.height = rabbitSize + "px";


const keys = {};

document.addEventListener("keydown", (e) => {
    keys[e.code] = true;
});

document.addEventListener("keyup", (e) => {
    keys[e.code] = false;
});

function game() {

const speed = getSpeed();

if (keys["KeyD"]) x += speed;
if (keys["KeyA"]) x -= speed;
if (keys["KeyW"]) y -= speed;
if (keys["KeyS"]) y += speed;
	
if (keys["KeyD"]) {
    rabbit.style.transform = "scaleX(1)";
}

if (keys["KeyA"]) {
    rabbit.style.transform = "scaleX(-1)";
}

    if (x < 0) x = 0;
    if (y < 0) y = 0;
	
	if (x > window.innerWidth - rabbitSize)
    x = window.innerWidth - rabbitSize;

	if (y > window.innerHeight - rabbitSize)
    y = window.innerHeight - rabbitSize;

    if (x > 1900 - rabbit.offsetWidth) {
        x = 1900 - rabbit.offsetWidth;
    }

    if (y > 960 - rabbit.offsetHeight) {
        y = 960 - rabbit.offsetHeight;
    }

    rabbit.style.left = x + "px";
    rabbit.style.top = y + "px";
	updateAuraPosition();
	
    const rabbitRect = rabbit.getBoundingClientRect();
    const carrotRect = carrot.getBoundingClientRect();
    const apfelRect = apfel.getBoundingClientRect();

    if (
        rabbitRect.left + 30 < carrotRect.right &&
        rabbitRect.right - 30 > carrotRect.left &&
        rabbitRect.top + 30 < carrotRect.bottom &&
        rabbitRect.bottom - 30 > carrotRect.top
    ) {

        growRabbit();

        score += getAuraMultiplier();
        scoreText.textContent = "Punkte: " + score;

        carrot.style.left =
            Math.random() * (window.innerWidth - carrot.offsetWidth) + "px";

        carrot.style.top =
            Math.random() * (window.innerHeight - carrot.offsetHeight) + "px";
    }

    if (
        rabbitRect.left + 30 < apfelRect.right &&
        rabbitRect.right - 30 > apfelRect.left &&
        rabbitRect.top + 30 < apfelRect.bottom &&
        rabbitRect.bottom - 30 > apfelRect.top
    ) {
		growRabbit();
		
        score += 3* getAuraMultiplier();
        scoreText.textContent = "Punkte: " + score;

        apfel.style.display = "none";

setTimeout(() => {
    apfel.style.display = "block";

    apfel.style.left =
        Math.random() * (window.innerWidth - apfel.offsetWidth) + "px";

    apfel.style.top =
        Math.random() * (window.innerHeight - apfel.offsetHeight) + "px";
}, 5000);
    }
	
	const strawberryRect = strawberry.getBoundingClientRect();

if (
    strawberry.style.display === "block" &&
    rabbitRect.left + 30 < strawberryRect.right &&
    rabbitRect.right - 30 > strawberryRect.left &&
    rabbitRect.top + 30 < strawberryRect.bottom &&
    rabbitRect.bottom - 30 > strawberryRect.top
) {

    score += 10* getAuraMultiplier();

    scoreText.textContent = "Punkte: " + score;

    strawberry.style.display = "none";

    setTimeout(() => {
        strawberry.style.display = "block";

        strawberry.style.left =
            Math.random() * (window.innerWidth - strawberry.offsetWidth) + "px";

        strawberry.style.top =
            Math.random() * (window.innerHeight - strawberry.offsetHeight) + "px";
    }, 40000);
}

    requestAnimationFrame(game);
	
}
const aura = document.getElementById("aura");

let activeAura = 0;

const auras = {
    1: { image: "img/aura1.png", multiplier: 1.5 },
    2: { image: "img/aura2.png", multiplier: 2 },
    3: { image: "img/aura3.png", multiplier: 2.5 },
    4: { image: "img/aura4.png", multiplier: 3 },
    5: { image: "img/aura5.png", multiplier: 4 }
};

function equipAura(number) {
    if (!auras[number]) return;

    activeAura = number;
    aura.src = auras[number].image;
    aura.style.display = "block";
    updateAuraPosition();
}

function updateAuraPosition() {
    if (activeAura === 0) return;

    const rect = rabbit.getBoundingClientRect();

    // Аура на 30% больше кролика
    const size = rect.width * 1.3;

    aura.style.width = size + "px";
    aura.style.height = size + "px";

    // Центрируем ауру
    aura.style.left =
        window.scrollX + rect.left + rect.width / 2 - size / 2 + "px";

    aura.style.top =
        window.scrollY + rect.top + rect.height / 2 - size / 2 + "px";
}

function getAuraMultiplier() {
    return activeAura === 0 ? 1 : auras[activeAura].multiplier;
}

function removeAura() {
    activeAura = 0;
    aura.style.display = "none";
}

const auraBtn = document.getElementById("auraBtn");
const auraMenu = document.getElementById("auraMenu");

auraBtn.addEventListener("click", () => {
    auraMenu.classList.toggle("open");
});

let boughtAuras = [];

const auraPrices = {
    1: 30,
    2: 40,
    3: 50,
    4: 60,
    5: 100
};

const auraMultipliers = {
    1: 1.5,
    2: 2,
    3: 2.5,
    4: 3,
    5: 4
};

function buyAura(number) {

    if (!auras[number]) return;

    // Если аура уже куплена
    if (boughtAuras.includes(number)) {
        equipAura(number);
        return;
    }

    // Если не хватает очков
    if (score < auraPrices[number]) {
        alert("Du brauchst " + auraPrices[number] + " Punkte!");
        return;
    }

    // Покупаем ауру
    score -= auraPrices[number];

    boughtAuras.push(number);

    scoreText.textContent = "Punkte: " + score;

    // Надеваем ауру
    equipAura(number);
}

function getAuraMultiplier() {
    if (activeAura === 0) return 1;

    return auraMultipliers[activeAura];
}

function updateAuraShop() {
    const auraImages = document.querySelectorAll("#auraMenu img");

    auraImages.forEach((img, index) => {
        const number = index + 1;

        img.classList.remove("bought", "equipped");

        if (boughtAuras.includes(number)) {
            img.classList.add("bought");
        }

        if (activeAura === number) {
            img.classList.add("equipped");
        }
    });
}

let permanentSpeed = 1;
let boughtSpeeds = [];

const speedOptions = {
    1: { price: 20, multiplier: 1.5 },
    2: { price: 40, multiplier: 2 },
    3: { price: 70, multiplier: 3 },
    4: { price: 120, multiplier: 4 }
};

function buySpeed(number) {
    const option = speedOptions[number];

    if (!option) return;

    if (boughtSpeeds.includes(number)) {
        permanentSpeed = option.multiplier;
        return;
    }

    if (score < option.price) {
        alert("Du brauchst " + speedOptions[number] + " Punkte!");
        return;
    }

    score -= option.price;
    scoreText.textContent = "Punkte: " + score;

    boughtSpeeds.push(number);
    permanentSpeed = option.multiplier;
}

function getSpeed() {
    return 5 * permanentSpeed;
}

const speedBtn = document.getElementById("speedBtn");
const speedMenu = document.getElementById("speedMenu");

speedBtn.addEventListener("click", function() {
    if (speedMenu.style.display === "block") {
        speedMenu.style.display = "none";
    } else {
        speedMenu.style.display = "block";
    }
});

game();
