const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

class Quiz {
    constructor(questions) {
        this.questions = questions;
        this.currentQuestionIndex = 0;
        this.scores = {
            ben: 0,
            gwen: 0,
            kevin: 0,
        };

        this.characters = {
            ben: {
                name: "Ben Tennyson",
                description: "Você é impulsivo, corajoso e tem um forte senso de justiça. Às vezes age sem pensar, mas seu coração está sempre no lugar certo para ajudar os outros. Seu lema é 'Tá na hora de virar herói!'.",
                image: "img/ben.jpg" 
            },
            gwen: {
                name: "Gwen Tennyson",
                description: "Você é inteligente, racional e extremamente habilidosa com magia. Gosta de planejar seus passos e usar a lógica para resolver problemas, sendo a voz da razão no grupo.",
                image: "img/gwen.jpg"
            },
            kevin: {
                name: "Kevin Levin",
                description: "Você é durão, sarcástico e tem um passado complicado, mas é leal àqueles com quem se importa. Gosta de resolver as coisas com as próprias mãos e tem um talento incrível para tecnologia.",
                image: "img/kevin.jpg" 
            }
        };
        this.selectAnswer = this.selectAnswer.bind(this);
    }

    start() {
        this.currentQuestionIndex = 0;
        this.scores = { ben: 0, gwen: 0, kevin: 0 };
        nextButton.innerHTML = "Continuar";
        nextButton.style.display = "none"; 
        this.showQuestion();
    }

    showQuestion() {
        this.resetState();
        let currentQuestion = this.questions[this.currentQuestionIndex];
        let questionNo = this.currentQuestionIndex + 1;
        questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

        currentQuestion.answers.forEach((answer,index) => {  
            const button = document.createElement("button");
            button.innerHTML = answer.text;
            button.classList.add("btn");
            button.id = index + 1; 
            answerButtons.appendChild(button);
            button.dataset.scores = JSON.stringify(answer.scores);
            button.addEventListener("click", this.selectAnswer);
        });
    }

    resetState() {
        nextButton.style.display = "none";
        while (answerButtons.firstChild) {
            answerButtons.removeChild(answerButtons.firstChild);
        }
    }

    selectAnswer(e) {
        const selectedBtn = e.target;
        const answerScores = JSON.parse(selectedBtn.dataset.scores);

        this.scores.ben += answerScores.ben;
        this.scores.gwen += answerScores.gwen;
        this.scores.kevin += answerScores.kevin;

        Array.from(answerButtons.children).forEach(button => {  
            if(button.id === selectedBtn.id) {  
                button.disabled = true;
            }else{
                button.disabled = false;
            }
        });

        nextButton.style.display = "block";
    }

    showResult() {
        this.resetState();
        questionElement.innerHTML = "Resultado Final:";

        let maxScore = -1;
        let resultCharacterKey = "";
        for (const character in this.scores) {
            if (this.scores[character] > maxScore) {
                maxScore = this.scores[character];
                resultCharacterKey = character;
            }
        }
        
        const resultCharacter = this.characters[resultCharacterKey];
        
        const resultDiv = document.createElement("div");
        resultDiv.classList.add("result-container");
        resultDiv.innerHTML = `
            <h2>Você seria: ${resultCharacter.name}</h2>
            <img src="${resultCharacter.image}" alt="${resultCharacter.name}" class="character-image">
            <p style="font-family: 'Press Start 2P', cursive; font-size: 0.8em;">${resultCharacter.description}</p>
            <p style="font-family: 'Roboto', sans-serif; font-size: 1em; margin-top: 20px;">Pontuação final: ${maxScore}</p>
        `;
        answerButtons.appendChild(resultDiv);
        
        nextButton.innerHTML = "Recomeçar";
        nextButton.style.display = "block";
    }

    handleNextButton() {
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex < this.questions.length) {
            this.showQuestion();
        } else {
            this.showResult();
        }
    }
}

const questions = [
    {
        question: "Qual sua abordagem para resolver um problema difícil?",
        answers: [
            { text: "Agir primeiro, pensar depois.", scores: { ben: 3, gwen: 1, kevin: 2 } },
            { text: "Analisar todas as opções com calma.", scores: { ben: 1, gwen: 3, kevin: 2 } },
            { text: "Usar a força ou a tecnologia para abrir caminho.", scores: { ben: 2, gwen: 1, kevin: 3 } }
        ]
    },
    {
        question: "Qual poder você preferiria ter?",
        answers: [
            { text: "Se transformar em qualquer criatura.", scores: { ben: 3, gwen: 1, kevin: 2 } },
            { text: "Controlar magia e energia.", scores: { ben: 1, gwen: 3, kevin: 1 } },
            { text: "Absorver materiais e energia.", scores: { ben: 2, gwen: 1, kevin: 3 } }
        ]
    },
    {
        question: "O que você mais valoriza em um amigo?",
        answers: [
            { text: "Aventura e diversão.", scores: { ben: 3, gwen: 2, kevin: 1 } },
            { text: "Inteligência e confiança.", scores: { ben: 1, gwen: 3, kevin: 2 } },
            { text: "Lealdade acima de tudo.", scores: { ben: 2, gwen: 1, kevin: 3 } }
        ]
    },
    {
        question: "Como você reage sob pressão?",
        answers: [
            { text: "Fico impaciente e um pouco imprudente.", scores: { ben: 3, gwen: 1, kevin: 2 } },
            { text: "Mantenho a calma e penso em uma estratégia.", scores: { ben: 1, gwen: 3, kevin: 1 } },
            { text: "Fico irritado e uso a força bruta.", scores: { ben: 2, gwen: 1, kevin: 3 } }
        ]
    },
    {
        question: "Qual é o seu passatempo favorito?",
        answers: [
            { text: "Jogar videogame e comer batata frita.", scores: { ben: 3, gwen: 1, kevin: 2 } },
            { text: "Ler livros e aprender coisas novas.", scores: { ben: 1, gwen: 3, kevin: 1 } },
            { text: "Mexer no meu carro ou em equipamentos.", scores: { ben: 1, gwen: 2, kevin: 3 } }
        ]
    },
    {
        question: "Seu estilo de luta é mais focado em:",
        answers: [
            { text: "Versatilidade e adaptação.", scores: { ben: 3, gwen: 2, kevin: 1 } },
            { text: "Ataques à distância e táticas.", scores: { ben: 1, gwen: 3, kevin: 2 } },
            { text: "Força bruta e combate corpo a corpo.", scores: { ben: 2, gwen: 1, kevin: 3 } }
        ]
    },
    {
        question: "O que te motiva a ser um herói?",
        answers: [
            { text: "A emoção e a chance de fazer a coisa certa.", scores: { ben: 3, gwen: 2, kevin: 1 } },
            { text: "A responsabilidade de proteger os outros.", scores: { ben: 2, gwen: 3, kevin: 1 } },
            { text: "Proteger meus amigos, custe o que custar.", scores: { ben: 1, gwen: 2, kevin: 3 } }
        ]
    },
    {
        question: "Qual é a sua maior fraqueza?",
        answers: [
            { text: "Minha impulsividade.", scores: { ben: 3, gwen: 1, kevin: 2 } },
            { text: "Pensar demais nas coisas.", scores: { ben: 1, gwen: 3, kevin: 1 } },
            { text: "Meu temperamento explosivo.", scores: { ben: 2, gwen: 1, kevin: 3 } }
        ]
    },
    {
        question: "Qual cor te atrai mais?",
        answers: [
            { text: "Verde.", scores: { ben: 3, gwen: 1, kevin: 2 } },
            { text: "Azul ou Rosa.", scores: { ben: 1, gwen: 3, kevin: 1 } },
            { text: "Preto ou Cinza.", scores: { ben: 2, gwen: 1, kevin: 3 } }
        ]
    },
    {
        question: "Escolha um veículo:",
        answers: [
            { text: "Uma bicicleta ou um skate veloz.", scores: { ben: 3, gwen: 1, kevin: 2 } },
            { text: "Prefiro me teletransportar, se possível.", scores: { ben: 1, gwen: 3, kevin: 1 } },
            { text: "Um carro potente e modificado.", scores: { ben: 1, gwen: 2, kevin: 3 } }
        ]
    }
];

const quiz = new Quiz(questions);
quiz.start();

nextButton.addEventListener("click", () => {
    if (quiz.currentQuestionIndex >= quiz.questions.length) {
        quiz.start();
    } else {
        quiz.handleNextButton();
    }
});