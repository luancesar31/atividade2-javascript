function atividade1(){ 
   let A = prompt('Digite A: ')
   let B = prompt('Digite B: ')
   let C = prompt('Digite C: ')

   if (A + B < C) {
    alert("A soma de A + B é menor que C");
   } else {
    alert("A soma de A + B é maior que C");
   }
}

function atividade2(){ 
    let numero = prompt('Digite um número: ')

    if (numero % 2 == 0) {
        alert('O número é par')
    } else {
        alert('O número é ímpar')
    }
}

function atividade3(){
    let A = prompt('Digite A: ')
    let B = prompt('Digite B: ')
    let C 

    if (A == A) {
        C = parseFloat(Aa) + parseFloat(B)
    } else {
        C = B * B
    }
alert('O valor de C é: ' +C);
}

function atividade4(){
    let numeroo = prompt('Digite um número: ')

    if (numeroo > 0) {
        alert('o dobro é: '+ (numeroo * 2))
    } else {
        alert('o triplo é: ' + (numeroo * 3));
    }
}

function atividade5(){
    let variavel = prompt('Digite uma variável: ')

    if (variavel %2 == 0) {
        variavel = variavel + 5
    } else {
        variavel = variavel + 8
    }

alert('Resultado: ' + variavel);
}

function atividade6(){
    let altura = prompt('Digite sua altura: ')
    let sexo = prompt('Digite seu sexo (Masculino ou Feminino): ')
    let pesoIdeal

    if (sexo == 'Masculino') {
        pesoIdeal = (72.7 * altura) - 58
    } else if (sexo == 'Feminino') {
        pesoIdeal = (62.1 * altura) - 44.7
    } else {
        alert('Algo deu errado. Tente novamente!')
}

alert("Seu peso ideal é: " + pesoIdeal)
}

function atividade7 (){
    let seupeso = prompt('Digite seu peso: ')
    let suaaltura = prompt('Digite sua altura: ')
    let imc = seupeso / (suaaltura * suaaltura)
    alert('Seu IMC é: ' +imc)

    if (imc < 18.5) {
        alert('Você está baixo do peso')
    } else if (imc >= 18.5 && imc < 25) {
        alert('Seu peso está normal')
    } else if (imc >= 25 && imc < 30) {
        alert('Você está acima do peso')
    } else {
        alert('Obeso')
    }
}
