function game(params) {
    var jogador;
    var maquina;
    var r;

    jogador = document.getElementById('jogador').value;

    maquina = Math.ceil(Math.random() * 3);


    if (jogador == maquina) {
        document.getElementById("r").innerHTML = "Empate"
    }
   else if (jogador == 1 && maquina == 3) {
    document.getElementById("r").innerHTML = "jogador ganhou";
   }
   else if (jogador == 2 && maquina == 1) {
    document.getElementById("r").innerHTML = "jogador ganhou";
   }
   else if (jogador == 3 && maquina == 2) {
    document.getElementById("r").innerHTML = "jogador ganhou";
   }
    else {
        document.getElementById("r").innerHTML = "maquina levou a melhor";
    }
}