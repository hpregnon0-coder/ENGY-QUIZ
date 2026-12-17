const questions = [
    {
        type: "vf",
        question: "Moussa est parfois jaloux parce qu'il tient énormément à toi.",
        messages: {
            vrai: "Ahhh ! Tu connais ton Moussa ! 😂❤️ Derrière cette jalousie se cache un homme qui tient beaucoup à toi.",
            faux: "Même pas un petit peu ? 😂 Bon, madame a décidé de ne pas dénoncer son homme !"
        }
    },
    {
        type: "yn",
        question: "Est-ce que tu aimes quand Moussa t'appelle ma princesse ?",
        messages: {
            oui: "Awww ! Alors prépare-toi, princesse, ce surnom risque de rester pour longtemps. 👑❤️",
            non: "Ohhh ! 😂 Il va falloir que Moussa trouve un autre surnom pour sa princesse."
        }
    },
    {
        type: "vf",
        question: "Tu penses que Moussa peut rester une journée entière sans penser à toi.",
        messages: {
            vrai: "Tu sous-estimes ton pouvoir sur lui ! 😂❤️",
            faux: "Voilà quelqu'un qui connaît la place qu'elle occupe dans son cœur. 🥰"
        }
    },
    {
        type: "yn",
        question: "As-tu déjà souri toute seule en pensant à Moussa ?",
        messages: {
            oui: "Aïe aïe aïe ! 😂 On a trouvé une amoureuse qui pense à son homme en cachette !",
            non: "Madame est très forte pour cacher ses sentiments ! 🙈"
        }
    },
    {
        type: "vf",
        question: "Dans votre couple, Moussa est souvent celui qui fait le premier pas après une dispute.",
        messages: {
            vrai: "😂😂 Il va falloir lui donner une médaille pour ses efforts !",
            faux: "Ah bon ? Il semblerait que Moussa ait trouvé une adversaire à sa hauteur !"
        }
    },
    {
        type: "yn",
        question: "Est-ce que Moussa te manque parfois sans que tu le lui dises ?",
        messages: {
            oui: "Awww ! Les petits secrets du cœur finissent toujours par sortir. ❤️",
            non: "Ouh là ! Moussa devra peut-être organiser une opération spéciale pour te manquer ! 😂"
        }
    },
    {
        type: "vf",
        question: "Tu crois que votre histoire peut durer toute la vie.",
        messages: {
            vrai: "C'est une belle réponse ! Que votre histoire soit remplie de patience et de bonheur. ❤️",
            faux: "Oups ! Voilà une réponse qui mérite une petite discussion entre amoureux. 🙈"
        }
    },
    {
        type: "yn",
        question: "Est-ce que tu accepterais de repartir à zéro avec Moussa si nécessaire ?",
        messages: {
            oui: "Une nouvelle page, mais toujours avec la même envie de construire ensemble. 💕",
            non: "Aïe ! Moussa vient de recevoir une petite claque virtuelle ! 😂"
        }
    },
    {
        type: "vf",
        question: "Moussa aime recevoir ton attention même lorsqu'il ne le demande pas.",
        messages: {
            vrai: "Tu as percé son petit secret ! Un peu d'attention et monsieur est heureux. 🥹",
            faux: "Alors il va falloir observer Moussa un peu mieux ! 😂"
        }
    },
    {
        type: "yn",
        question: "Est-ce que tu aimes ses petites folies ?",
        messages: {
            oui: "Heureusement ! Parce que ton Moussa n'a pas prévu de devenir sage de sitôt ! 😂❤️",
            non: "Ahhh ! Il va falloir lui retirer quelques points de folie alors ! 🙈"
        }
    },
    {
        type: "vf",
        question: "Tu penses que les petites attentions comptent plus que les cadeaux coûteux.",
        messages: {
            vrai: "Une femme qui connaît la vraie valeur des petites attentions. ❤️",
            faux: "Madame aime aussi les cadeaux ! On a bien compris ! 😂🎁"
        }
    },
    {
        type: "yn",
        question: "Est-ce que tu imagines encore un avenir avec Moussa ?",
        messages: {
            oui: "C'est beau de pouvoir imaginer demain avec quelqu'un qu'on aime. ❤️",
            non: "Ouh ! Cette réponse risque de faire réfléchir Moussa. 🙈"
        }
    },
    {
        type: "vf",
        question: "Moussa peut parfois être têtu lorsqu'il pense avoir raison.",
        messages: {
            vrai: "😂😂 Enfin quelqu'un qui ose dire la vérité sur Moussa !",
            faux: "Tu protèges ton homme ou tu ne le connais pas encore assez ? 😂"
        }
    },
    {
        type: "yn",
        question: "Est-ce que tu trouves Moussa romantique ?",
        messages: {
            oui: "Mission accomplie ! Monsieur mérite son diplôme de romantisme. 🥰",
            non: "Aïe ! Il va falloir que Moussa augmente son niveau de romantisme !"
        }
    },
    {
        type: "vf",
        question: "Tu crois que vous vous connaissez parfaitement.",
        messages: {
            vrai: "Quelle confiance ! Mais il reste toujours de belles choses à découvrir. ❤️",
            faux: "C'est justement ce qui rend une histoire intéressante : continuer à se découvrir."
        }
    },
    {
        type: "yn",
        question: "Pourrais-tu confier tes plus grands secrets à Moussa ?",
        messages: {
            oui: "La confiance est un très beau cadeau dans un couple. ❤️",
            non: "Monsieur va devoir encore gagner quelques points de confiance ! 😂"
        }
    },
    {
        type: "vf",
        question: "Moussa aime te taquiner juste pour te faire réagir.",
        messages: {
            vrai: "😂😂 Tu connais son petit jeu ! Il aime bien te faire réagir.",
            faux: "Alors ses taquineries sont vraiment bien dissimulées !"
        }
    },
    {
        type: "yn",
        question: "Aimerais-tu passer davantage de temps avec Moussa ?",
        messages: {
            oui: "Voilà une réponse qui va certainement lui donner le sourire ! ❤️",
            non: "Madame réclame donc un peu de liberté ! 😂"
        }
    },
    {
        type: "vf",
        question: "Même après une dispute, Moussa souhaite retrouver votre complicité.",
        messages: {
            vrai: "Parce que malgré les désaccords, votre complicité compte beaucoup. 💕",
            faux: "Il va falloir mener une petite enquête sur les intentions de monsieur ! 😂"
        }
    },
    {
        type: "yn",
        question: "Es-tu heureuse d'avoir Moussa dans ta vie ?",
        messages: {
            oui: "Alors Moussa espère continuer à te donner de belles raisons de sourire. Je t'embrasse, Engy bb ! ❤️",
            non: "Ouille ! Finir le quiz avec cette réponse ! Moussa va devoir sortir son grand jeu ! 😂"
        }
    }
];

let currentQuestion = 0;

const questionElement = document.getElementById("question");
const typeElement = document.getElementById("typeQuestion");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function showQuestion() {

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    typeElement.textContent =
        q.type === "vf" ? "VRAI OU FAUX" : "OUI OU NON";

    progressText.textContent =
        `Question ${currentQuestion + 1} / 20`;

    progressBar.style.width =
        `${((currentQuestion + 1) / 20) * 100}%`;

    answersElement.innerHTML = "";

    feedbackElement.classList.add("hidden");
    answersElement.classList.remove("hidden");

    const choices = q.type === "vf"
        ? [
            { value: "vrai", label: "VRAI ❤️", class: "true-btn" },
            { value: "faux", label: "FAUX 🙈", class: "false-btn" }
        ]
        : [
            { value: "oui", label: "OUI ❤️", class: "yes-btn" },
            { value: "non", label: "NON 🙈", class: "no-btn" }
        ];

    choices.forEach(choice => {

        const button = document.createElement("button");

        button.textContent = choice.label;
        button.className = `answer-btn ${choice.class}`;

        button.addEventListener("click", () => {
            answerQuestion(choice.value);
        });

        answersElement.appendChild(button);
    });
}

function answerQuestion(answer) {

    const q = questions[currentQuestion];

    const message = q.messages[answer];

    answersElement.classList.add("hidden");

    document.getElementById("feedbackIcon").textContent =
        answer === "oui" || answer === "vrai" ? "❤️" : "🙈";

    document.getElementById("feedbackTitle").textContent =
        "Petite réaction de Moussa";

    document.getElementById("feedbackMessage").textContent =
        message;

    feedbackElement.classList.remove("hidden");

}

document.getElementById("nextButton").addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        document.getElementById("quiz").classList.add("hidden");
        feedbackElement.classList.add("hidden");

        document.getElementById("progressText").textContent =
            "20 questions terminées !";

        document.getElementById("finalScreen").classList.remove("hidden");

        document.getElementById("finalMessage").textContent =
            "Merci d'avoir joué à ce petit jeu, Engy bb. ❤️ " +
            "Peu importe tes réponses, j'espère que tu as pris plaisir " +
            "à découvrir ces petites questions. N'oublie jamais que " +
            "chaque belle histoire se construit avec de l'amour, " +
            "du respect, de la confiance et de la patience. " +
            "Signé : ton Moussa. 💕";

    }

});

showQuestion();