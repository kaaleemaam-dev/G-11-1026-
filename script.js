let studentName = "", studentID = "", timeLeft = 1800, timerRunning = false;
let sessionMsgs = [], loginLogs = [], completedTasks = new Set();
let currentNotice = "Welcome! Complete the videos and exam to get your ODA Certificate.";

const mcqs = [
    {q: "What does HTML stand for?", o: ["HyperText Markup Language", "High Text Machine Language", "Hyperlink Text Mode", "Home Tool Markup Language"], a: 0},
    {q: "Which tag is for the largest heading?", o: ["<head>", "<h6>", "<heading>", "<h1>"], a: 3},
    {q: "Which CSS property changes text color?", o: ["font-style", "color", "text-background", "content-color"], a: 1},
    {q: "What is the correct HTML for a line break?", o: ["<break>", "<lb>", "<br>", "<link>"], a: 2},
    {q: "How do you start an ordered list?", o: ["<ul>", "<list>", "<ol>", "<dl>"], a: 2},
    {q: "Which character indicates an end tag?", o: ["<", "/", "*", "^"], a: 1},
    {q: "How can you make a bulleted list?", o: ["<ol>", "<ul>", "<list>", "<dl>"], a: 1},
    {q: "HTML tag for a checkbox?", o: ["<check>", "<input type='check'>", "<input type='checkbox'>", "<checkbox>"], a: 2},
    {q: "HTML attribute for image alternate text?", o: ["title", "alt", "src", "longdesc"], a: 1},
    {q: "What does CSS stand for?", o: ["Colorful Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets"], a: 1},
    {q: "Tag used for internal style sheets?", o: ["<script>", "<css>", "<style>", "<link>"], a: 2},
    {q: "CSS property for background color?", o: ["color", "bgcolor", "background-color", "surface-color"], a: 2},
    {q: "Select element with id 'demo'?", o: [".demo", "demo", "#demo", "*demo"], a: 2},
    {q: "Select elements with class 'test'?", o: ["#test", ".test", "test", "*test"], a: 1},
    {q: "Default value of position in CSS?", o: ["relative", "fixed", "absolute", "static"], a: 3},
    {q: "Element for JavaScript?", o: ["<js>", "<javascript>", "<scripting>", "<script>"], a: 3},
    {q: "JavaScript alert box syntax?", o: ["msg('Hello')", "alert('Hello')", "msgBox('Hello')", "console.log('Hello')"], a: 1},
    {q: "How to create a JS function?", o: ["function = my()", "function my()", "function:my()", "new function()"], a: 1},
    {q: "Correct IF statement in JS?", o: ["if i = 5 then", "if (i == 5)", "if i == 5", "if i = 5"], a: 1},
    {q: "Event for clicking an element?", o: ["onmouseclick", "onchange", "onclick", "onmouseover"], a: 2}
];

const aiKnowledge = { "html": "HTML is for structure.", "css": "CSS is for styling.", "js": "JavaScript is for logic.", "exam": "You must answer all 20 questions.", "hello": "Hi! I am the ODA Bot." };

function handleLogin() {
    studentName = document.getElementById('regName').value;
    studentID = document.getElementById('regID').value;
    if(studentName && studentID) {
        loginLogs.push(`${studentName} (${studentID}) at ${new Date().toLocaleTimeString()}`);
        document.getElementById('loginWall').style.display = 'none';
        document.getElementById('mainNav').style.display = 'flex';
        document.getElementById('userDisp').innerText = studentName;
        document.getElementById('globalNotice').innerHTML = "📢 " + currentNotice;
        document.getElementById('globalNotice').style.display = 'block';
        show('home');
    } else { alert("Enter Name and ID"); }
}

function show(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'quiz') { loadQuiz(); if(!timerRunning) startTimer(); }
}

function loadQuiz() {
    const container = document.getElementById('quizContainer');
    container.innerHTML = "";
    mcqs.forEach((m, i) => {
        let qDiv = document.createElement('div');
        qDiv.innerHTML = `<p><strong>${i+1}. ${m.q}</strong></p>`;
        m.o.forEach((opt, oi) => { qDiv.innerHTML += `<div class="quiz-option" id="q${i}o${oi}" onclick="selectOpt(${i}, ${oi})">${opt}</div>`; });
        container.appendChild(qDiv);
    });
}

let userAnswers = {};
function selectOpt(qi, oi) {
    mcqs[qi].o.forEach((_, index) => document.getElementById(`q${qi}o${index}`).classList.remove('selected-option'));
    document.getElementById(`q${qi}o${oi}`).classList.add('selected-option');
    userAnswers[qi] = oi;
}

function checkQuiz() {
    if (Object.keys(userAnswers).length < 20) { alert("Please answer all 20 questions first!"); return; }
    let score = 0;
    let reviewHTML = "<h3>Review:</h3>";
    mcqs.forEach((m, i) => {
        const isCorrect = userAnswers[i] === m.a;
        if(isCorrect) score++;
        reviewHTML += `<p style='font-size:12px;'>${i+1}. ${isCorrect?'✅':'❌'} Correct: ${m.o[m.a]}</p>`;
    });
    document.getElementById('quizContainer').innerHTML = reviewHTML;
    document.getElementById('certificate').style.display = 'block';
    document.getElementById('certName').innerText = studentName;
    document.getElementById('certDate').innerText = `ID: ${studentID} | Score: ${score}/20`;
    document.getElementById('emailReportBtn').onclick = () => {
        const body = encodeURIComponent(`Name: ${studentName}\nID: ${studentID}\nScore: ${score}/20`);
        window.location.href = `mailto:khalidabaraya79@gmail.com?subject=Exam%20Result&body=${body}`;
    };
    updateProgress('exam');
}

function sendMessage() {
    let input = document.getElementById('chatInput');
    let box = document.getElementById('chatBox');
    if(!input.value) return;
    box.innerHTML += `<div class="user-msg">${input.value}</div>`;
    sessionMsgs.push(studentName + ": " + input.value);
    let reply = "I've logged your question for Manager Khalid.";
    for (let k in aiKnowledge) { if (input.value.toLowerCase().includes(k)) reply = aiKnowledge[k]; }
    setTimeout(() => { box.innerHTML += `<div class="ai-msg"><strong>AI:</strong> ${reply}</div>`; box.scrollTop = box.scrollHeight; }, 600);
    input.value = "";
    updateProgress('chat');
}

function updateProgress(task) {
    completedTasks.add(task);
    let p = Math.round((completedTasks.size / 6) * 100);
    document.getElementById('progressBar').style.width = p + "%";
    document.getElementById('progressPercent').innerText = p;
}

function setNotice() {
    currentNotice = document.getElementById('newNotice').value;
    document.getElementById('globalNotice').innerHTML = "📢 " + currentNotice;
    alert("Notice Sent!");
}

function openAdmin() {
    if(prompt("Admin Key:") === "ODA2026") {
        document.getElementById('adminData').innerHTML = `<h4>Logins:</h4>${loginLogs.join('<br>')}<hr><h4>Chat:</h4>${sessionMsgs.join('<br>')}`;
        show('managerPortal');
    }
}

function startTimer() {
    timerRunning = true;
    setInterval(() => {
        if(timeLeft > 0) {
            timeLeft--;
            let m = Math.floor(timeLeft/60), s = timeLeft%60;
            document.getElementById('timer').innerText = `${m}:${s<10?'0'+s:s}`;
        }
    }, 1000);
}

function toggleAudio() { window.speechSynthesis.speak(new SpeechSynthesisUtterance(document.body.innerText)); }
