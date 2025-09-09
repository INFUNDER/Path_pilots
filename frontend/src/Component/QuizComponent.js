import React, { useState } from "react";

const questions = [
  {
    question: "Which subjects do you like most?",
    options: ["Math/Science", "Arts/Humanities", "Commerce/Economics", "Vocational/Practical"],
    codes: ["SCI", "ARTS", "COMM", "VOC"]
  },
  {
    question: "Do you prefer hands-on activities or theoretical learning?",
    options: ["Theoretical", "Hands-on", "Mixed", "Not sure"],
    codes: ["SCI", "VOC", "COMM", "ARTS"]
  },
  {
    question: "Would you rather work alone or lead a group project?",
    options: ["Alone", "Group Project", "Flexible", "Support Role"],
    codes: ["SCI", "COMM", "VOC", "ARTS"]
  }
];

function QuizComponent() {
  const [responses, setResponses] = useState([]);
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState("");

  const handleOption = (code) => {
    const newResponses = [...responses, code];
    if (current < questions.length - 1) {
      setResponses(newResponses);
      setCurrent(current + 1);
    } else {
      submitQuiz(newResponses);
    }
  };

  async function submitQuiz(answers) {
    const res = await fetch("http://localhost:5000/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers })
    });
    const data = await res.json();
    setResult(data.stream);
  }

  return (
    <div>
      {result === "" ? (
        <div>
          <h2>{questions[current].question}</h2>
          {questions[current].options.map((opt, idx) => (
            <button key={idx} onClick={() => handleOption(questions[current].codes[idx])}>
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <h2>Recommended Stream: {result}</h2>
        </div>
      )}
    </div>
  );
}

export default QuizComponent;
