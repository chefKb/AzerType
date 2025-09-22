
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

function afficherSaisie(saisie){
    // recupération de la zone où doit s'afficher les caractères saisis et le resultat
    let zoneResultat = document.querySelector(".zoneResultat")

    // afficher le caractère saisi et le nouveau caractère saisi à ce qui est déjà affiché
    zoneResultat.innerText += saisie
}
let dernierResultat    // mémorise le dernier résultat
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
        dernierResultat = resultat // mémoriser le résultat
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
                    // Supprimer le dernier caractère saisi 
                    zoneResultat.innerText = zoneResultat.innerText.slice(0, -1)
                    break
                case"AC" :
                    // supprimer le contenu de la zone resultat  
                    zoneResultat.innerText = ""
                    break
                case "=": 
                    // appel de la fonction opération
                    operation()
                    break
                case "Ans":
                    // insérer le dernier résultat
                    zoneResultat.innerText += dernierResultat 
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
