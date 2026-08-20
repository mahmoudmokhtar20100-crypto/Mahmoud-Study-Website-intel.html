/* =========================================================
   MAHMOUD STUDY SYSTEM
   ========================================================= */


/* ================= DATA ================= */

let data = {

    subjects: [

        {
            name: "Arabic",
            progress: 0,
            minutes: 0
        },

        {
            name: "History",
            progress: 0,
            minutes: 0
        },

        {
            name: "English",
            progress: 0,
            minutes: 0
        }

    ],

    tasks: [],

    goals: [],

    studyMinutes: 0,

    completedSessions: 0,

    xp: 0,

    level: 1,

    streak: 0

};


/* ================= LOAD DATA ================= */

const savedData =
    localStorage.getItem(
        "mahmoudStudy"
    );

if (savedData) {

    try {

        const oldData =
            JSON.parse(savedData);

        data = {
            ...data,
            ...oldData
        };

        if (!Array.isArray(data.subjects)) {
            data.subjects = [];
        }

    } catch (error) {

        console.log(
            "Could not load saved data."
        );

    }

}


/* ================= SAVE ================= */

function saveData() {

    localStorage.setItem(
        "mahmoudStudy",
        JSON.stringify(data)
    );

}


/* ================= INTRO ================= */

const welcomeText =
    document.getElementById(
        "welcomeText"
    );

const welcomeMessage =
    "WELCOME PROGRAMMER MAHMOUD";

let welcomeIndex = 0;


function typeWelcome() {

    if (!welcomeText) return;

    if (
        welcomeIndex <
        welcomeMessage.length
    ) {

        welcomeText.textContent +=
            welcomeMessage[
                welcomeIndex
            ];

        welcomeIndex++;

        setTimeout(
            typeWelcome,
            80
        );

    }

}

typeWelcome();


const enterBtn =
    document.getElementById(
        "enterBtn"
    );


if (enterBtn) {

    enterBtn.addEventListener(
        "click",
        function () {

            const intro =
                document.getElementById(
                    "intro"
                );

            intro.classList.add(
                "hide"
            );

            document.body.style.overflow =
                "auto";

        }
    );

}


/* ================= TIMER ================= */

let timerInterval = null;

let timerRunning = false;

let remainingSeconds = 0;

let selectedSubject = null;


/* ================= TIMER ELEMENTS ================= */

const timerHours =
    document.getElementById(
        "timerHours"
    );

const timerMinutes =
    document.getElementById(
        "timerMinutes"
    );

const timerSeconds =
    document.getElementById(
        "timerSeconds"
    );


function pad(number) {

    return String(
        number
    ).padStart(
        2,
        "0"
    );

}


/* ================= DISPLAY TIMER ================= */

function displayTimer() {

    if (!timerHours) return;

    const hours =
        Math.floor(
            remainingSeconds / 3600
        );

    const minutes =
        Math.floor(
            (
                remainingSeconds %
                3600
            ) / 60
        );

    const seconds =
        remainingSeconds % 60;


    timerHours.textContent =
        pad(hours);

    timerMinutes.textContent =
        pad(minutes);

    timerSeconds.textContent =
        pad(seconds);

}


/* ================= GET INPUT TIME ================= */

function getTimerInputs() {

    const hours =
        Number(
            document.getElementById(
                "hoursInput"
            ).value
        ) || 0;


    const minutes =
        Number(
            document.getElementById(
                "minutesInput"
            ).value
        ) || 0;


    const seconds =
        Number(
            document.getElementById(
                "secondsInput"
            ).value
        ) || 0;


    return (
        hours * 3600 +
        minutes * 60 +
        seconds
    );

}


/* ================= START TIMER ================= */

function startTimer() {

    if (timerRunning) return;


    if (
        remainingSeconds <= 0
    ) {

        remainingSeconds =
            getTimerInputs();

    }


    if (
        remainingSeconds <= 0
    ) {

        alert(
            "Please select a time first."
        );

        return;

    }


    timerRunning = true;


    document.getElementById(
        "timerStatus"
    ).textContent =
        "FOCUS MODE 🔥";


    timerInterval =
        setInterval(
            function () {

                remainingSeconds--;

                displayTimer();


                if (
                    remainingSeconds <= 0
                ) {

                    finishTimer();

                }

            },
            1000
        );

}


/* ================= PAUSE ================= */

function pauseTimer() {

    if (!timerRunning) return;


    clearInterval(
        timerInterval
    );

    timerRunning = false;


    document.getElementById(
        "timerStatus"
    ).textContent =
        "PAUSED ⏸";

}


/* ================= RESET ================= */

function resetTimer() {

    clearInterval(
        timerInterval
    );

    timerRunning = false;

    remainingSeconds = 0;

    displayTimer();


    document.getElementById(
        "timerStatus"
    ).textContent =
        "READY";


    const hours =
        document.getElementById(
            "hoursInput"
        );

    const minutes =
        document.getElementById(
            "minutesInput"
        );

    const seconds =
        document.getElementById(
            "secondsInput"
        );


    if (hours) {
        hours.value = 0;
    }

    if (minutes) {
        minutes.value = 30;
    }

    if (seconds) {
        seconds.value = 0;
    }

}


/* ================= FINISH TIMER ================= */

function finishTimer() {

    clearInterval(
        timerInterval
    );

    timerRunning = false;

    remainingSeconds = 0;

    displayTimer();


    const sessionSeconds =
        getTimerInputs();


    const sessionMinutes =
        Math.max(
            1,
            Math.round(
                sessionSeconds / 60
            )
        );


    /* ================= STUDY TIME ================= */

    data.studyMinutes +=
        sessionMinutes;


    /* ================= COMPLETED ================= */

    data.completedSessions++;


    /* ================= SUBJECT ================= */

    if (
        selectedSubject !== null
    ) {

        const subject =
            data.subjects[
                selectedSubject
            ];


        if (subject) {

            subject.progress =
                Math.min(
                    100,
                    (subject.progress || 0)
                    + 10
                );


            subject.minutes =
                (
                    subject.minutes || 0
                ) +
                sessionMinutes;

        }

    }


    /* ================= XP ================= */

    addXP(30);


    /* ================= SAVE ================= */

    saveData();


    /* ================= UPDATE ================= */

    renderSubjects();

    updateDashboard();


    document.getElementById(
        "timerStatus"
    ).textContent =
        "SESSION COMPLETE 🔥";


    /* ================= KAI ================= */

    showMotivation();

}


/* ================= SUBJECT START ================= */

function startSubjectByName(
    name
) {

    const index =
        data.subjects.findIndex(
            subject =>
                subject.name === name
        );


    if (index === -1) return;


    selectedSubject = index;


    const currentSubject =
        document.getElementById(
            "currentSubject"
        );


    if (currentSubject) {

        currentSubject.textContent =
            name.toUpperCase();

    }


    const status =
        document.getElementById(
            "timerStatus"
        );


    if (status) {

        status.textContent =
            "READY FOR " +
            name.toUpperCase();

    }


    scrollToTimer();

}


/* ================= SCROLL TO TIMER ================= */

function scrollToTimer() {

    const timer =
        document.getElementById("timer");

    if (!timer) {
        console.log("Timer section not found!");
        return;
    }

    timer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

/* ================= SUBJECTS ================= */

function renderSubjects() {

    data.subjects.forEach(
        function (subject) {

            const existing = Array.from(
    document.querySelectorAll(".subject")
).find(
    card =>
        card.dataset.subject === subject.name
);


            if (existing) {

                const progressText =
                    existing.querySelector(
                        ".subject-progress-text span:last-child"
                    );

                const progressBar =
                    existing.querySelector(
                        ".subject-progress-fill"
                    );


                if (progressText) {

                    progressText.textContent =
                        (subject.progress || 0)
                        + "%";

                }


                if (progressBar) {

                    progressBar.style.width =
                        (subject.progress || 0)
                        + "%";

                }

            }

        }
    );

}


/* ================= ADD SUBJECT ================= */

function addSubject() {

    const input =
        document.getElementById(
            "newSubject"
        );


    if (!input) return;


    const name =
        input.value.trim();


    if (!name) {

        alert(
            "Please enter a subject name."
        );

        return;

    }


    const exists =
        data.subjects.some(
            subject =>
                subject.name.toLowerCase()
                === name.toLowerCase()
        );


    if (exists) {

        alert(
            "This subject already exists."
        );

        return;

    }


    const subject = {

        name: name,

        progress: 0,

        minutes: 0

    };


    data.subjects.push(
        subject
    );


    createSubjectCard(
        subject
    );


    input.value = "";


    addXP(5);

    saveData();

}


/* ================= CREATE SUBJECT CARD ================= */

function createSubjectCard(
    subject
) {

    const container =
        document.getElementById(
            "subjectsContainer"
        );


    if (!container) return;


    const card =
        document.createElement(
            "div"
        );


    card.className =
        "subject";


    card.dataset.subject =
        subject.name;


    const info =
        document.createElement(
            "div"
        );


    info.className =
        "subject-info";


    const title =
        document.createElement(
            "h3"
        );


    title.textContent =
        subject.name;


    const description =
        document.createElement(
            "p"
        );


    description.innerHTML =
        "Custom Subject<br>مادة جديدة";


    const progress =
        document.createElement(
            "div"
        );


    progress.className =
        "subject-progress";


    const progressText =
        document.createElement(
            "div"
        );


    progressText.className =
        "subject-progress-text";


    const label =
        document.createElement(
            "span"
        );


    label.textContent =
        "PROGRESS";


    const percentage =
        document.createElement(
            "span"
        );


    percentage.textContent =
        (
            subject.progress || 0
        ) + "%";


    progressText.appendChild(
        label
    );

    progressText.appendChild(
        percentage
    );


    const progressBar =
        document.createElement(
            "div"
        );


    progressBar.className =
        "subject-progress-bar";


    const progressFill =
        document.createElement(
            "div"
        );


    progressFill.className =
        "subject-progress-fill";


    progressFill.style.width =
        (
            subject.progress || 0
        ) + "%";


    progressBar.appendChild(
        progressFill
    );


    progress.appendChild(
        progressText
    );

    progress.appendChild(
        progressBar
    );


    const button =
        document.createElement(
            "button"
        );


    button.className =
        "subject-start";


    button.textContent =
        "▶ START";


    button.onclick =
        function () {

            startSubjectByName(
                subject.name
            );

        };


    info.appendChild(
        title
    );

    info.appendChild(
        description
    );

    info.appendChild(
        progress
    );

    info.appendChild(
        button
    );


    card.appendChild(
        info
    );


    container.appendChild(
        card
    );

}


/* ================= ADD XP ================= */

function addXP(amount) {

    data.xp += amount;


    while (
        data.xp >= 100
    ) {

        data.xp -= 100;

        data.level++;

    }


    updateDashboard();

    saveData();

}


/* ================= DASHBOARD ================= */

function updateDashboard() {

    const studyHours =
        document.getElementById(
            "studyHours"
        );


    if (studyHours) {

        studyHours.textContent =
            (
                data.studyMinutes /
                60
            ).toFixed(1);

    }


    const completed =
        document.getElementById(
            "completedTasks"
        );


    if (completed) {

        completed.textContent =
            data.completedSessions;

    }


    const level =
        document.getElementById(
            "levelText"
        );


    if (level) {

        level.textContent =
            "LEVEL " +
            String(data.level)
                .padStart(2, "0");

    }


    const xp =
        document.getElementById(
            "xpText"
        );


    if (xp) {

        xp.textContent =
            data.xp +
            " / 100 XP";

    }


    const xpProgress =
        document.getElementById(
            "xpProgress"
        );


    if (xpProgress) {

        xpProgress.style.width =
            data.xp + "%";

    }


    const totalXP =
        document.getElementById(
            "totalXP"
        );


    if (totalXP) {

        totalXP.textContent =
            data.xp;

    }


    const weekHours =
        document.getElementById(
            "weekHours"
        );


    if (weekHours) {

        weekHours.textContent =
            (
                data.studyMinutes /
                60
            ).toFixed(1) +
            "h";

    }


    const successRate =
        document.getElementById(
            "successRate"
        );


    if (successRate) {

        successRate.textContent =
            data.completedSessions > 0
                ? "100%"
                : "0%";

    }

}


/* ================= TASKS ================= */

function addTask() {

    const name =
        document.getElementById(
            "taskName"
        ).value.trim();


    const time =
        document.getElementById(
            "taskTime"
        ).value;


    if (!name) {

        alert(
            "Write the task first."
        );

        return;

    }


    data.tasks.push({

        name: name,

        time: time,

        completed: false

    });


    document.getElementById(
        "taskName"
    ).value = "";


    document.getElementById(
        "taskTime"
    ).value = "";


    renderTasks();

    saveData();

}


function renderTasks() {

    const list =
        document.getElementById(
            "taskList"
        );


    if (!list) return;


    list.innerHTML = "";


    data.tasks.forEach(
        function (task, index) {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "task" +
                (
                    task.completed
                        ? " completed"
                        : ""
                );


            div.innerHTML = `

                <div>

                    <strong>
                        ${escapeHTML(task.name)}
                    </strong>

                    <br>

                    <small>
                        ${task.time || ""}
                    </small>

                </div>

                <button
                    onclick="
                    completeTask(${index})">

                    ✓

                </button>

            `;


            list.appendChild(
                div
            );

        }
    );

}


function completeTask(index) {

    if (
        data.tasks[index].completed
    ) {

        return;

    }


    data.tasks[index].completed =
        true;


    addXP(10);

    renderTasks();

    saveData();

}


/* ================= GOALS ================= */

function addGoal() {

    const input =
        document.getElementById(
            "goalInput"
        );


    if (!input) return;


    const text =
        input.value.trim();


    if (!text) {

        return;

    }


    data.goals.push({
        text: text,
        completed: false
    });


    input.value = "";


    renderGoals();

    saveData();

}


function renderGoals() {

    const list =
        document.getElementById(
            "goalList"
        );


    if (!list) return;


    list.innerHTML = "";


    data.goals.forEach(
        function (goal, index) {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "goal-item";


            div.innerHTML = `

                <label>

                    <input
                        type="checkbox"
                        ${goal.completed
                            ? "checked"
                            : ""}

                        onchange="
                        completeGoal(${index})">

                    ${escapeHTML(goal.text)}

                </label>

            `;


            list.appendChild(
                div
            );

        }
    );

}


function completeGoal(index) {

    data.goals[index].completed =
        !data.goals[index].completed;


    if (
        data.goals[index].completed
    ) {

        addXP(10);

    }


    renderGoals();

    saveData();

}


/* ================= KAI AI ================= */

function openAI() {

    const panel =
        document.getElementById(
            "aiPanel"
        );


    if (panel) {

        panel.classList.add(
            "show"
        );

    }

}


function closeAI() {

    const panel =
        document.getElementById(
            "aiPanel"
        );


    if (panel) {

        panel.classList.remove(
            "show"
        );

    }

}


/* ================= BOT MESSAGE ================= */

function addBotMessage(
    english,
    arabic
) {

    const chat =
        document.getElementById(
            "chatMessages"
        );


    if (!chat) return;


    const message =
        document.createElement(
            "div"
        );


    message.className =
        "bot-message";


    message.innerHTML = `

        <strong>
            ${escapeHTML(english)}
        </strong>

        <br>

        <span>
            ${escapeHTML(arabic)}
        </span>

    `;


    chat.appendChild(
        message
    );


    chat.scrollTop =
        chat.scrollHeight;

}

/* =========================================================
   ABOUT WEBSITE
========================================================= */

function openAbout() {

    const modal =
        document.getElementById(
            "aboutModal"
        );

    if (!modal) {

        console.log(
            "About modal not found!"
        );

        return;

    }

    modal.classList.add(
        "show"
    );

}


function closeAbout() {

    const modal =
        document.getElementById(
            "aboutModal"
        );

    if (!modal) return;

    modal.classList.remove(
        "show"
    );

}


/* إغلاق النافذة عند الضغط خارجها */

const aboutModal =
    document.getElementById(
        "aboutModal"
    );


if (aboutModal) {

    aboutModal.addEventListener(
        "click",
        function(event) {

            if (
                event.target ===
                aboutModal
            ) {

                closeAbout();

            }

        }
    );

}


/* إغلاق النافذة بزر ESC */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            closeAbout();

        }

    }
);

/* ================= USER MESSAGE ================= */

/* ================= INITIALIZE ================= */

// Start with intro page
document.body.style.overflow = "hidden";

// Load saved tasks
renderTasks();

// Load saved goals
renderGoals();

// Load saved subjects
loadCustomSubjects();

// Update dashboard
updateDashboard();

// Show timer
displayTimer();


/* ================= LOAD CUSTOM SUBJECTS ================= */

function loadCustomSubjects() {

    const container =
        document.getElementById("subjectsContainer");

    if (!container) return;


    data.subjects.forEach(function(subject) {

        // Check if the card already exists
        const exists =
            Array.from(
                container.querySelectorAll(".subject")
            ).some(function(card) {

                return card.dataset.subject === subject.name;

            });


        // Create only custom subjects
        if (!exists) {

            createSubjectCard(subject);

        }

    });


    // Update progress
    renderSubjects();

}


/* ================= START ================= */

loadCustomSubjects();

renderTasks();

renderGoals();

updateDashboard();

displayTimer();
function startSubjectByName(name) {

    console.log("START:", name);

    // تحديد المادة
    const index = data.subjects.findIndex(function(subject) {
        return subject.name === name;
    });

    if (index !== -1) {
        selectedSubject = index;
    }

    // تغيير اسم المادة في المؤقت
    const currentSubject =
        document.getElementById("currentSubject");

    if (currentSubject) {
        currentSubject.textContent =
            name.toUpperCase();
    }

    // تغيير حالة المؤقت
    const timerStatus =
        document.getElementById("timerStatus");

    if (timerStatus) {
        timerStatus.textContent =
            "READY FOR " + name.toUpperCase();
    }

    // الانتقال للمؤقت
    const timer =
        document.getElementById("timer");

    if (timer) {

        timer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else {

        console.log("ERROR: timer section not found!");

    }
}