
        const registerSection = document.getElementById('register-section');
        const loginSection = document.getElementById('login-section');
        const quizSection = document.getElementById('quiz-section');
        const resultsSection = document.getElementById('results-section');
        
        const registerForm = document.getElementById('register-form');
        const loginForm = document.getElementById('login-form');
        
        const showLoginLink = document.getElementById('show-login');
        const showRegisterLink = document.getElementById('show-register');
        
        const quizTitle = document.getElementById('quiz-title');
        const questionElement = document.getElementById('question');
        const optionsElement = document.getElementById('options');
        const progressBar = document.getElementById('progress-bar');
        const timerElement = document.getElementById('time');
        
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        const scoreDisplay = document.getElementById('score-display');
        const correctAnswersElement = document.getElementById('correct-answers');
        const attemptsHistory = document.getElementById('attempts-history');
        const returnBtn = document.getElementById('return-btn');
     
const quizData = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "define", "declare"],
        answer: 0
    },
    {
        question: "What does `NaN` stand for in JavaScript?",
        options: ["Not a Name", "Not a Number", "Negative and Null", "No assigned Name"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!--", "**"],
        answer: 0
    },
    {
        question: "What will `typeof null` return?",
        options: ["object", "null", "undefined", "boolean"],
        answer: 0
    },
    {
        question: "What is the result of `2 + '2'` in JavaScript?",
        options: ["4", "22", "NaN", "Error"],
        answer: 1
    },
    {
        question: "Which method converts JSON to a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.objectify()"],
        answer: 1
    },
    {
        question: "What is the default value of an uninitialized variable?",
        options: ["null", "0", "undefined", "false"],
        answer: 2
    },
    {
        question: "Which method adds an element at the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0
    },
    {
        question: "Which loop will run at least once even if the condition is false?",
        options: ["for", "while", "do...while", "if"],
        answer: 2
    },
    {
        question: "What will `Boolean(0)` return?",
        options: ["true", "false", "NaN", "null"],
        answer: 1
    },
    {
        question: "Which operator checks both value and type?",
        options: ["==", "=", "===", "!="],
        answer: 2
    },
    {
        question: "Which data type is not primitive?",
        options: ["String", "Number", "Boolean", "Object"],
        answer: 3
    },
    {
        question: "Which function is used to print messages to the console?",
        options: ["console.write()", "print()", "console.log()", "echo()"],
        answer: 2
    },
    {
        question: "How do you write an array in JavaScript?",
        options: ["(1,2,3)", "{1,2,3}", "[1,2,3]", "<1,2,3>"],
        answer: 2
    },
    {
        question: "What is the result of `typeof []`?",
        options: ["array", "object", "list", "undefined"],
        answer: 1
    },
    {
        question: "What is a correct way to define a function?",
        options: ["function = myFunc()", "function: myFunc()", "function myFunc()", "define myFunc()"],
        answer: 2
    },
    {
        question: "Which one is not a JavaScript data type?",
        options: ["Boolean", "Float", "Undefined", "Symbol"],
        answer: 1
    },
    {
        question: "How can you detect the type of a variable?",
        options: ["checkType()", "typeof", "getType()", "type()"],
        answer: 1
    },
    {
        question: "What does `isNaN()` check for?",
        options: ["If variable is null", "If variable is a number", "If variable is not a number", "If variable is undefined"],
        answer: 2
    },
    {
        question: "What will `3 === '3'` return?",
        options: ["true", "false", "undefined", "error"],
        answer: 1
    },
    {
        question: "Which method removes the last element from an array?",
        options: ["shift()", "pop()", "remove()", "delete()"],
        answer: 1
    },
    {
        question: "Which of these is a falsy value?",
        options: ["true", "1", "undefined", "[]"],
        answer: 2
    },
    {
        question: "What does `let` do in JavaScript?",
        options: ["Declare a constant", "Declare a block-scoped variable", "Declare a global variable", "None"],
        answer: 1
    },
    {
        question: "How can you convert a string to a number?",
        options: ["Number()", "String()", "Parse()", "convertToNum()"],
        answer: 0
    },
    {
        question: "Which method joins array elements into a string?",
        options: ["concat()", "split()", "join()", "merge()"],
        answer: 2
    },
    {
        question: "What is the correct syntax to call a function named `hello`?",
        options: ["hello", "call hello()", "hello()", "func.hello"],
        answer: 2
    },
    {
        question: "What is the purpose of `return` in a function?",
        options: ["Display output", "Exit loop", "End program", "Send back a value"],
        answer: 3
    },
    {
        question: "Which keyword is used to define a constant?",
        options: ["let", "const", "var", "fixed"],
        answer: 1
    },
    {
        question: "Which function rounds a number down?",
        options: ["Math.ceil()", "Math.down()", "Math.floor()", "Math.round()"],
        answer: 2
    },
    {
        question: "Which keyword is used for conditionals?",
        options: ["if", "when", "for", "switch"],
        answer: 0
    }
];


        let currentUser = null;
        let currentQuestionIndex = 0;
        let selectedOptions = Array(quizData.length).fill(null);
        let timer;
        let timeLeft = 30 * 60; 
        let quizStarted = false;
        
        showLoginLink.addEventListener('click', showLogin);
        showRegisterLink.addEventListener('click', showRegister);
        
        registerForm.addEventListener('submit', registerUser);
        loginForm.addEventListener('submit', loginUser);
        
        prevBtn.addEventListener('click', showPreviousQuestion);
        nextBtn.addEventListener('click', showNextQuestion);
        
        returnBtn.addEventListener('click', returnToStart);
        
        function showLogin(e) {
            e.preventDefault();
            registerSection.classList.add('hidden');
            loginSection.classList.remove('hidden');
        }
        
        function showRegister(e) {
            e.preventDefault();
            loginSection.classList.add('hidden');
            registerSection.classList.remove('hidden');
        }
        
        function registerUser(e) {
            e.preventDefault();
            
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            
            if (!name || !email || !password) {
                alert('Please fill in all fields');
                return;
            }
           
            const users = JSON.parse(localStorage.getItem('quizUsers')) || [];
         
            if (users.some(user => user.email === email)) {
                alert('User with this email already exists');
                return;
            }
            
            const newUser = {
                id: Date.now().toString(),
                name,
                email,
                password 
            };
            
            users.push(newUser);
            localStorage.setItem('quizUsers', JSON.stringify(users));
           
            currentUser = newUser;
            startQuiz();
        }
        
        function loginUser(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
          
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
          
            const users = JSON.parse(localStorage.getItem('quizUsers')) || [];
       
            const user = users.find(user => user.email === email);
            
            if (!user || user.password !== password) {
                alert('Invalid email or password');
                return;
            }
    
            currentUser = user;
            startQuiz();
        }
        
        function startQuiz() {
           
            registerSection.classList.add('hidden');
            loginSection.classList.add('hidden');
            quizSection.classList.remove('hidden');
            
            currentQuestionIndex = 0;
            selectedOptions = Array(quizData.length).fill(null);
            
            const progress = JSON.parse(localStorage.getItem(`quizProgress_${currentUser.id}`));
            if (progress) {
                currentQuestionIndex = progress.currentQuestionIndex;
                selectedOptions = progress.selectedOptions;
                timeLeft = progress.timeLeft;
                quizStarted = progress.quizStarted;
            }
            
            if (!quizStarted) {
                startTimer();
                quizStarted = true;
            }
            
            showQuestion();
        }
        
        function startTimer() {
            timer = setInterval(() => {
                timeLeft--;
                updateTimerDisplay();
                
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    finishQuiz();
                }
               
                saveProgress();
            }, 1000);
        }
        
        function updateTimerDisplay() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        
        function saveProgress() {
            if (!currentUser) return;
            
            const progress = {
                currentQuestionIndex,
                selectedOptions,
                timeLeft,
                quizStarted
            };
            
            localStorage.setItem(`quizProgress_${currentUser.id}`, JSON.stringify(progress));
        }
        
        function showQuestion() {
            if (currentQuestionIndex >= quizData.length) {
                finishQuiz();
                return;
            }
            
            const question = quizData[currentQuestionIndex];
            questionElement.textContent = question.question;
            
            const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
            progressBar.style.width = `${progress}%`;
            
            optionsElement.innerHTML = '';
           
            question.options.forEach((option, index) => {
                const li = document.createElement('li');
                li.className = 'option';
                if (selectedOptions[currentQuestionIndex] === index) {
                    li.classList.add('selected');
                }
                li.textContent = option;
                li.dataset.index = index;
                li.addEventListener('click', () => selectOption(index));
                optionsElement.appendChild(li);
            });
            
            prevBtn.disabled = currentQuestionIndex === 0;
            nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? 'Finish' : 'Next';
        }
        
        function selectOption(index) {
            selectedOptions[currentQuestionIndex] = index;
    
            const options = optionsElement.querySelectorAll('.option');
            options.forEach((option, i) => {
                if (i === index) {
                    option.classList.add('selected');
                } else {
                    option.classList.remove('selected');
                }
            });
        }
        
        function showPreviousQuestion() {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                showQuestion();
                saveProgress();
            }
        }
        
        function showNextQuestion() {
            if (selectedOptions[currentQuestionIndex] === null && currentQuestionIndex < quizData.length) {
                alert('Please select an answer');
                return;
            }
            
            if (currentQuestionIndex < quizData.length - 1) {
                currentQuestionIndex++;
                showQuestion();
            } else {
                finishQuiz();
            }
            
            saveProgress();
        }
        
        function finishQuiz() {
            clearInterval(timer);
   
            let score = 0;
            quizData.forEach((question, index) => {
                if (selectedOptions[index] === question.answer) {
                    score++;
                }
            });
            
            const percentage = Math.round((score / quizData.length) * 100);
           
            const results = {
                date: new Date().toISOString(),
                score,
                percentage,
                totalQuestions: quizData.length,
                answers: selectedOptions
            };
            
            const userResults = JSON.parse(localStorage.getItem(`quizResults_${currentUser.id}`)) || [];
            userResults.push(results);
            localStorage.setItem(`quizResults_${currentUser.id}`, JSON.stringify(userResults));
          
            showResults(results, userResults);
        }
        function showResults(currentResult, allResults) {
    quizSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');

    scoreDisplay.firstElementChild.textContent = `${currentResult.percentage}%`;
    correctAnswersElement.textContent = `You answered ${currentResult.score} out of ${currentResult.totalQuestions} questions correctly.`;

    const breakdownContainer = document.createElement('div');
    breakdownContainer.style.marginTop = "30px";
    breakdownContainer.innerHTML = "<h3>Question-wise Feedback</h3>";

    quizData.forEach((question, index) => {
        const userAnswer = currentResult.answers[index];
        const correctAnswer = question.answer;

        const questionDiv = document.createElement('div');
        questionDiv.style.marginBottom = "20px";
        questionDiv.style.padding = "15px";
        questionDiv.style.border = "1px solid #ccc";
        questionDiv.style.borderRadius = "8px";
        questionDiv.style.backgroundColor = userAnswer === correctAnswer ? "#d4edda" : "#f8d7da"; 

        questionDiv.innerHTML = `
            <strong>Q${index + 1}:</strong> ${question.question}<br>
            <strong>Your Answer:</strong> ${userAnswer !== null ? question.options[userAnswer] : 'Not Attempted'}<br>
            <strong>Correct Answer:</strong> ${question.options[correctAnswer]}<br>
            <strong>Status:</strong> ${userAnswer === correctAnswer ? '<span style="color:green;">Correct ✅</span>' : '<span style="color:red;">Incorrect ❌</span>'}
        `;

        breakdownContainer.appendChild(questionDiv);
    });

    resultsSection.appendChild(breakdownContainer);
    attemptsHistory.innerHTML = '';
    if (allResults.length > 1) {
        allResults.slice(0, -1).reverse().forEach(result => {
            const resultCard = document.createElement('div');
            resultCard.className = 'result-card';

            const date = new Date(result.date);
            const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();

            resultCard.innerHTML = `
                <div>${formattedDate}</div>
                <div>${result.score}/${result.totalQuestions} (${result.percentage}%)</div>
            `;

            attemptsHistory.appendChild(resultCard);
        });
    }
}

