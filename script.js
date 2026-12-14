// file location: 01_Coding_Projects/quize_app/script.js
// Quiz about MY OWN mistakes while building this app + DOM basics
const questions = [
  {
    id: 1,
    topic: "My mistake #1: clearing the options",
    question: "In OptionsPrinter I wrote op.innerHTML = \"\" INSIDE the forEach loop, and only 1 button showed up. Where should it go?",
    options: [
      "Inside the loop, after creating each button",
      "Before the forEach loop starts",
      "After the forEach loop ends",
      "It is not needed at all"
    ],
    correctIndex: 1,
    explanation:
      "Inside the loop it wipes the buttons made earlier, so only the LAST option is left. Clear once BEFORE the loop, then add inside the loop. (Whiteboard: wipe once, then write 4 names.)"
  },
  {
    id: 2,
    topic: "My mistake #2: the (i) in the click listener",
    question: "I wrote btns.addEventListener(\"click\", (i) => { checkAnswer(i); }). What is that i?",
    options: [
      "The option number (0, 1, 2, 3)",
      "The question number",
      "The click event object",
      "undefined"
    ],
    correctIndex: 2,
    explanation:
      "The first parameter of a click listener is ALWAYS the click event. Naming it i hides the real i from forEach. Write () => { checkAnswer(i); } with empty brackets."
  },
  {
    id: 3,
    topic: "My mistake #3: let inside the function",
    question: "In checkAnswer I wrote let ans = false; and the lock never worked. Why?",
    options: [
      "let creates a NEW local variable, so the global ans never changes",
      "ans can only be true or false once",
      "Functions cannot change variables",
      "The quotes were missing"
    ],
    correctIndex: 0,
    explanation:
      "let inside a function makes a new variable that disappears when the function ends. To change the global one, write ans = true; with no let."
  },
  {
    id: 4,
    topic: "classList.add",
    question: "What does buttons[i].classList.add(\"wrong\") do?",
    options: [
      "Adds the class wrong to all 4 buttons",
      "Adds the class wrong to the page body",
      "Deletes the button number i",
      "Adds the class wrong only to button number i"
    ],
    correctIndex: 3,
    explanation:
      "buttons is a list in order, buttons[i] means box number i. So only the button I clicked turns red."
  },
  {
    id: 5,
    topic: "My question: why correct is outside if/else",
    question: "Why is buttons[correct].classList.add(\"correct\") written OUTSIDE the if/else?",
    options: [
      "Because JavaScript does not allow it inside the if",
      "So the right answer turns green whether I was right OR wrong",
      "To make the score go up",
      "To lock the buttons"
    ],
    correctIndex: 1,
    explanation:
      "If I was right, the clicked button is the correct one. If I was wrong, I still want to SEE the right one. One line outside covers both cases."
  },
  {
    id: 6,
    topic: "My mistake #4: the auto-import",
    question: "VS Code added const { createElement } = require(\"react\"); at line 1 and the whole script crashed. Why?",
    options: [
      "React is not installed on my laptop",
      "createElement is spelled wrong",
      "Browsers have no require, so that line throws an error and stops the script",
      "const cannot be used at the top of a file"
    ],
    correctIndex: 2,
    explanation:
      "require is for Node.js, not for the browser. When VS Code auto-imports something I did not mean, delete that line. Document.createElement needs no import."
  },
  {
    id: 7,
    topic: "My mistake #5: the missing array",
    question: "I pasted only the logic code and the page was empty. The Console said: questions is not defined. What was missing?",
    options: [
      "The const questions = [ ... ] array at the top of script.js",
      "The link to style.css",
      "A closing </html> tag",
      "The Next button"
    ],
    correctIndex: 0,
    explanation:
      "The code uses questions.length, so the array must be declared ABOVE the code that uses it. F12 then Console shows the red error and the fix."
  },
  {
    id: 8,
    topic: "createElement",
    question: "I wrote let btns = document.createElement(\"button\"); and set its text. Why is nothing on the page yet?",
    options: [
      "innerText only works on divs",
      "The button needs a class first",
      "createElement only works inside functions",
      "The button exists in memory only until I append it, e.g. op.appendChild(btns)"
    ],
    correctIndex: 3,
    explanation:
      "createElement makes the element but does not show it. appendChild puts it inside a parent that is already on the page."
  },
  {
    id: 9,
    topic: "My mistake #6: the lock never unlocks",
    question: "Question 1 worked, but clicking options on question 2 did nothing. What was missing in QSloader?",
    options: [
      "curr = 0",
      "ans = false (unlock for the new question)",
      "score = 0",
      "op.innerHTML = \"\""
    ],
    correctIndex: 1,
    explanation:
      "After the first answer ans stays true, so checkAnswer returns immediately. Reset ans = false every time a new question loads."
  },
  {
    id: 10,
    topic: "CSS and classes",
    question: "I added the class correct to a button, but it did not turn green. What is the most likely reason?",
    options: [
      "classList.add only works once per page",
      "Classes can only be added in HTML",
      "style.css has no .correct { background: green; } rule",
      "The button must be deleted first"
    ],
    correctIndex: 2,
    explanation:
      "A class is only a name. The look comes from a CSS rule with that same name, like .correct { background: green; color: white; }."
  }
];


// ---------- 1. THINGS I GRAB FROM THE PAGE (once, at the top) ----------
let btn = document.querySelector("#next");
let T = document.querySelector("#topic");
let QS = document.querySelector("#question");
let op = document.querySelector("#options");

let curr = 0;       // which question number I am on (0 = first)
let ans = false;    // LOCK: false = can answer, true = already answered
let score = 0;

QSloader();         // show question 1 when page opens

// ---------- 2. NEXT BUTTON ----------
btn.addEventListener("click", () => {
  curr++;           // move to the next question
  QSloader();       // show it (or the final score if no questions left)
});

// ---------- 3. SHOW ONE QUESTION (or the end screen) ----------
function QSloader() {
  if (curr < questions.length) {
    T.innerText = questions[curr].topic;
    QS.innerText = questions[curr].question;

    ans = false;                                       // UNLOCK for new question
    document.querySelector("#result").innerText = "";  // clear old explanation
    OptionsPrinter(curr);
  }
  else {
    // no questions left, replace the whole quiz with the score
    let quize = document.querySelector("#quiz");
    quize.innerHTML = "<h2>Quiz finished</h2><p>Score: " + score + " / " + questions.length + "</p>";
  }
}

// ---------- 4. MAKE THE 4 OPTION BUTTONS ----------
function OptionsPrinter(curr) {
  op.innerHTML = "";   // CLEAR ONCE, BEFORE the loop! (inside the loop it deletes the buttons I just made)

  questions[curr].options.forEach((opt, i) => {
    let btns = document.createElement("button");
    btns.innerText = opt;
    op.appendChild(btns);

    btns.addEventListener("click", () => {   // () empty! if I write (i) it becomes the click event, not my i
      checkAnswer(i);                        // i = number of the button I clicked (0,1,2,3)
    });
  });
}

// ---------- 5. CHECK THE CLICKED ANSWER ----------
function checkAnswer(i) {
  if (ans) return;     // already answered? stop. no second try
  ans = true;          // lock it

  let correct = questions[curr].correctIndex;               // number of the right option
  let buttons = document.querySelectorAll("#options button"); // list of the 4 buttons in order

  if (i == correct) {
    score++;                                // right: +1
  } else {
    buttons[i].classList.add("wrong");      // wrong: only MY clicked button goes red
  }
  buttons[correct].classList.add("correct"); // ALWAYS show the right one green (outside if/else)

  document.querySelector("#result").innerText = questions[curr].explanation;
}