const prompt = require('prompt-sync')()
//Présentation du jeux
console.log("Bienvenue a \n---Question pour pas un rond!!---\nLe but du jeux est tres simple je vais vous posé une series de 5 questions chacune aura 4 réponse, vous répondrez par le numéro de la réponse 1,2,3 ou 4")
console.log("1 seule réponse est bonne ! Meme si vous répondez faux vous passerez a la question suivante,chaque bonne réponse donne 5 points, les autres 0 a la fin de la partie on comptera les points!!");
console.log("Bien maintenant les règles expliqué que le jeux commence !!!\n");
function correctAnswer(correctAnswer, wrongAnswersArray) {//fonction qui demande la réponse et ajoute les points en cas de bonne réponse 
    while (true) {
        userAnswer = prompt("Quelle est votre réponse ? ")
        if (userAnswer == correctAnswer) {
            point = point + 5// Incrémentation des point en cas de bonne réponse
            return "\nBonne réponse, vous marquez 5 point."
        } else if (userAnswer == wrongAnswersArray[0] || userAnswer == wrongAnswersArray[1] || userAnswer == wrongAnswersArray[2]) {//Réponse auto en cas de mauvaise réponse
            return "\nMauvaise réponse, vous ne marquez pas de point."
        } else {
            console.log("\nCette réponse n'est pas valide. Choisissez une réponse entre 1 et 4.")
        }
    }
}
let userAnswer
let quizz = true
let point = 0
let endGame
while (quizz) {//Boucle principal début du Quizz
    //Question1
    console.log("Question N°1: Qu’est-ce qui est petit et marron ?\n\nRéponse 1:macron               Réponse 2:melon\nRéponse 3:marron               Réponse 4:norram");
    console.log(correctAnswer(3, [1, 2, 4]))
    console.log("\nQuestion suivante :");
    //Question2
    console.log("Question N°2:Le gras c'est....?\n\nRéponse 1:la mort               Réponse 2:Pas bon\nRéponse 3:americain             Réponse 4:la vie")
    console.log(correctAnswer(4, [1, 2, 3]))
    console.log("\nQuestion suivante :");
    //Question3
    console.log("Question N°3:Les rousse...?\n\nRéponse 1:Ca pue               Réponse 2: La femme ta vie\nRéponse 3:Pas mon style        Réponse 4:Une erreur de la nature")
    console.log(correctAnswer(2, [1, 3, 4]))
    console.log("\nQuestion suivante :");
    //Question4
    console.log("Question N°4:La tartiflette...\n\nRéponse 1:Le meilleur plat de l'univers                 Réponse 2:Un truc pas ouf\nRéponse 3:Pas mauvais mais la raclette le tabasse       Réponse 4°:Je suis intolérent au lactose")
    console.log(correctAnswer(1, [2, 3, 4]))
    console.log("\nQuestion suivante :");
    //Question5
    console.log("Question N°5: Qui est l'élève péféré de thomas ?\n\nRéponse 1:Edouard       Réponse 2:Guillaume\nRéponse 3:Fabien        Réponse 4:Aucun il prefere la promo tau")
    console.log(correctAnswer(1, [2, 3, 4]))
    while (endGame != "1" && endGame != "2") { // Boucle laissant à l'utilisateur le choix de recommencer ou non le quiz
        endGame = (prompt("???VOULEZ VOUS RECOMMENCER LE QUIZZ???   N°1: OUI   N°2: NON   "))
        if (endGame == "2") { // Sortie des deux boucles et donc du quiz
            quizz = false
            break
        } else if (endGame == "1") {  // Réinitialisation des paramètres du quiz
            console.log("AU TOTAL TU AS GAGNE :" + point + " points");
            console.clear()
            score = 0
            endGame = ""
            break
        } else {
            console.log("Cette réponse n'est pas valide. Choisissez entre O ou N.") // Maintien dans la boucle de choix si entrée invalide
        }
    }
}
console.log("*****FIN DE PARTIE*****");
console.log("AU TOTAL TU AS GAGNE :" + point + " points");