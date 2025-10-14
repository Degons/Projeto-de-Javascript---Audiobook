const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const textoCapitulo = document.getElementById("capitulo");
const audio = document.getElementById("audio-capitulo");
const qtdCapitulos = 10;

let taTocando = false;
let capituloAtual = 1;

function tocarFaixa(){
    audio.play();
    taTocando = true;
    botaoPlayPause.classList.add("tocando");
    textoCapitulo.innerText = "Capitulo "+ capituloAtual;
};
function pausarFaixa(){
    audio.pause();
    taTocando = false;
    botaoPlayPause.classList.remove("tocando");
    textoCapitulo.innerText = "Capitulo "+ capituloAtual;
};
function tocarOuPausar(){
    if(taTocando === true){
        pausarFaixa();
    }else{
        tocarFaixa();
    }
};

function proximoCapitulo(){

    if(capituloAtual < qtdCapitulos){
        capituloAtual = capituloAtual + 1;
    }else{
        capituloAtual = 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";
    pausarFaixa();
};
function capituloAnterior(){
    if(capituloAtual === 1){
        capituloAtual = qtdCapitulos;
    }else{
        capituloAtual = capituloAtual - 1;
    }
    audio.src = "./audios/" + capituloAtual + ".mp3";
    pausarFaixa();
};

botaoPlayPause.addEventListener('click', tocarOuPausar);
botaoCapituloAnterior.addEventListener('click', capituloAnterior);
botaoProximoCapitulo.addEventListener('click', proximoCapitulo);