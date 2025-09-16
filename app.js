let amigos = [];

function agregarAmigo(){

    let amigoNuevo = document.getElementById("amigo").value;

    if(amigoNuevo != ""){
        let amigoNuevo = document.getElementById("amigo").value;
        amigos.push(amigoNuevo);

        let listaAmigos = document.getElementById("listaAmigos"); 

        listaAmigos.innerHTML = "";
        let i = 0;
        while(i < amigos.length){
            listaAmigos.innerHTML += "<li>"+ amigos[i] + "</li>"
            i++;
        }

        document.getElementById("amigo").value = "";

    }else{
        alert("Ingresa un nombre valido");
    }   
}

function sortearAmigo(){

    let numeroGanador = Math.floor(Math.random() * amigos.length);
    let ganador = amigos[numeroGanador];
    let resultado = document.getElementById("resultado");
    listaAmigos.innerHTML = "";
    resultado.innerHTML = "<li>" +  "El ganador es: " + ganador + "</li>";
}