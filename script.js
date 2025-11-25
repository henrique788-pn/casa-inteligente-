// ### congigurando o broker MQTT PARA O NAVEGADOR 
const MQTT_URL = "wss://test.mosquitto.org:8081";

const clienteld = "web-casa-inteligente-henrique";


// ### Criando o cliente MQTT do navegador, POREM ainda não estamos conectados ao BROKER 
// const cliente = mqtt.connect(MQTT_URL, {
//     clienteld,
//     clean: true,
//     connectTimeout: 4000,
// });

// ############ Variaveis dos dispositivos 
const lampSalaInput = document.getElementById("lamp-sala");
const lampSalaTexto = document.getElementById("lamp-sala-texto")

const cortSalaInput = document.getElementById("cortinaligada")
const cortSalaTexto = document.getElementById("cort-sala")
// ######## Alterando estado dos dispositivos

// pegando o evento de mudança do botão (ligado/desligado)
lampSalaInput.addEventListener("change", () => {

    // verifica se o botão esta como ligado
    const ligado = lampSalaInput.checked === true;

    if (ligado === true){
        console.log("lampada ligada");
        lampSalaTexto.innerHTML = "ligado";
    } else {
        console.log("lampada desligada");
        lampSalaTexto.innerHTML = "Desligado";
    }
});

// ########### Alterando o estado da cortina 
// pegando o evento de mudança do botão (ligado/desligado)
cortSalaInput.addEventListener("change", () => {
    // verifica se o botão esta como ligado
    const ligado = cortSalaInput.checked === true;

    if (ligado === true){
        console.log("Cortina aberta");
        cortSalaTexto.innerHTML = "aberta";
    } else {
        console.log("cortina fechada");
        cortSalaTexto.innerHTML = "fechada";
    }
});



// ### chamando um evento do js do tipo "DOMContentLoaded", que é o evento que acontece 
//      após toda a minha página de HTML ser carregada
// document.addEventListener("DOMContentLoaded", () => {
//     console.log("Página carregada com sucesso  ✅... conectando ao mosquito!");

//     // ### Estabelecendo a conexão com o broker mqtt
//     cliente.on("connect", () => {
//         console.log("Conexão estabelecida com sucesso ✅!");
//         console.log("Cliente conectado: ", clienteld);

//         // ### criando um topico para acessar mensagens do MQTT
//         const topicoTeste = "teste/henrique";
        
//         // ### recebendo mensagens do topico criando 
//         cliente.subscribe(topicoTeste);
//     });

//     // ### Preparando mensagem de erro caso algo aconteça 
//     cliente.on("error", (erro) => {
//         console.error("Erro ao conectar ao broker MQTT 🚫!");
//         console.error(erro);
// });

// // ### Recebendo as mensagem dos tópicos assinados no MQTT pelo cliente 
// cliente.on("message", (topico,mensagem) => {
//     console.log("Topico recebido: ", topico);
//     console.log("Mensagem recebido:", mensagem);
// });
// });


