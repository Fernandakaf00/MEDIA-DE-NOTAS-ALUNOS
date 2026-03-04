
document.getElementById("btn-calcular").addEventListener("click", function () {

let num1 = Number(document.getElementById("nota1").value);
let num2 = Number(document.getElementById("nota2").value);
let resultado = document.getElementById("Resultado");
let media= (num1 + num2) / 2;


if (media <=4.5) {
    resultado.textContent = "Média do aluno: " + media + "    |     ALUNO REPROVADO";

} else if (media <= 6.5) {
    resultado.textContent = "Média do aluno: " + media + "    |     ALUNO EM RECUPERAÇÃO";

} else {
    resultado.textContent = "Média do aluno: " + media + "    |     ALUNO APROVADO";
    }
});












