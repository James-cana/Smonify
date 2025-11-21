document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM fully loaded and parsed. Initializing...');

  const numQuestionsInput = document.getElementById('numQuestions');
  const categorySelect = document.getElementById('category');
  const difficultySelect = document.getElementById('difficulty');
  const questionTypeSelect = document.getElementById('questionType');
  const quizForm = document.getElementById('quizForm');
  const quizSection = document.querySelector('.quiz-section');
  const startQuizButton = document.getElementById('startCustomQuiz');
  const submitQuizButton = document.getElementById('submitQuiz');
  const scoreModal = document.getElementById('scoreModal');
  const scoreText = document.getElementById('scoreText');
  const answerReview = document.getElementById('answerReview');
  const closeModal = document.querySelector('.close');

  let questions = [];

  startQuizButton.addEventListener('click', () => {
    const numQuestions = parseInt(numQuestionsInput.value, 10) || 5;
    const category = categorySelect.value;
    const difficulty = difficultySelect.value;
    const type = questionTypeSelect.value;
    quizSection.style.display = 'none';
    fetchQuestions(numQuestions, category, difficulty, type);
  });

  async function fetchQuestions(numQuestions, category, difficulty, type) {
    let url = `https://opentdb.com/api.php?amount=${numQuestions}&category=${category}&difficulty=${difficulty}`;
    if (type !== 'any') {
      url += `&type=${type}`;
    }
    try {
      const response = await axios.get(url);
      questions = response.data.results;
      renderQuestions();
      quizSection.style.display = 'block';
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  }

  function renderQuestions() {
    quizForm.innerHTML = '';
    questions.forEach((question, index) => {
      const answers =
        question.type === 'boolean'
          ? ['True', 'False']
          : question.incorrect_answers.concat(question.correct_answer);

      const questionHtml = `
                <div class="question-card" style="text-align: left; padding: 20px;">
                    <p>${index + 1}. ${question.question}</p><br>
                    ${answers
                      .sort(() => Math.random() - 0.5)
                      .map(
                        answer => `
                        <div class="radio-container">
                            <input type="radio" id="q${index}-${answer}" name="q${index}" value="${answer}" required>
                            <span class="radio-custom"></span>
                            <label for="q${index}-${answer}">${answer}</label>
                        </div>
                    `
                      )
                      .join('')}
                </div>
            `;
      quizForm.innerHTML += questionHtml;
    });
  }

  submitQuizButton.addEventListener('click', e => {
    e.preventDefault();
    if (isQuizComplete()) {
      showScore();
    } else {
      alert('Please complete all questions before submitting.');
    }
  });

  function isQuizComplete() {
    return questions.every((question, index) =>
      document.querySelector(`input[name="q${index}"]:checked`)
    );
  }

  function showScore() {
    let score = 0;
    let reviewHtml = '';
    let typeStats = {
      multiple: { correct: 0, total: 0 },
      boolean: { correct: 0, total: 0 },
    };

    questions.forEach((question, index) => {
      const selectedAnswer = document.querySelector(
        `input[name="q${index}"]:checked`
      );
      const isCorrect =
        selectedAnswer && selectedAnswer.value === question.correct_answer;
      const answerClass = isCorrect ? 'correct-answer' : 'incorrect-answer';
      const symbol = isCorrect ? '✔' : 'X';

      const qType = question.type === 'boolean' ? 'boolean' : 'multiple';
      typeStats[qType].total++;
      if (isCorrect) {
        score++;
        typeStats[qType].correct++;
      }

      reviewHtml += `
                <div class="answer-card">
                    <p>Question ${index + 1}: ${question.question}</p><br>
                    <p class="question-info">Type: ${question.type === 'boolean' ? 'True/False' : 'Multiple Choice'} | Difficulty: ${question.difficulty}</p>
                    <p class="your-answer ${answerClass}">Your answer: ${selectedAnswer ? selectedAnswer.value : 'No answer'} <span class="${isCorrect ? 'correct-symbol' : 'incorrect-symbol'}">${symbol}</span></p>
                    <p class="correct-answer">Correct answer: ${question.correct_answer}</p>
                </div>
            `;
    });

    const percentage = (score / questions.length) * 100;

    // Save quiz result to database
    const quizData = {
      numberOfQuestions: questions.length,
      category: categorySelect.value,
      difficulty: difficultySelect.value,
      questionType:
        questionTypeSelect.value === 'any'
          ? 'Mixed'
          : questionTypeSelect.value === 'multiple'
            ? 'Multiple Choice'
            : 'True/False',
      score: score,
    };

    // Send results to server
    axios
      .post('/quiz/saveResult', quizData)
      .then(response => {
        console.log('Quiz result saved successfully');
      })
      .catch(error => {
        console.error('Error saving quiz result:', error);
      });

    const statsHtml = Object.entries(typeStats)
      .filter(([_, stats]) => stats.total > 0)
      .map(([type, stats]) => {
        const typePercentage = ((stats.correct / stats.total) * 100).toFixed(1);
        return ``;
      })
      .join('');

    scoreText.innerHTML = `
            <div class="score">${score}/${questions.length}</div>
            <div class="percentage-feedback">${Math.floor(percentage)}% - ${percentage >= 60 ? 'Well done!' : 'Keep practicing!'}</div>
            <div class="type-statistics">${statsHtml}</div>
        `;

    answerReview.innerHTML = `<div class="review-container">${reviewHtml}</div>`;
    scoreModal.style.display = 'flex';
  }

  closeModal.addEventListener('click', () => {
    scoreModal.style.display = 'none';
  });

  window.addEventListener('click', event => {
    if (event.target === scoreModal) {
      scoreModal.style.display = 'none';
    }
  });
});
