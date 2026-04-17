const capaCarga = document.getElementById('capa-carga');
const activadorCarga = document.getElementById('activador-carga');
const contenedorNarrativo = document.getElementById('particulas-fondo');
const escenas = document.querySelectorAll('.escena');
const audioGaleria = document.getElementById('audio-pre-galeria');
const audioFinal = document.getElementById('audio-vortice-final');
const btnFinal = document.getElementById('btn-descubrir');
const escenaInfinita = document.getElementById('escena-infinita-canvas');
const lienzo = document.getElementById('lienzo-vortice');
const ctx = lienzo.getContext('2d');

let indiceEscena = 0;
let particulasNoche = [];
let particulasEternas = [];

activadorCarga.addEventListener('click', iniciarCargaRomantica);

function iniciarCargaRomantica() {
    activadorCarga.style.pointerEvents = 'none';
    activadorCarga.innerText = "Iniciando...";
    
    iniciarAudioSuave(audioGaleria);
    
    setTimeout(() => {
        capaCarga.classList.add('desvanecido');
        setTimeout(iniciarHistoriaFluida, 1500);
    }, 1000);
}

function iniciarHistoriaFluida() {
    ajustarLienzo();
    window.addEventListener('resize', ajustarLienzo);
    generarParticulasCSSNoche();
    
    mostrarEscenaActual();
}

function mostrarEscenaActual() {
    if (indiceEscena < escenas.length) {
        escenas[indiceEscena].classList.add('activa');
        
        let tiempoDeEspera = 5500;

        if (indiceEscena === 0) {
            tiempoDeEspera = 4500;
        } else if (indiceEscena === 1) {
            setTimeout(() => {
                document.body.classList.add('amanecer');
            }, 2000);
            tiempoDeEspera = 6500;
        } else if (indiceEscena === 3) {
            tiempoDeEspera = 7000;
        } else if (indiceEscena === 5) {
            tiempoDeEspera = 6000;
        } else if (indiceEscena === 6 || indiceEscena === 7) {
            tiempoDeEspera = 8000;
        } else if (indiceEscena === 9) {
            return; 
        }

        setTimeout(avanzarEscenaAutomatico, tiempoDeEspera);
    }
}

function avanzarEscenaAutomatico() {
    escenas[indiceEscena].classList.remove('activa');
    escenas[indiceEscena].classList.add('pasada');
    
    indiceEscena++;
    
    setTimeout(mostrarEscenaActual, 1500);
}

function generarParticulasCSSNoche() {
    for (let i = 0; i < 40; i++) {
        const particula = document.createElement('div');
        particula.classList.add('particula-css-fondo');
        
        const tamano = Math.random() * 5 + 1;
        particula.style.width = `${tamano}px`;
        particula.style.height = `${tamano}px`;
        particula.style.left = `${Math.random() * 100}vw`;
        particula.style.bottom = `-10px`;
        particula.style.animation = `flotarNoche ${Math.random() * 10 + 5}s linear infinite`;
        particula.style.animationDelay = `${Math.random() * 5}s`;
        
        contenedorNarrativo.appendChild(particula);
        particulasNoche.push(particula);
    }
}

function iniciarAudioSuave(audioElemento) {
    audioElemento.volume = 0;
    audioElemento.play().then(() => {
        let vol = 0;
        const intervalo = setInterval(() => {
            if (vol < 0.7) {
                vol += 0.05;
                audioElemento.volume = vol;
            } else {
                clearInterval(intervalo);
            }
        }, 150);
    }).catch(e => console.log("Audio no permitido aún"));
}

function pausarAudioSuave(audioElemento, callback) {
    let vol = audioElemento.volume;
    const intervalo = setInterval(() => {
        if (vol > 0.1) {
            vol -= 0.05;
            audioElemento.volume = vol;
        } else {
            clearInterval(intervalo);
            audioElemento.pause();
            if (callback) callback();
        }
    }, 100);
}

btnFinal.addEventListener('click', () => {
    pausarAudioSuave(audioGaleria);
    btnFinal.style.pointerEvents = 'none';
    
    escenas[indiceEscena].classList.remove('activa');
    escenas[indiceEscena].classList.add('pasada');
    
    setTimeout(() => {
        escenaInfinita.classList.add('visible');
        particulasNoche.forEach(p => p.style.opacity = '0');
        iniciarAudioSuave(audioFinal);
        iniciarVorticeEterno();
    }, 2000);
});

function ajustarLienzo() {
    lienzo.width = window.innerWidth;
    lienzo.height = window.innerHeight;
}

class ParticulaEterna {
    constructor() {
        this.reiniciar();
    }

    reiniciar() {
        this.x = lienzo.width / 2;
        this.y = lienzo.height / 2;
        this.tamano = Math.random() * 2 + 0.5;
        this.angulo = Math.random() * Math.PI * 2;
        this.velocidad = Math.random() * 2 + 1;
        this.distanciaMax = Math.max(lienzo.width, lienzo.height) * 0.6;
        this.distanciaActual = 0;
        this.opacidad = Math.random() * 0.5 + 0.5;
        this.color = Math.random() > 0.5 ? '#ff4d6d' : '#fff0f3';
    }

    actualizar() {
        this.distanciaActual += this.velocidad;
        this.x = (lienzo.width / 2) + Math.cos(this.angulo) * this.distanciaActual;
        this.y = (lienzo.height / 2) + Math.sin(this.angulo) * this.distanciaActual;

        if (this.distanciaActual > this.distanciaMax) {
            this.reiniciar();
        }

        this.angulo += 0.005; 
        this.opacidad -= 0.002;
    }

    dibujar() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.tamano, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = Math.max(0, this.opacidad);
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff4d6d';
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }
}

function iniciarVorticeEterno() {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    for (let i = 0; i < 200; i++) {
        particulasEternas.push(new ParticulaEterna());
    }
    animarVortice();
}

function animarVortice() {
    ctx.fillStyle = 'rgba(5, 4, 4, 0.1)'; 
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    
    particulasEternas.forEach(particula => {
        particula.actualizar();
        particula.dibujar();
    });
    
    requestAnimationFrame(animarVortice);
}