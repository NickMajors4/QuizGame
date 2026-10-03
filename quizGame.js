const questions = [
  {
    question: 'Where was Jesus born?',
    answers: ['Jerusalem', 'Nazareth', 'Bethlehem', 'Rome'],
    correctAnswer: 'C'
  },
  {
    question: 'Where was Jesus hometown?',
    answers: ['Bethlehem', 'Jerusalem', 'Nazareth', 'Canaan'],
    correctAnswer: 'C'
  },
  {
    question: 'Who prepared the way for Jesus?',
    answers: ['John the Baptist', 'Matthew', 'Luke', 'Peter'],
    correctAnswer: 'A'
  },
  {
    question: 'Which Apostle did Jesus call Satan?',
    answers: ['John Mark', 'Matthew', 'Luke', 'Peter'],
    correctAnswer: 'D'
  },
  {
    question: 'How many apostles did Jesus have',
    answers: ['11', '10', '13', '12'],
    correctAnswer: 'D'
  },
  {
    question: 'Who betrayed Jesus?',
    answers: ['Lazareth', 'Satan', 'Judas', 'Peter'],
    correctAnswer: 'C'
  },
  {
    question: 'Who denied Jesus 3 times?',
    answers: ['Judas', 'Andrew', 'John', 'Peter'],
    correctAnswer: 'D'
  },
  {
    question: 'How long did Jesus fast in the wilderness?',
    answers: ['40 days and 40 nights', '29 days and 29 nights', '10 days and 10 nights', '50 days and 50 nights'],
    correctAnswer: 'A'
  },
  {
    question: 'How old was Jesus when he first argued in the synangogue?',
    answers: ['16', '12', '13', '20'],
    correctAnswer: 'B'
  },
  {
    question: 'Who did Jesus rebuke the most?',
    answers: ['Peter', 'Israel', 'Religious Leaders', 'Gentiles'],
    correctAnswer: 'C'
  },
  
];

let questionNumber = 0;
let score = 0;

displayQuestion();

document.querySelector('.forward-button').addEventListener('click', () => {
  front();
})

document.querySelector('.back-button').addEventListener('click', () => {
  back();
})

function displayQuestion() {
  const question = questions[questionNumber];

  document.querySelector('.question-js').innerHTML =
    question.question;

  document.querySelector('.answers-js').innerHTML = `
    <div>A. ${question.answers[0]}</div>
    <div>B. ${question.answers[1]}</div>
    <div>C. ${question.answers[2]}</div>
    <div>D. ${question.answers[3]}</div>
  `;
}

/*document.querySelector('.submit-button').addEventListener('click', () => {
  const answerBox = document.querySelector('.answer-box');
  const answer = answerBox.value.toUpperCase();
  
  if (answer === questions[questionNumber].correctAnswer) {
    score++;
  }
    //document.querySelector('.rightOrWrong').innerHTML = 'Correct';
  /*} else {
    document.querySelector('.rightOrWrong').innerHTML = 'Wrong';
    }

  setTimeout(() => {
    questionNumber++;
    answerBox.value = '';
    document.querySelector('.rightOrWrong').innerHTML = '';
    if (questionNumber < questions.length) {
      displayQuestion();
    } else {
      document.querySelector('.final-score-js').innerHTML = `
        Your score is ${score}/${questions.length}
      `; 
    }
  }, 1500);
  }
});*/

function front () {
  if(questionNumber < questions.length-1) {
    questionNumber++;
    displayQuestion();
  } 
  
}

function back () {
  if(questionNumber > 0) {
    questionNumber--;
    displayQuestion();
  }
}
