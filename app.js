

var questions = [
    {
        question: 'What does HTML stand for?',
        option1: 'Hyperlinks and Text Markup Language',
        option2: 'Hypertext Markup Language',
        option3: 'Home Tool Markup Language',
        correctOption: "Hypertext Markup Language"
    },
    {
        question: 'Who is making the Web standards?',
        option1: 'Google',
        option2: 'The World Wide Web Consortium',
        option3: 'Microsoft',
        correctOption: "The World Wide Web Consortium"
    },
    {
        question: 'Choose the correct HTML element for the largest heading:',
        option1: '<heading>',
        option2: '<h6>',
        option3: '<h1>',
        correctOption: "<h1>"
    },
    {
        question: 'What is the correct HTML element for inserting a line break?',
        option1: '<linebreak>',
        option2: '<br>',
        option3: '<break>',
        correctOption: "<br>"
    },
    {
        question: 'What is the correct HTML for adding a background color?',
        option1: '<body bg="yellow">',
        option2: '<background>yellow</background>',
        option3: '<body style="background-color:yellow;">',
        correctOption: '<body style="background-color:yellow;">'
    },
    {
        question: 'Choose the correct HTML element to define important text:',
        option1: '<strong>',
        option2: '<b>',
        option3: '<i>',
        correctOption: '<strong>'
    },
    {
        question: 'Choose the correct HTML element to define emphasized text:',
        option1: '<italic>',
        option2: '<i>',
        option3: '<em>',
        correctOption: "<em>"
    },
    {
        question: 'What is the correct HTML for creating a hyperlink?',
        option1: '<a>http://www.w3schools.com</a>',
        option2: '<a href="http://www.w3schools.com">W3Schools</a>',
        option3: '<a url="http://www.w3schools.com">W3Schools.com</a>',
        correctOption: '<a href="http://www.w3schools.com">W3Schools</a>'
    }
]

var getQues = document.querySelector("#ques")
var opt1 = document.querySelector("#opt1")
var opt2 = document.querySelector("#opt2")
var opt3 = document.querySelector("#opt3")
var resultText = document.querySelector("#result-text")
var scoreText = document.querySelector("#score-text")
var timerDisplay = document.querySelector("#timer")
var getBtn = document.getElementById('btn')
var index = 0;
var score = 0;
var totalTime = 15 * 60; 
var quizOver = false;

var countdown = setInterval(function() {
    if (quizOver) {
        clearInterval(countdown);
        return;
    }

    var minutes = Math.floor(totalTime / 60);
    var seconds = totalTime % 60;

    if (seconds < 10) { seconds = "0" + seconds; }

    timerDisplay.innerText = minutes + ":" + seconds;

    if (totalTime <= 0) {
        clearInterval(countdown);
        quizOver = true;
        alert("Time is Over!");
        getBtn.disabled = true;
        resultText.innerText = "Time Over!";
        resultText.style.color = "red";
    }
    totalTime--;
}, 1000);

function nextQues() {
    if (quizOver) return;

    var getOptions = document.getElementsByName('ans')
    var selectedAnswer = "";

    if (index > 0) { 
        var previousQuestion = questions[index - 1];
        
        if (getOptions[0].checked) selectedAnswer = previousQuestion.option1;
        if (getOptions[1].checked) selectedAnswer = previousQuestion.option2;
        if (getOptions[2].checked) selectedAnswer = previousQuestion.option3;

        if (selectedAnswer === previousQuestion.correctOption) {
            score++;
            resultText.innerText = "Sahi Jawab! ";
            resultText.style.color = "#10b981"; 
        } else {
            resultText.innerText = "Galat Jawab!  (Correct: " + previousQuestion.correctOption + ")";
            resultText.style.color = "#ef4444"; 
        }
        scoreText.innerText = "Score: " + score;
    }

    for (var i = 0; i < getOptions.length; i++) {
        getOptions[i].checked = false
    }
    getBtn.disabled = true

    if (index >= questions.length) {
        quizOver = true;
        getQues.innerText = " Quiz Completed!";
        getQues.style.textAlign = "center";
        var cards = document.querySelectorAll(".option-card");
        for(var j=0; j < cards.length; j++){
            cards[j].style.display = "none";
        }
        getBtn.style.display = "none";
        resultText.innerText = "Aapka Total Score hai: " + score + " / " + questions.length;
        resultText.style.color = "#4f46e5";
        resultText.style.fontSize = "22px";
    }
    else {
        getQues.innerText = (index + 1) + ". " + questions[index].question;
        opt1.innerText = questions[index].option1;
        opt2.innerText = questions[index].option2;
        opt3.innerText = questions[index].option3;
        index++;
    }
}

function checkQues() {
    if (!quizOver) {
        getBtn.disabled = false
    }
}

nextQues();

                    
