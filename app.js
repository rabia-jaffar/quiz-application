var firebaseConfig = {
  apiKey: "AIzaSyCwgohpndUHXgq0tBFPx-onMouVw2xz6-g",
  authDomain: "quiz-application-17483.firebaseapp.com",
  databaseURL: "https://quiz-application-17483-default-rtdb.firebaseio.com",
  projectId: "quiz-application-17483",
  storageBucket: "quiz-application-17483.firebasestorage.app",
  messagingSenderId: "150731318275",
  appId: "1:150731318275:web:5bcf51c4bdf72b08b2da36",
  measurementId: "G-DY7N3V70C0"
};
firebase.initializeApp(firebaseConfig);
var db = firebase.database();
var userData = {};
var currentQuestion = 0;
var score = 0;
var timeLeft = 120;
var timer;
var answered = false;
var questions = [
  { q: "HTML stands for?", 
    options: ["Hyper Text Markup Language", 
              "Home Tool Markup Language"], 
              correct: "Hyper Text Markup Language" },
  { q: "CSS stands for?", 
    options: ["Cascading Style Sheets", 
    "Computer Style System"], 
    correct: "Cascading Style Sheets" },
  { q: "Which tag is used for most large heading?", 
    options: ["<h6>", 
    "<h1>"], 
    correct: "<h1>" },
  { q: "Which tag is used to make element unique?", 
    options: ["id", 
    "class"], 
    correct: "id" },
  { q: "Any element assigned with id can be get in CSS?", 
    options: ["By #idname", 
    "By .classname"], 
    correct: "By #idname" },
  { q: "CSS can be used with _____ methods?", 
    options: ["3", 
    "2"], 
    correct: "3" },
  { q: "In JS variable types are _______ ?", 
    options: ["3", 
    "5"], 
    correct: "3" },
  { q: "In array we can use key name and value?", 
    options: ["False", 
    "True"], 
    correct: "False" },
  { q: "toFixed() is used to define length of decimal?", 
    options: ["True", 
    "False"], 
    correct: "True" },
  { q: "push() method is used to add element in start of array?", 
    options: ["False", 
    "True"], 
    correct: "False" }
];
document.getElementById("userForm").addEventListener("submit", function (e) {
  e.preventDefault();
  userData.name = document.getElementById("fullName").value;
  userData.email = document.getElementById("email").value;
  userData.contact = document.getElementById("contact").value;
  userData.address = document.getElementById("address").value;
  userData.qualification = document.getElementById("qualification").value;
  document.getElementById("formDiv").style.display = "none";
  document.getElementById("quizDiv").style.display = "block";
  loadQuestion();
});
function loadQuestion() {
  if (currentQuestion >= questions.length) {
    endQuiz();
    return;
  }
  answered = false;
  var q = questions[currentQuestion];
  document.getElementById("questionText").innerText = "Q" + (currentQuestion + 1) + ". " + q.q;
  document.getElementById("options").innerHTML = "";
  document.getElementById("nextBtn").disabled = true;
  for (var i = 0; i < q.options.length; i++) {
    var optDiv = document.createElement("div");
    var opt = document.createElement("input");
    opt.type = "radio";
    opt.name = "option";
    opt.value = q.options[i];
    opt.onclick = function () {
      answered = true;
      document.getElementById("nextBtn").disabled = false;
      checkAnswer(this.value);
    };
    var lbl = document.createElement("label");
    lbl.innerText = q.options[i];
    lbl.className = "option-label";
    optDiv.appendChild(opt);
    optDiv.appendChild(lbl);
    document.getElementById("options").appendChild(optDiv);
  }
  var btn = document.getElementById("nextBtn");
  if (currentQuestion === questions.length - 1) {
    btn.innerText = "Submit";
  } else {
    btn.innerText = "Next";
  }
  btn.onclick = function () {
    if (answered) {
      nextQuestion();
    }
  };
  resetTimer();
}
function resetTimer() {
  clearInterval(timer);
  timeLeft = 120;
  document.getElementById("timer").innerText = "Time Left: " + timeLeft + "s";
  timer = setInterval(function () {
    timeLeft--;
    document.getElementById("timer").innerText = "Time Left: " + timeLeft + "s";
    if (answered) {
      clearInterval(timer);
      nextQuestion();
    }
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}
function checkAnswer(selected) {
  var correct = questions[currentQuestion].correct;
  if (selected === correct) {
    score += 10;
  }
}
function nextQuestion() {
  currentQuestion++;
  loadQuestion();
}
function endQuiz() {
  clearInterval(timer);
  db.ref("quizResults").push({
    name: userData.name,
    email: userData.email,
    score: score
  });
  if (score >= 60) {
    Swal.fire("Good Luck!", "You scored " + score + " out of 100", "success");
  } else {
    Swal.fire("Better Luck Next Time", "You scored " + score + " out of 100", "error");
  }
  document.getElementById("quizDiv").style.display = "none";
}
