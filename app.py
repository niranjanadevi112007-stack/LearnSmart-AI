from flask import Flask, request, render_template, jsonify

app = Flask(__name__)

quizDB = {
    "math": [
        {"q": "What is 12 × 8?", "a": "96", "options": ["72", "96", "102"]},
        {"q": "Solve: 5²", "a": "25", "options": ["20", "25", "30"]}
    ],
    "physics": [
        {"q": "Speed = ?", "a": "Distance / Time", "options": ["Mass × Acceleration", "Distance / Time", "Force × Time"]},
        {"q": "Unit of Force?", "a": "Newton", "options": ["Joule", "Watt", "Newton"]}
    ],
    "biology": [
        {"q": "Cell is the ___", "a": "basic unit of life", "options": ["brain of body", "basic unit of life", "DNA maker"]}
    ]
}

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/get_schedule", methods=["POST"])
def get_schedule():
    data = request.json
    subjects = data["subjects"]
    duration = data["duration"]

    schedule = []
    for i, sub in enumerate(subjects):
        schedule.append(f"Day {i+1}: Study {sub}")

    return jsonify({"schedule": schedule})


@app.route("/get_quiz", methods=["POST"])
def get_quiz():
    data = request.json
    subjects = data["subjects"]

    quiz = {}
    for s in subjects:
        if s in quizDB:
            quiz[s] = quizDB[s]

    return jsonify(quiz)


@app.route("/check_answer", methods=["POST"])
def check_answer():
    data = request.json
    subject = data["subject"]
    index = data["index"]
    chosen = data["chosen"]

    correct = quizDB[subject][index]["a"]

    return jsonify({
        "correct": chosen == correct,
        "answer": correct
    })

if __name__ == "__main__":
    app.run(debug=True)
