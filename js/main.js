const keySecret = "casa";

const form = document.getElementById("form");
const resposta = document.querySelector(".respost");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const input = document.getElementById("insertKey").value;

    if(input.toLowerCase() === keySecret){
        window.location.href = "faseTwo.html";
    } else {
        resposta.innerText = "Código errado!";
    }
});