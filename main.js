const prompt = require('prompt-sync')()
let life = true
let index = 1
let user
let point =0
//Présentation du jeux
console.log("Bienvenue a \n---Question pour pas un rond!!---\nLe but du jeux est tres simple je vais vous posé une series de 5 questions chacune aura 4 réponse, vous répondrez par le numéro de la réponse 1,2,3 ou 4")
console.log("1 seule réponse est bonne ! Meme si vous répondez faux vous passerez a la question suivante,chaque bonne réponse donne 5 points, les autres 0 a la fin de la partie on comptera \nles points!!");
console.log("Bien maintenant les règles expliqué que le jeux commence !!!\n");
//Début de la boucle de jeux
while (life) {
    switch (index) {
        case 1://Question 1
            console.log("Question N°1: Qu’est-ce qui est petit et marron ? \nRéponse 1°:macron\nRéponse 2°:melon\nRéponse 3°:marron\nRéponse 4°:norram\n");
            user = prompt(" ")
            if (user == "1") {
                index = 2
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "2") {
                index = 2
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0 
            } else if (user == "3") {
                index = 2
                console.log("BONNE REPONSE!\n");
                point = point + 5 
            } else if (user == "4") {
                index = 2
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            }
            else {//Message d'erreur si utilisateur entre un choix non valide
                index = index
                console.log("\nErreur veuillez choisir entré 1,2,3 ou 4 uniquement\n");
            }
            break;
        case 2://Question 2
            console.log("Question N°2:Le gras c'est....? \nRéponse 1°:la mort\nRéponse 2°:Pas bon\nRéponse 3°:americain\nRéponse 4°:la vie\n");
            user = prompt(" ")
            if (user == "1") {
                index = 3
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "2") {
                index = 3
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "3") {
                index = 3
               console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "4") {
                index = 3
                console.log("BONNE REPONSE!\n");
                point = point + 5
            }
            else {//Message d'erreur si utilisateur entre un choix non valide
                index = 2
                console.log("\nErreur veuillez choisir entré 1,2,3 ou 4 uniquement\n");
            }
            break;
        case 3://Question 3
            console.log("Question N°3:Les rousse...? \nRéponse 1°:Ca pue\nRéponse 2°: La femme ta vie\nRéponse 3°:Pas mon style\nRéponse 4°:Une erreur de la nature\n");
            user = prompt(" ")
            if (user == "1") {
                index = 4
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "2") {
                index = 4
               console.log("BONNE REPONSE!\n");
                point = point + 5
            } else if (user == "3") {
                index = 4
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "4?") {
                index = 4
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            }
            else {//Message d'erreur si utilisateur entre un choix non valide
                index = 3
                console.log("\nErreur veuillez choisir entré 1,2,3 ou 4 uniquement\n");
            }
            break;
        case 4://Question 4
            console.log("Question N°4:La tartiflette...\nRéponse 1°:Le meilleur plat de l'univers\nRéponse 2°:Un truc pas ouf\nRéponse 3°:Pas mauvais mais la raclette le tabasse\nRéponse 4°:Je suis intolérent au lactose\n");
            user = prompt(" ")
            if (user == "1") {
                index = 5
                console.log("BONNE REPONSE!\n");
                point = point + 5
            } else if (user == "2") {
                index = 5
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "3") {
                index = 5
                console.log("MAUVAISE REPONSE!\n");
                point = point + 5
            } else if (user == "4") {
                index = 5
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            }
            else {//Message d'erreur si utilisateur entre un choix non valide
                index = 4
                console.log("\nErreur veuillez choisir entré 1,2,3 ou 4 uniquement\n");
            }
            break;
        case 5://Question 5
            console.log("Question N°5: Qui est l'élève péféré de thomas ? \nRéponse 1°:Edouard\nRéponse 2°:Guillaume\nRéponse 3°:Fabien\nRéponse 4°:Aucun il prefere la promo tau");
            user = prompt(" ")
            if (user == "1") {
                index = 6
                console.log("BONNE REPONSE!\n");
                point = point + 5
            } else if (user == "2") {
                index = 6
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            } else if (user == "3") {
                index = 6
                console.log("MAUVAISE REPONSE!\n");
                point = point + 5
            } else if (user == "4") {
                index = 6
                console.log("MAUVAISE REPONSE!\n");
                point = point + 0
            }
            else {//Message d'erreur si utilisateur entre un choix non valide
                index = 5
                console.log("\nErreur veuillez choisir entre 1,2,3 ou 4 uniquement\n");
            }
            break;
        case 6://Propostion de rejouer a l'utilisteur
            console.log("VOUS AVEZ FINI LE QUIZZ BRAVO POUR VOS REPONSE ");
            console.log("???VOULEZ VOUS RECOMMENCER LE QUIZZ???\nN°1: OUI\nN°2: NON\n");
            user = prompt("")
            if (user == "1") {//utilisateur relance le quizz du début
                index = 1
            } else if (user == "2") {// utilisateur sort de boucle 
                life = false
            }else{//Message d'erreur si utilisateur entre un choix non valide
                console.log("\nErreur veuillez choisir entré 1 ou 2 uniquement\n");
            }
            break;
    }
}
//Message de fin avec total des points gagné
console.log("*****FIN DE PARTIE*****");
console.log("AU TOTAL TU AS GAGNE :"+point + " points");