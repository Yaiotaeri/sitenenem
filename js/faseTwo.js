const texto = "Você conseguiu... ❤️";
const typing = document.getElementById("typing");
const btn = document.getElementById("surpresaBtn");
const mensagemFinal = document.getElementById("mensagemFinal");

let i = 0;

function efeitoDigitando(){
    if(i < texto.length){
        typing.innerHTML += texto.charAt(i);
        i++;
        setTimeout(efeitoDigitando, 80);
    }
}

efeitoDigitando();

btn.addEventListener("click", () => {

    mensagemFinal.innerHTML = "Essa surpresa é só o começo 💖";

    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);

    }, 300);
});