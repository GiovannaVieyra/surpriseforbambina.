const messages = [
    "Hola amor",
    "Esta es mi pequeña sorpresa",
    "Yo se que no es la gran cosa",
    "Y que no es lo unico que te mereces",
    "Pero nunca me voy a cansar de decirte las mismas cosas de formas diferentes",
    "Esta es con totoro de fondo",
    "Se que estas pasando por momentos raros",
    "Pero quiero que sepas que te extraño mucho",
    "Que siempre estas en mis pensamientos",
    "Que muero por abrazarte el viernes",
    "Pero tambien toda la vida",
    "Quiero que sepas que me levanto todos los dias pensando en lo lindo que es cuando me despertas vos",
    "Porque mi vida es mas bonita desde que llegaste vos",
    "Quiero recordarte que no estas sola",
    "Que tenes los brazos a los cuales siempre quiero volver",
    "Que a pesar de todo lo que viviste sos muy fuerte",
    "Capaz y tambien muy valiente",
    "Sos tantas cosas que decir que sos hermosa es lo de menos",
    "Pero si me permitis decirlo, sos la mujer mas hermosa que conozco",
    "Ansio vernos de nuevo para poder darte muchos besitos",
    "Estamos lejos pero siempre voy a ser tu valentine",
    "¿Querés ser el mio?"
];

let currentIndex = 0;

const messageElement = document.getElementById("message");
const buttonsDiv = document.getElementById("buttons");

let yesSize = 1;
let noSize = 1;

function createFinalButtons() {
    buttonsDiv.innerHTML = `
        <button id="yesBtn">Sí </button>
        <button id="noBtn">No </button>
    `;

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    yesBtn.addEventListener("click", () => {
        messageElement.textContent = "YEEEEEIIIIIIII, te amo bambina";
        confetti({
            particleCount: 200,
            spread: 90,
            origin: { y: 0.6 }
        });
        buttonsDiv.innerHTML = "";
    });

    noBtn.addEventListener("click", () => {
        noSize -= 0.2;
        yesSize += 0.2;

        noBtn.style.transform = `scale(${noSize})`;
        yesBtn.style.transform = `scale(${yesSize})`;

        if (noSize <= 0.3) {
            noBtn.style.display = "none";
        }
    });
}

buttonsDiv.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex < messages.length) {
        messageElement.textContent = messages[currentIndex];
    }

    if (currentIndex === messages.length - 1) {
        createFinalButtons();
    }

});

const video = document.getElementById("bgVideo");
const music = document.getElementById("bgMusic");
const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click", () => {
    video.play();
    music.play();
    soundBtn.style.display = "none";

});
