function StartGame() {
    const numero = Math.floor(Math.random() * 100) + 1
    alert("Pensei em um número entre 1 a 100. Tente adivinhar !")
    let palpite = prompt(`Qual é o seu palpite?`)
    while (palpite != numero) {
        if (palpite < numero) {
            alert("O número é maior")
        } else {
            alert("O número é menor")
        }
    palpite = prompt("Qual é seu palpite")
    }
    alert("Você acertou")
}