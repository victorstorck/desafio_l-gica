
let nomeHeroi = "Victor"
let xpHeroi = 2000

switch(xpHeroi){
    case xpHeroi < 1000:
        rank: "Ferro"
        break
    case xpHeroi > 1001 <= 2000:
        rank: "Bronze"
        break
    case xpHeroi > 2001 <= 5000:
        rank: "Prata"
        break
    case xpHeroi > 5001 <= 7000:
        rank: "Ouro"
        break
    case xpHeroi > 7001 <= 8000:
        rank: "Platina"
        break
    case xpHeroi > 8001 <= 9000:
        rank: "Ascendente"
        break
    case xpHeroi > 9001 <= 10000:
        rank: "Imortal"
        break
    case xpHeroi > 10001:
        rank: "Radiante"
        break

    console.log("O Heroi de nome " + nomeHeroi, "está no nível " + xpHeroi)
    
}   