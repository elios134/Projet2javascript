const prompt = require('prompt-sync')()
//Présentation du jeux
console.log("Bienvenue a \n---Question pour pas un rond!!---\nLe but du jeux est tres simple je vais vous posé une series de 5 questions chacune aura 4 réponse, vous répondrez par le numéro de la réponse 1,2,3 ou 4")
console.log("1 seule réponse est bonne ! Meme si vous répondez faux vous passerez a la question suivante,chaque bonne réponse donne 5 points, les autres 0 a la fin de la partie on comptera les points!!");
console.log("Bien maintenant les règles expliqué que le jeux commence !!!\n");
let quizz = [
    {
        question: "Question 1: Qu’est-ce qui est petit et marron ?\n",
        reponses: ["Réponse 1:macron", "Réponse 2:melon", "Réponse 3:marron", "Réponse 4:norram"],
        goodAnswer: 3,
    },
    {
        question: "Question N°2:Le gras c'est....?\n",
        reponses: ["Réponse 1°:la mort", "Réponse 2°:Pas bon", "Réponse 3°:americain", "Réponse 4°:la vie"],
        goodAnswer: 4,
    },
    {
        question: "Question N°3:Les rousse...?\n",
        reponses: ["Réponse 1°:Ca pue", "Réponse 2°:La femme ta vie", "Réponse 3°:Pas mon style", "Réponse 4°:Une erreur de la nature"],
        goodAnswer: 2,
    },
    {
        question: "Question N°4:La tartiflette...",
        reponses: ["Réponse 1°:Le meilleur plat de l'univers", "Réponse 2°:Un truc pas ouf", "Réponse 3°:Pas mauvais mais la raclette le tabasse", "Réponse 4°:Je suis intolérent au lactose"],
        goodAnswer: 1,
    },
    {
        question: "Question N°5: Qui est l'élève péféré de thomas ?",
        reponses: ["Réponse 1°:Edouard", "Réponse 2°:Guillaume", "Réponse 3°:Fabien", "Réponse 4°:Aucun il prefere la promo tau "],
        goodAnswer: 1,
    }
]
let userChoice = ""
let score = 0
for (let i = 0; i < quizz.length; i++) {
    console.log(quizz[i].question);
    for (let j = 0; j < quizz[i].reponses.length; j++) {
        console.log(quizz[i].reponses[j]);
    }
    while (userChoice != "1" && userChoice != "2" && userChoice != "3" && userChoice != "4") {
        userChoice = prompt("choisi entre 1,2,3,4: ")
    }
    if (quizz[i].goodAnswer == userChoice) {
        console.log("\n\x1b[32mBonne réponse\x1b[0m");
        score = score + 5
    } else {
        console.log("\n\x1b[31mMauvaise réponse\x1b[0m");
    }
    userChoice = ""
}
console.log("*****FIN DE PARTIE*****");
console.log("AU TOTAL TU AS GAGNE :" + score + " points");






