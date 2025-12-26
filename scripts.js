let tempo = new Date();
tempo.setHours(0, 30, 0);
let intervalo;
const display = document.getElementById('timer');
const texto = document.getElementById('status');
const button = document.getElementById('button');
const bip = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
let modoFoco = true;

function atualizarDisplay() {
    display.innerHTML = tempo.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
}

atualizarDisplay();

function start() {

    if (intervalo) return;

    intervalo = setInterval(() => {
        tempo.setSeconds(tempo.getSeconds() - 1);
        const showTime = tempo.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        display.innerHTML = showTime;

        const segundosRestantes = tempo.getSeconds() + (tempo.getMinutes() * 60);

        if (segundosRestantes <= 10 && segundosRestantes > 0) {
            display.style.color = "red";
            display.style.textShadow = "8px 5px 10px red";
            display.style.fontWeight = "bold";
            bip.currentTime = 0;
            bip.play();
        }

        if (segundosRestantes === 0) {
            clearInterval(intervalo);
            intervalo = null;

            modoFoco = !modoFoco;
            if (modoFoco) {
                tempo.setHours(0, 30, 0);
                texto.innerHTML = "Modo foco";
            } else {
                tempo.setHours(0, 5, 0);
                texto.innerHTML = "Modo descanso";
            }

            display.style.color = "#61c747";
            atualizarDisplay();

            console.log("Transição ok!");
        }

    }, 1000);
}

function reset() {
    clearInterval(intervalo);
    intervalo = null;
    tempo.setHours(0, 30, 0);
    display.style.color = "#61c747";
    atualizarDisplay();
}