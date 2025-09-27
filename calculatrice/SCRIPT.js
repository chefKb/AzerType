
function somme(a,b){
    // retourner la somme des nombres saisis 
    return Number(a)+Number(b)
}
function difference(a,b){
    return Number(a)-Number(b)
} 
function quotient(a,b){
    if (Number(b) === 0) {
        throw new Error("Erreur : division par zéro !")
    }
    return Number(a)/Number(b)
}
function produit(a,b){
    return Number(a)*Number(b)
}
/* helper : met le texte dans la zone. 
   Si c'est exactement "0", on enveloppe dans un <span> qui clignote */
function setResultText(text){
    let zone = document.querySelector(".zoneResultat")
    if (!zone) return
    if (text === "0") {
        zone.innerHTML = '<span class="zero clignote">0</span>'
    } else {
    zone.textContent = text
    }
}

function afficherSaisie(saisie){
    // recupération de la zone où doit s'afficher les caractères saisis et le resultat
    let zoneResultat = document.querySelector(".zoneResultat")
   
    // liste des opérateurs
    let operators = new Set(["+", "-", "x", "/", "x10^"]);
    if (zoneResultat.innerText === "0"){
        // ajouter l’effet clignotant si le texte est 0
        setResultText("0")
        if(saisie === "0"){
            // si on clique sur 0 malgré que la zone est initialisé à 0 
            // on affiche toujrs 0
            // zoneResultat.innerText = "0"
            setResultText("0")
        } else if (operators.has(saisie)){
            // opérateur → on garde 0 et on concatène
            // zoneResultat.innerText = "0" + saisie
            // dès qu'on ajoute un opérateur on arret le clignotement
            setResultText("0" + saisie)
        } else {
            // sinon, on remplace par la nouvelle saisie 
            // zoneResultat.innerText = saisie 
            // stop le clignotement si autre saisi que 0
            setResultText(saisie)
        }
    } else {
        //sinon, on concatène
        // zoneResultat.innerText += saisie
        setResultText(zoneResultat.innerHTML + saisie)
    }
}
let historique = []    //une liste pour mémorise résultat
// function afficherHistoriqueDansResultat(resultat) {
//     let zoneResultat = document.querySelector(".zoneResultat")
//     let ligne = document.createElement("div")
//     ligne.innerText = resultat
//     zoneResultat.appendChild(ligne)

//     // scroll automatique vers le bas
//     zoneResultat.scrollTop = zoneResultat.scrollHeight
// }

function operation() {
    let zoneResultat = document.querySelector(".zoneResultat")
    let expression = zoneResultat.innerText
    let resultat
    try{
        // identifier l'opération dans l'expression saisie
        if (expression.includes("+")) {
            let [a,b] = expression.split("+")
            resultat = somme(a,b)
        } else if (expression.includes("x10°")) {  // Vérifie si l’expression contient "x10^"
            
            // Séparer en deux parties : avant et après x10^
            let [base, expo] = expression.split("x10°")
            base = Number(base)
            expo = Number(expo)
            resultat = base * Math.pow(10, expo)
        } else if (expression.includes("-")) {
            let [a,b] = expression.split("-")
            resultat = difference(a,b)
        } else if (expression.includes("x")) {
            let [a,b] = expression.split("x")
            resultat = produit(a,b)
        } else if (expression.includes("/")) {
            let [a,b] = expression.split("/")
            resultat = quotient(a,b)
        }else {
            // sinon, juste convertir en nombre
            resultat = Number(expression)
        }

        console.log(resultat)
        // afficher le resultat dans la zone resultat
        zoneResultat.innerText = resultat
        historique.unshift(resultat) // mémoriser le résultat dans l'historique
        console.log("historique:", historique)
        // afficherHistoriqueDansResultat(resultat)
    } catch(erreur){
        // gérer l'erreur causée par quotient()
        console.error(erreur.message)
        zoneResultat.innerText = erreur.message
    }
} 

function calcule(){
    let zoneResultat = document.querySelector(".zoneResultat")
    let boutons = document.querySelectorAll("button")
    console.log(boutons)
    console.log(zoneResultat)

    // une boucle qui va permettre d'ecouter le click de tous les boutons et afficher leurs valeurs dans la zoneResultat
    boutons.forEach((btn) => {
        // empêcher le comportement par défaut (submit)
        btn.setAttribute("type", "button")

        btn.addEventListener("click", (event) => {
            // teste des boutons 
            switch(event.target.innerText){
                case "DEL":
                    if(zoneResultat.innerText.length === 1){
                        // si la zone ne contient qu'un seul caractere 
                        // alors on affiche toujours 0                        
                        // zoneResultat.innerText = "0"
                        setResultText("0")
                    } else{
                        // Supprimer le dernier caractère saisi 
                        zoneResultat.innerText = zoneResultat.innerText.slice(0, -1)
                    }
                    break
                case"AC" :
                    // rénitialisation de la zone   
                    // zoneResultat.innerText = "0"
                    setResultText("0")
                    break
                case "=": 
                    // appel de la fonction opération
                    operation()
                    break
                case "Ans":
                    if(historique[0] != undefined){
                        // insérer le dernier resultat 
                        zoneResultat.innerText = historique[0] 
                    }else{
                        zoneResultat.innerText = "pas d'historique"
                    }
                    break
                case "x10^":
                    zoneResultat.innerText += "x10^"
                    break
                default :
                    // Tous les autres boutons (chiffres ou opérateurs) s'ajoutent
                    console.log(event.target.innerText) // affiche le texte du bouton cliqué dans la console
                    afficherSaisie(event.target.innerText) // affiche le texte du bouton cliqué dans la zone résultat
            } 
        })
    })
}        

calcule()
