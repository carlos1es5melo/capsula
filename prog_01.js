function calcularVolCilindro(raio, alturaCil, PI){
    return PI * (raio ** 2)  * alturaCil
}

function calcularVolEsfera(raio, PI){
    return 4 * (1/3) * PI * raio ** 3
}

function calcularVolTotal(volumeEsfera, volumeCilindro){
    return volumeEsfera + volumeCilindro
}

function calcularTanque(largura, comprimento, altura){
    return largura * comprimento * altura
}

function calcularCustoCapsula(volumeCapsula){
    let preco = 0.005
    return volumeCapsula * preco 
}

function calcularCustoTanque(volumeTanque){
    return volumeTanque * 5000
}

function calcularCustoTotal(custoTanque, custoCapsula){
    return custoTanque * custoCapsula
}

let resposta = document.getElementById('resposta')

function principal(){
    const PI = 3.14
    let raio = Number(document.getElementById('raio').value)
    let alturaCil = Number(document.getElementById('alturaCil').value)
    
    let largura = Number(document.getElementById('largura').value)
    let comprimento = Number(document.getElementById('comprimento').value)
    let altura = Number(document.getElementById('altura').value)

    let volumeEsfera = calcularVolEsfera(raio, PI)
    let volumeCilindro = calcularVolCilindro(raio, alturaCil, PI)
    let volumeTanque = calcularTanque(largura, comprimento, altura)

    let volumeCapsula = calcularVolTotal(volumeEsfera, volumeCilindro)
    let custoTanque = calcularCustoTanque(volumeTanque)

    let custoCapsula = calcularCustoCapsula(volumeCapsula)

    let custoTotal = calcularCustoTotal(custoTanque, custoCapsula)

    console.log(`o custo da capsula será de ${custoCapsula}, onde em um tanque de ${volumeTanque} metros, o custo total será de ${custoTotal}`)
    resposta.innerHTML = ``
    resposta.innerHTML += `o custo da capsula será de ${custoCapsula}, onde em um tanque de ${volumeTanque} metros, o custo total será de ${custoTotal}`
}

principal()