
// declaration d'une fonction afficherResultat pour afficher le resultat du joueur
function afficherResultat(score, nbreTotalMots){
    // affichage du score dans la zone score
    let spanScore = document.querySelector(".zoneScore span")
    let affichageScore = `${score} / ${nbreTotalMots}`
    spanScore.innerText = affichageScore
    console.log("votre score est: " + score+ "/"+ nbreTotalMots)
}

function afficherPopup() {
    let popupBackground = document.querySelector(".popupBackground")
    // La popup est masquée par défaut (display:none), ajouter la classe "active"
    // va changer son display et la rendre visible. 
    popupBackground.classList.add("active")
}
/**
 * Cette fonction cache la popup pour partager son score. 
 */
function cacherPopup() {
    let popupBackground = document.querySelector(".popupBackground")
    // La popup est masquée par défaut (display:none), supprimer la classe "active"
    // va rétablir cet affichage par défaut. 
    popupBackground.classList.remove("active")
}


/**
 * Cette fonction initialise les écouteurs d'événements qui concernent 
 * l'affichage de la popup. 
 */
function initAddEventListenerPopup() {
    // On écoute le click sur le bouton "partager"
    let btnPartage = document.getElementById("zonePartager")
    let popupBackground = document.querySelector(".popupBackground")
    if (btnPartage){
        btnPartage.addEventListener("click", (event) => {
        event.preventDefault()
        // Quand on a cliqué sur le bouton partagé, on affiche la popup
        afficherPopup()
    })
    }

    // On écoute le click sur la div "popupBackground"
    popupBackground.addEventListener("click", (event) => {
        // Si on a cliqué précisément sur la popupBackground 
        // (et pas un autre élément qui se trouve dedant)
        if (event.target === popupBackground) {
            // Alors on cache la popup
            cacherPopup()
        }
    })
}
initAddEventListenerPopup()
// fonction qui reconnait si un nom est valide ou non 
function validerNom(nom){
    if (nom.length < 1){
        throw new Error("le nom est trop court !")
    }
}
// fonction qui reconnait si l'adresse email est valide ou non
function validerEmail(email){
    let emailRegExp = new RegExp("[a-z0-9._-]+@[a-z0-9._-]+\\.[a-z0-9._-]+")
    if (!emailRegExp.test(email)){
        throw new Error("l'email n'est pas valide !")
    }
}
function affichageMessageErreur(message){
    // On cherche d'abord si un élément <span> avec l'id "erreurMessage" existe déjà dans le DOM
    let spanErreurMessage = document.getElementById("erreurMessage")
    // Si cet élément n'existe pas encore, on le crée
    if(!spanErreurMessage){
        // Récupère la div de la popup
        let popup = document.querySelector(".popup")
        // Crée un nouvel élément <span> qui contiendra le message d'erreur
        spanErreurMessage = document.createElement("span")
        // On lui donne l'id "erreurMessage" pour pouvoir le retrouver plus tard
        spanErreurMessage.id = "erreurMessage"
        spanErreurMessage.style.color = "red"; // couleur visible
        spanErreurMessage.style.display = "block"; // block pour être sous les inputs
        spanErreurMessage.style.marginTop = "80px"; // espace au-dessus
       
         // On ajoute ce nouvel élément <span> à la popup
        popup.append(spanErreurMessage)
    }
    // On met à jour le texte de l'élément <span> avec le message passé en paramètre
    spanErreurMessage.innerText = message
}
function gererFormulaire(scoreEmail){
    try{
        // verification de la validité du nom saisi 
        let baliseNom = document.getElementById("nom")
        let nom = baliseNom.value 
        validerNom(nom)
        // verification de la validité de l'adresse email 
        let baliseEmail = document.getElementById("email")
        let email = baliseEmail.value
        validerEmail(email)
        // afficher un message d'erreur si le champ est vide 
        affichageMessageErreur("")
        afficherEmail(nom, email, scoreEmail)
        } catch(erreur){ //gérer le cas d'erreur 
            affichageMessageErreur(erreur.message)
        }
    }
// fonction qui affiche l'adresse email 
function afficherEmail(nom, email, score) {
    let mailto = `mailto:${email}?subject=Partage du score Azertype&body=Salut, je suis ${nom} et je viens de réaliser le score ${score} sur le site d'Azertype !`
    location.href = mailto
}
// fonction qui insere la liste choisie dans la zone de proposition  
function afficherProposition (proposition){
    let zoneProposition = document.querySelector(".zoneProposition")
    zoneProposition.innerText = proposition
}

//  fonction principale lancerJeu qui va appeler toutes les autres fonctions declarées ci-dessus
function lancerJeu(){
    let score = 0

// recuperation des boutons valider et le bloc pour saisir 
    
    let boutonValider = document.getElementById("btnValiderMot")
    let inputEcriture = document.getElementById("inputEcriture")
    // initialisation du compteur à 0
    let i = 0
    // initialisation de la liste à listeMots
    let listeProposition = listeMots
    // appel de la fonction afficherProposition qui va afficher la liste choisie  
    afficherProposition(listeProposition[i])

    // ecoute le click du boutton valider pour stocker l'element saisi dans la console 
    boutonValider.addEventListener("click", () =>{
        console.log(inputEcriture.value)
        // comparaison de l'element saisi et celui dans la liste
        if ( inputEcriture.value === listeProposition[i]){
            // le score augmente de 1 si les deux elements sont conformes 
            score += 1
        } 
        // passer à l'element suivant lorsque le bouton valider est cliqué
        i += 1
        // appel de la fonction afficherResultat pour afficher le score
        afficherResultat(score, i)
        // remettre l'endroit de saisie à vide
        inputEcriture.value = ""
        // si tous les elements de la liste sont saisis, afficher le mesage "le jeu est terminé " dans la zone proposition 
        if (listeProposition[i] === undefined){
            
            afficherProposition("le jeu est terminé !")
            // desactiver le bouton valider 
            boutonValider.disabled = true
        }else{
            afficherProposition(listeProposition[i]) 
        } 
       
    }) 
    afficherResultat(score, i )
    // selection des boutons radios par la methode quereySelesctAll
    let boutonRadio = document.querySelectorAll(".optionSource input")
    // boucles qui permet de permuter les boutons radio
    for (let index = 0; index < boutonRadio.length; index++){
        // ecoute le changement du bouton radio pour afficher la liste choisie
            boutonRadio[index].addEventListener("change", (event) =>{
            // afficher la valeur du bouton radio dans la console à chaque fois qu'elle change  
            console.log(event.target.value)
            if (event.target.value === "1"){
                listeProposition = listeMots
            } else{
                listeProposition = listePhrases
            }
            afficherProposition(listeProposition[i])
        })
    }
    // récupération du formulaire form  
    let form = document.querySelector("form")
    form.addEventListener("submit", (event) =>{
        event.preventDefault()
        let scoreEmail = `${score} / ${i}`
        gererFormulaire(scoreEmail)
    })
}

