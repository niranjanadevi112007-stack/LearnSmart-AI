function generatePlan() {
    const subjects = document.getElementById("subjects").value
        .split(",")
        .map(s => s.trim().toLowerCase());

    const duration = document.getElementById("duration").value;

    fetch("/get_schedule", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({subjects, duration})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("outputBox").innerHTML =
            data.schedule.map(s => `<p>${s}</p>`).join("");
    });

    fetch("/get_quiz", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({subjects})
    })
    .then(res => res.json())
    .then(data => displayQuiz(data));
}

function displayQuiz(quiz) {
    let html = "";
    for (let subject in quiz) {
        quiz[subject].forEach((q, i) => {
            html += `
                <p><strong>${q.q}</strong></p>
                ${q.options.map(op => 
                    `<button onclick="checkAns('${subject}', ${i}, '${op}')">${op}</button>`
                ).join("")}
                <hr>
            `;
        });
    }
    document.getElementById("quizSection").innerHTML = html;
}

function checkAns(subject, index, chosen) {
    fetch("/check_answer", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({subject, index, chosen})
    })
    .then(res => res.json())
    .then(data => {
        if (data.correct) {
            document.getElementById("explanationSection").innerHTML =
            `<p style='color:green'>Correct Answer: ${data.answer}</p>`;
        } else {
            document.getElementById("explanationSection").innerHTML =
            `<p style='color:red'>Wrong. Correct is: ${data.answer}</p>`;
        }
    });
}

